#!/usr/bin/env node
'use strict';

// Rewrites the source HTML into a Liferay FreeMarker template, replacing the elements that
// became structure fields with the matching ${Field.getData()} expressions.
//
// It reuses the extractor's traversal, so the template and the structure always agree on
// which element is which field.
//
// Usage:
//   node tools/liferay/generate-template.js <path-to-html> [--out <file>]

const fs = require('fs');
const path = require('path');
const { parse, elementChildren, VOID_ELEMENTS } = require('./lib/html-parser');
const { extract, detectRepeatingGroup, words, humanize, SKIP_TAGS } = require('./extract-fields');

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function openTag(node, overrides = {}) {
  const attrs = { ...node.attrs, ...overrides };
  const rendered = Object.entries(attrs)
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

function generate(root, fields) {
  const byNode = new Map();
  (function index(list) {
    list.forEach((f) => {
      if (f.node) byNode.set(f.node, f);
      if (f.fields) index(f.fields);
    });
  })(fields);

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

    out.push(`${pad}${openTag(node)}${expr}</${node.tag}>`);
  }

  function emit(node, scope, depth) {
    if (!node || node.tag === '#text') return;
    if (SKIP_TAGS.has(node.tag)) return;
    if ('data-lfr-ignore' in node.attrs) return;

    const field = byNode.get(node);
    const pad = indentOf(depth);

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
      out.push(`${pad}${openTag(node)}`);
      out.push(`${pad}\t<#list ${pathFor(scope, field.name)}.getSiblings() as ${loopVar}>`);
      // Only the first repetition is kept; the rest are produced by the loop.
      emit(group ? group[0] : node, loopVar, depth + 2);
      out.push(`${pad}\t</#list>`);
      out.push(`${pad}</${node.tag}>`);
      return;
    }

    const kids = elementChildren(node);
    if (VOID_ELEMENTS.has(node.tag)) {
      out.push(`${pad}${openTag(node)}`);
      return;
    }
    if (!kids.length) {
      out.push(`${pad}${openTag(node)}</${node.tag}>`);
      return;
    }

    // When the children are repetitions of one repeatable field, the loop replaces them all.
    const leafGroup = detectRepeatingGroup(node);
    const emitted = leafGroup && byNode.has(leafGroup[0]) ? [leafGroup[0]] : kids;

    out.push(`${pad}${openTag(node)}`);
    emitted.forEach((k) => emit(k, scope, depth + 1));
    out.push(`${pad}</${node.tag}>`);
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

/** Web content has no page of its own, so linked stylesheets must travel with the template. */
function inlineStyles(root, htmlFile) {
  const css = [];
  (function walk(n) {
    if (n.tag === 'link' && /stylesheet/i.test(n.attrs.rel || '')) {
      const href = n.attrs.href || '';
      if (href && !/^(https?:)?\/\//.test(href)) {
        const file = path.resolve(path.dirname(htmlFile), href);
        if (fs.existsSync(file)) css.push(fs.readFileSync(file, 'utf8'));
      }
    }
    if (n.tag === 'style') {
      const text = (n.children || []).map((c) => c.text || '').join('');
      if (text.trim()) css.push(text);
    }
    (n.children || []).forEach(walk);
  })(root);

  return css.length ? `<style>\n${css.join('\n').trim()}\n</style>\n\n` : '';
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
  const outFile = outIdx !== -1 ? argv[outIdx + 1] : path.join('liferay', feature, 'template.ftl');

  const root = parse(fs.readFileSync(file, 'utf8'));
  const fields = extract(root, {});
  const ftl = inlineStyles(root, path.resolve(file)) + generate(root, fields);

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
