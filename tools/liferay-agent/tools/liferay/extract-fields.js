#!/usr/bin/env node
'use strict';

// Turns an HTML export into a reviewable field list for a Liferay Web Content structure.
//
// Explicit annotations always win over inference:
//   data-lfr-field="Title"      field name
//   data-lfr-label="Hero Title" editor label
//   data-lfr-type="rich_text"   DDM field type
//   data-lfr-repeatable="true"  repeatable fieldset
//   data-lfr-ignore             exclude this element and its subtree
//
// Inference, when annotations are absent:
//   - a parent with 2+ identical element children  -> repeatable fieldset (first child is the template)
//   - img, or svg whose class contains "icon"      -> image
//   - p/div text longer than RICH_TEXT_MIN         -> rich_text
//   - headings, spans, buttons, short text         -> text
//   - empty presentational elements                -> skipped
//
// Usage:
//   node tools/liferay/extract-fields.js <path-to-html> [--name "Structure Name"] [--out <file>]

const fs = require('fs');
const path = require('path');
const { parse, textOf, ownText, elementChildren } = require('./lib/html-parser');
const { config } = require('./client');

const RICH_TEXT_MIN = 180;
const SKIP_TAGS = new Set(['script', 'style', 'head', 'meta', 'link', 'title', 'br', 'hr', 'path', 'rect', 'circle', 'line', 'polygon', 'polyline', 'g', 'defs', 'use']);

// Structural words that add nothing to a field name.
const NOISE_WORDS = new Set(['container', 'wrapper', 'section', 'list', 'group', 'row', 'col', 'inner', 'outer', 'content', 'block', 'item', 'box']);

