#!/usr/bin/env node
'use strict';

// Rewrites the source HTML into a Liferay FreeMarker template, replacing the elements that
// became structure fields with the matching ${Field.getData()} expressions.
// Styles and scripts stay in the Liferay theme globals; the template is markup only.
// When fields.json already exists, only those field names are written into the template.
//
// It reuses the extractor's traversal, so the template and the structure always agree on
// which element is which field.
//
// Usage:
//   node tools/liferay/generate-template.js <path-to-html> [--out <file>]

const fs = require('fs');
const path = require('path');
const { parse, elementChildren, ownText, VOID_ELEMENTS } = require('./lib/html-parser');
const { extract, detectRepeatingGroup, siblingRuns, backgroundImageUrl, words, humanize, SKIP_TAGS } = require('./extract-fields');

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function openTag(node, overrides = {}) {
  const attrs = { ...node.attrs, ...overrides };
  const rendered = Object.entries(attrs)
    // The data-lfr-* annotations drive extraction only; they have no meaning in the rendered page.
    .filter(([k]) => !k.startsWith('data-lfr-'))
    .filter(([, v]) => v !== null && v !== undefined)
    .map(([k, v]) => (v === '' ? ` ${k}` : ` ${k}="${escapeAttr(v)}"`))
    .join('');
  return `<${node.tag}${rendered}>`;
}

/** Field names are addressed through the enclosing repeatable, e.g. Stats.StatLabel. */
function pathFor(scope, name) {
  return scope ? `${scope}.${name}` : name;
}

function indentOf(depth) {
  return '\t'.repeat(depth);
}

/** Static markup for a data-lfr-ignore subtree, text and elements in their original order. */
function serialize(node) {
  if (node.tag === '#text') return node.text || '';
  if (VOID_ELEMENTS.has(node.tag)) return openTag(node);
  return `${openTag(node)}${(node.children || []).map(serialize).join('')}</${node.tag}>`;
}

/** Keep extracted fields whose names are already in fields.json, so edited structures stay aligned. */
function alignFields(extracted, allowed) {
  const kept = [];
  for (const field of extracted) {
    if (!allowed.has(field.name)) continue;
    if (field.fields) field.fields = alignFields(field.fields, allowed);
    if (field.urlField && !allowed.has(field.urlField.name)) {
      Object.defineProperty(field, 'urlField', { value: undefined, enumerable: false });
    }
    kept.push(field);
  }
  return kept;
}

function fieldNames(fields, names = new Set()) {
  for (const field of fields) {
    names.add(field.name);
    if (field.fields) fieldNames(field.fields, names);
  }
  return names;
}