function words(s) {
  return String(s)
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

function pascal(list) {
  return list.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
}

function humanize(list) {
  return list.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

/** Drops repeated words so "avatar-left" + "avatar-text" becomes AvatarLeftText. */
function mergeWords(parentWords, ownWords) {
  const out = [...parentWords];
  ownWords.forEach((w) => {
    if (!out.includes(w)) out.push(w);
  });
  return out;
}

function nameWords(node) {
  // Inline SVG icons rarely carry their own class; the meaning sits on the wrapper.
  if (node.tag === 'svg' && !(node.classList || []).length && node.parent) {
    const parentCls = (node.parent.classList || []).filter((c) => !/^(js-|is-|has-)/.test(c));
    if (parentCls.length) return words(parentCls[0]);
  }

  const cls = node.classList || [];
  const meaningful = cls.filter((c) => !/^(js-|is-|has-)/.test(c));
  const source = meaningful.length ? meaningful[meaningful.length - 1] : node.tag;
  return words(source);
}

function stripNoise(list) {
  const filtered = list.filter((w) => !NOISE_WORDS.has(w));
  return filtered.length ? filtered : list;
}

/** Signature used to decide whether sibling elements are repetitions of one pattern. */
function signature(node) {
  const cls = (node.classList || [])
    .filter((c) => !/(left|right|first|last|active|\d+$)/.test(c))
    .sort()
    .join('.');
  return `${node.tag}.${cls}`;
}

function detectRepeatingGroup(node) {
  const kids = elementChildren(node).filter((k) => !SKIP_TAGS.has(k.tag));
  if (kids.length < 2) return null;

  const counts = new Map();
  kids.forEach((k) => {
    const s = signature(k);
    if (!counts.has(s)) counts.set(s, []);
    counts.get(s).push(k);
  });

  for (const [, group] of counts) {
    if (group.length >= 2 && group.length === kids.length) return group;
  }
  return null;
}

/**
 * Splits the visible children into contiguous runs of the same signature. A run of 2+ is a
 * repetition of one pattern even when the parent also holds unrelated children, so sibling
 * paragraphs that differ only in their text collapse into a single repeatable field.
 */
function siblingRuns(node) {
  const kids = elementChildren(node).filter((k) => !SKIP_TAGS.has(k.tag) && k.tag !== '#text');

  const runs = [];
  kids.forEach((kid) => {
    const last = runs[runs.length - 1];
    if (last && signature(last[0]) === signature(kid)) last.push(kid);
    else runs.push([kid]);
  });
  return runs;
}

/** The url() of an inline background declaration, which is as much an image as an <img> is. */
function backgroundImageUrl(node) {
  const style = (node.attrs && node.attrs.style) || '';
  const m = /background(?:-image)?\s*:[^;]*url\(\s*(['"]?)([^'")]+)\1\s*\)/i.exec(style);
  return m ? m[2].trim() : null;
}

function inferType(node) {
  const tag = node.tag;
  if (tag === 'img') return 'image';
  if (tag === 'svg') {
    const own = node.classList || [];
    const parentCls = (node.parent && node.parent.classList) || [];
    return [...own, ...parentCls].some((c) => /icon|logo|illustration/i.test(c)) ? 'image' : null;
  }
  if (tag === 'input') {
    const t = (node.attrs.type || 'text').toLowerCase();
    if (t === 'checkbox') return 'checkbox';
    if (t === 'number') return 'numeric';
    if (t === 'date') return 'date';
    return 'text';
  }
  if (tag === 'select') return 'select';
  if (tag === 'a') return 'text';

  const text = ownText(node);
  if (!text) return null;
  if (text.length >= RICH_TEXT_MIN) return 'rich_text';
  return 'text';
}

function extract(root, opts) {
  const fields = [];
  const used = new Set();

  // The generator needs to find the element a field came from, but the mapping must not
  // end up in fields.json, so it is kept non-enumerable.
  function push(sink, field, node) {
    Object.defineProperty(field, 'node', { value: node, enumerable: false });
    sink.push(field);
  }

  function uniqueName(baseWords, ancestorWords) {
    let candidate = pascal(stripNoise(baseWords));
    if (!used.has(candidate)) {
      used.add(candidate);
      return { name: candidate, label: humanize(stripNoise(baseWords)) };
    }
    const merged = stripNoise(mergeWords(ancestorWords, baseWords));
    candidate = pascal(merged);
    let n = 2;
    while (used.has(candidate)) candidate = pascal(merged) + n++;
    used.add(candidate);
    return { name: candidate, label: humanize(merged) };
  }

  function walk(node, sink, ancestorWords) {
    if (!node || SKIP_TAGS.has(node.tag)) return;
    if (node.tag === '#text') return;
    if ('data-lfr-ignore' in node.attrs) return;

    const annotatedName = node.attrs['data-lfr-field'];
    const annotatedType = node.attrs['data-lfr-type'];
    const annotatedRepeat = node.attrs['data-lfr-repeatable'] === 'true';

    if (!annotatedName) pushBackground(node, sink, ancestorWords);

    if (annotatedName && annotatedType !== 'fieldset') {
      const name = pascal(words(annotatedName));
      used.add(name);
      const label = node.attrs['data-lfr-label'] || humanize(words(annotatedName));
      const required = node.attrs['data-lfr-required'] === 'true';

      if (node.tag === 'a' && !annotatedRepeat) {
        pushLink(node, sink, name, label, required);
        return;
      }

      push(
        sink,
        {
          name,
          label,
          type: annotatedType || inferType(node) || 'text',
          required,
          repeatable: annotatedRepeat,
          sample: textOf(node).slice(0, 120) || undefined,
        },
        node
      );
      return;
    }

    const ownWords = nameWords(node);
    const group = detectRepeatingGroup(node);

    if (group || (annotatedName && annotatedType === 'fieldset')) {
      const baseWords = group ? ownWords : words(annotatedName);
      const { name, label } = uniqueName(baseWords, ancestorWords);
      const nested = [];
      walkChildren(group ? group[0] : node, nested, mergeWords(ancestorWords, baseWords));
      if (group && nested.length) pushHref(group[0], nested, mergeWords(ancestorWords, baseWords));

      if (nested.length) {
        push(
          sink,
          {
            name,
            label: node.attrs['data-lfr-label'] || label,
            type: 'fieldset',
            repeatable: true,
            required: false,
            occurrences: group ? group.length : undefined,
            fields: nested,
          },
          node
        );
        return;
      }

      // The repetitions carry no nested elements (e.g. sibling <p>), so the group is a
      // single repeatable field rather than a fieldset of one field per repetition.
      if (group) {
        const leafType = inferType(group[0]);
        if (leafType) {
          const item = uniqueName(nameWords(group[0]), mergeWords(ancestorWords, baseWords));
          push(
            sink,
            {
              name: item.name,
              label: item.label,
              type: leafType,
              required: false,
              repeatable: true,
              occurrences: group.length,
              sample: textOf(group[0]).slice(0, 120) || undefined,
            },
            group[0]
          );
          return;
        }
      }
    }

    const type = inferType(node);
    const kids = elementChildren(node).filter((k) => !SKIP_TAGS.has(k.tag));

    if (type && (kids.length === 0 || type === 'image')) {
      const { name, label } = uniqueName(ownWords, ancestorWords);

      if (node.tag === 'a') {
        pushLink(node, sink, name, label, false);
        return;
      }

      const sample = type === 'image' ? node.attrs.src || node.attrs.alt : textOf(node);
      push(
        sink,
        {
          name,
          label,
          type,
          required: false,
          repeatable: false,
          sample: sample ? String(sample).slice(0, 120) : undefined,
        },
        node
      );
      return;
    }

    walkChildren(node, sink, kids.length > 1 ? ancestorWords : mergeWords(ancestorWords, ownWords));
    pushHref(node, sink, ancestorWords);
  }

  /** A background image is a field of its own, so the element can still carry children. */
  function pushBackground(node, sink, ancestorWords) {
    const url = backgroundImageUrl(node);
    if (!url) return;

    const { name, label } = uniqueName([...nameWords(node), 'background'], ancestorWords);
    push(
      sink,
      {
        name,
        label,
        type: 'image',
        required: false,
        repeatable: false,
        sample: url.slice(0, 120),
      },
      node
    );
  }

  /** A link is two things an editor changes independently: the words and the destination. */
  function pushLink(node, sink, name, label, required) {
    let urlName = `${name}Url`;
    let n = 2;
    while (used.has(urlName)) urlName = `${name}Url${n++}`;
    used.add(urlName);

    const text = {
      name,
      label,
      type: 'text',
      required,
      repeatable: false,
      sample: textOf(node).slice(0, 120) || undefined,
    };
    const url = {
      name: urlName,
      label: `${label} link`,
      type: 'text',
      required: false,
      repeatable: false,
      sample: node.attrs.href || undefined,
    };

    // The generator renders both from the same <a>, and only the text field owns the node.
    Object.defineProperty(text, 'urlField', { value: url, enumerable: false });
    Object.defineProperty(url, 'linkUrl', { value: true, enumerable: false });

    push(sink, text, node);
    push(sink, url, node);
  }

  /** A link whose content is other elements (label + icon) still needs an editable destination. */
  function pushHref(node, sink, ancestorWords) {
    if (node.tag !== 'a' || !('href' in node.attrs)) return;
    const { name, label } = uniqueName([...nameWords(node), 'url'], ancestorWords);
    const url = {
      name,
      label,
      type: 'text',
      required: false,
      repeatable: false,
      sample: node.attrs.href || undefined,
    };
    Object.defineProperty(url, 'linkUrl', { value: true, enumerable: false });
    Object.defineProperty(url, 'anchorHref', { value: true, enumerable: false });
    push(sink, url, node);
  }

  function walkChildren(node, sink, ancestorWords) {
    siblingRuns(node).forEach((run) => {
      if ('data-lfr-ignore' in run[0].attrs) return;
      if (run.length >= 2) emitRun(run, sink, ancestorWords);
      else walk(run[0], sink, ancestorWords);
    });
  }

  /** A run of identical siblings becomes one repeatable field, or one repeatable fieldset. */
  function emitRun(run, sink, ancestorWords) {
    const first = run[0];
    const annotatedName = first.attrs['data-lfr-field'];
    const baseWords = annotatedName ? words(annotatedName) : nameWords(first);

    let name;
    let label;
    if (annotatedName) {
      name = pascal(baseWords);
      used.add(name);
      label = first.attrs['data-lfr-label'] || humanize(baseWords);
    } else {
      ({ name, label } = uniqueName(baseWords, ancestorWords));
    }

    const nested = [];
    pushBackground(first, nested, mergeWords(ancestorWords, baseWords));
    walkChildren(first, nested, mergeWords(ancestorWords, baseWords));
    if (nested.length) pushHref(first, nested, mergeWords(ancestorWords, baseWords));

    if (nested.length) {
      push(
        sink,
        {
          name,
          label,
          type: 'fieldset',
          repeatable: true,
          required: false,
          occurrences: run.length,
          fields: nested,
        },
        first
      );
      return;
    }

    const type = first.attrs['data-lfr-type'] || inferType(first);
    if (!type) return;

    push(
      sink,
      {
        name,
        label,
        type,
        required: first.attrs['data-lfr-required'] === 'true',
        repeatable: true,
        occurrences: run.length,
        sample: textOf(first).slice(0, 120) || undefined,
      },
      first
    );
  }

  const body = (function findBody(n) {
    if (n.tag === 'body') return n;
    for (const c of n.children || []) {
      const hit = findBody(c);
      if (hit) return hit;
    }
    return null;
  })(root) || root;

  walkChildren(body, fields, []);
  return fields;
}

function main() {
  const argv = process.argv.slice(2);
  const file = argv.find((a) => !a.startsWith('--'));
  if (!file) {
    console.error('Usage: node tools/liferay/extract-fields.js <path-to-html> [--name "Structure Name"] [--out <file>]');
    process.exit(1);
  }

  const nameIdx = argv.indexOf('--name');
  const outIdx = argv.indexOf('--out');

  const html = fs.readFileSync(file, 'utf8');
  const feature = path.basename(path.dirname(path.resolve(file)));
  const structureName = nameIdx !== -1 ? argv[nameIdx + 1] : humanize(words(feature));

  const fields = extract(parse(html), {});

  const doc = {
    feature,
    source: path.relative(process.cwd(), path.resolve(file)).replace(/\\/g, '/'),
    structureName,
    contentType: 'journal',
    defaultLanguageId: config.defaultLocale || 'en_US',
    availableLanguageIds: config.availableLocales || ['en_US'],
    fields,
  };

  const outFile = outIdx !== -1
    ? argv[outIdx + 1]
    : path.join(require('./lib/paths').outputDir(), feature, 'fields.json');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(doc, null, 2), 'utf8');

  const count = (list) => list.reduce((n, f) => n + 1 + (f.fields ? count(f.fields) : 0), 0);
  const show = (list, indent) => {
    list.forEach((f) => {
      const rep = f.repeatable ? ' [repeatable]' : '';
      const occ = f.occurrences ? ` (${f.occurrences} in HTML)` : '';
      console.log(`${indent}${f.name.padEnd(22 - indent.length)} ${f.type.padEnd(14)}${rep}${occ}`);
      if (f.sample) console.log(`${indent}  ${'"' + f.sample + '"'}`);
      if (f.fields) show(f.fields, indent + '    ');
    });
  };

  console.log(`structure : ${structureName}`);
  console.log(`source    : ${doc.source}`);
  console.log(`fields    : ${count(fields)}`);
  console.log('');
  show(fields, '');
  console.log('');
  console.log(`Wrote ${outFile}`);
  console.log('Review and edit that file, then run create-structure.js.');
}

if (require.main === module) main();

module.exports = { extract, detectRepeatingGroup, siblingRuns, backgroundImageUrl, words, pascal, humanize, SKIP_TAGS };