function generate(root, fields) {
  const byNode = new Map();
  const hrefByNode = new Map();
  (function index(list) {
    list.forEach((f) => {
      // A link's url field shares the <a>; the text field is the one that renders it.
      if (f.node && !f.linkUrl) byNode.set(f.node, f);
      // A link wrapping other elements renders its url on the <a> itself.
      if (f.node && f.anchorHref) hrefByNode.set(f.node, f);
      if (f.fields) index(f.fields);
    });
  })(fields);

  const hrefOf = (node, scope) => {
    const f = hrefByNode.get(node);
    return f ? { href: `\${${pathFor(scope, f.name)}.getData()}` } : {};
  };

  const out = [];

  function emitLeaf(node, field, scope, depth) {
    const expr = `\${${pathFor(scope, field.name)}.getData()}`;
    const pad = indentOf(depth);

    if (field.type === 'image') {
      // An inline <svg> cannot carry a CMS-managed URL, so it becomes an <img>.
      if (node.tag === 'svg') {
        const cls = (node.classList || []).join(' ');
        out.push(`${pad}<img${cls ? ` class="${escapeAttr(cls)}"` : ''} src="${expr}" alt="${escapeAttr(field.label)}" />`);
        return;
      }
      out.push(`${pad}${openTag(node, { src: expr, alt: node.attrs.alt || field.label })}`);
      if (!VOID_ELEMENTS.has(node.tag)) out.push(`${pad}</${node.tag}>`);
      return;
    }

    if (node.tag === 'input') {
      out.push(`${pad}${openTag(node, { value: expr })}`);
      return;
    }

    if (node.tag === 'a' && field.urlField) {
      const href = `\${${pathFor(scope, field.urlField.name)}.getData()}`;
      out.push(`${pad}${openTag(node, { href })}${expr}</a>`);
      return;
    }

    out.push(`${pad}${openTag(node)}${expr}</${node.tag}>`);
  }

  function emit(node, scope, depth) {
    if (!node || node.tag === '#text') return;
    // CSS and JS live in the Liferay theme globals, so templates stay FreeMarker markup only.
    if (SKIP_TAGS.has(node.tag)) return;

    // Ignored subtrees are not fields, so they are emitted verbatim (mixed text + elements kept).
    if (node.attrs && 'data-lfr-ignore' in node.attrs) {
      out.push(`${indentOf(depth)}<#noparse>${serialize(node)}</#noparse>`);
      return;
    }

    const field = byNode.get(node);
    const pad = indentOf(depth);

    // A background image lives in the style attribute, and the element keeps its children.
    if (field && field.type === 'image' && node.tag !== 'img' && node.tag !== 'svg' && backgroundImageUrl(node)) {
      const expr = `\${${pathFor(scope, field.name)}.getData()}`;
      const style = node.attrs.style.replace(
        /(background(?:-image)?\s*:[^;]*url\(\s*)(['"]?)([^'")]+)\2(\s*\))/i,
        `$1$2${expr}$2$4`
      );
      const kids = childrenToEmit(node);
      out.push(`${pad}${openTag(node, { style, ...hrefOf(node, scope) })}`);
      kids.forEach((k) => emit(k, scope, depth + 1));
      out.push(`${pad}</${node.tag}>`);
      return;
    }

    if (field && field.type !== 'fieldset') {
      if (field.repeatable) {
        out.push(`${pad}<#list ${pathFor(scope, field.name)}.getSiblings() as ${field.name}>`);
        emitLeaf(node, field, null, depth + 1);
        out.push(`${pad}</#list>`);
        return;
      }
      emitLeaf(node, field, scope, depth);
      return;
    }

    if (field && field.type === 'fieldset') {
      const group = detectRepeatingGroup(node);
      const loopVar = field.name;

      // Only the first repetition is kept; the rest are produced by the loop.
      if (group) {
        out.push(`${pad}${openTag(node)}`);
        out.push(`${pad}\t<#list ${pathFor(scope, field.name)}.getSiblings() as ${loopVar}>`);
        emit(group[0], loopVar, depth + 2);
        out.push(`${pad}\t</#list>`);
        out.push(`${pad}</${node.tag}>`);
        return;
      }

      // The fieldset came from a run of identical siblings, so the node is the repetition itself.
      out.push(`${pad}<#list ${pathFor(scope, field.name)}.getSiblings() as ${loopVar}>`);
      out.push(`${pad}\t${openTag(node, hrefOf(node, loopVar))}`);
      childrenToEmit(node).forEach((k) => emit(k, loopVar, depth + 2));
      out.push(`${pad}\t</${node.tag}>`);
      out.push(`${pad}</#list>`);
      return;
    }

    const kids = elementChildren(node);
    if (VOID_ELEMENTS.has(node.tag)) {
      out.push(`${pad}${openTag(node)}`);
      return;
    }
    if (!kids.length) {
      out.push(`${pad}${openTag(node, hrefOf(node, scope))}${ownText(node)}</${node.tag}>`);
      return;
    }

    // When the children are repetitions of one repeatable field, the loop replaces them all.
    out.push(`${pad}${openTag(node, hrefOf(node, scope))}`);
    childrenToEmit(node).forEach((k) => emit(k, scope, depth + 1));
    out.push(`${pad}</${node.tag}>`);
  }

  /** Drops every repetition after the first, so one <#list> stands in for the whole run. */
  function childrenToEmit(node) {
    const leafGroup = detectRepeatingGroup(node);
    if (leafGroup && byNode.has(leafGroup[0])) return [leafGroup[0]];

    const emitted = [];
    siblingRuns(node).forEach((run) => {
      const field = byNode.get(run[0]);
      if (run.length >= 2 && field && field.repeatable) emitted.push(run[0]);
      else emitted.push(...run);
    });
    return emitted;
  }

  const body = (function findBody(n) {
    if (n.tag === 'body') return n;
    for (const c of n.children || []) {
      const hit = findBody(c);
      if (hit) return hit;
    }
    return null;
  })(root) || root;

  elementChildren(body).forEach((c) => emit(c, null, 0));
  return out.join('\n') + '\n';
}

function main() {
  const argv = process.argv.slice(2);
  const file = argv.find((a) => !a.startsWith('--'));
  if (!file) {
    console.error('Usage: node tools/liferay/generate-template.js <path-to-html> [--out <file>]');
    process.exit(1);
  }
  if (!fs.existsSync(file)) {
    console.error(`No such file: ${file}`);
    process.exit(1);
  }

  const outIdx = argv.indexOf('--out');
  const feature = path.basename(path.dirname(path.resolve(file)));
  const outFile = outIdx !== -1 ? argv[outIdx + 1] : path.join(require('./lib/paths').outputDir(), feature, 'template.ftl');

  const root = parse(fs.readFileSync(file, 'utf8'));
  let fields = extract(root, {});
  const fieldsFile = path.join(path.dirname(outFile), 'fields.json');
  if (fs.existsSync(fieldsFile)) {
    const saved = JSON.parse(fs.readFileSync(fieldsFile, 'utf8'));
    fields = alignFields(fields, fieldNames(saved.fields || []));
  }
  const ftl = generate(root, fields);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, ftl, 'utf8');

  const placeholders = (ftl.match(/\$\{[^}]+\}/g) || []).length;
  const loops = (ftl.match(/<#list /g) || []).length;

  console.log(`source       : ${file}`);
  console.log(`feature      : ${humanize(words(feature))}`);
  console.log(`placeholders : ${placeholders}`);
  console.log(`loops        : ${loops}`);
  console.log('');
  console.log(`Wrote ${outFile}`);
  console.log('Review it, then run create-template.js with the structure id.');
}

if (require.main === module) main();

module.exports = { generate };
