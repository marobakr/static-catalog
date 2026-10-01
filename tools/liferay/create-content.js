#!/usr/bin/env node
'use strict';

// Creates a Web Content article from the source HTML, using the visible text and image
// paths as its values. Intended for seeding a freshly created structure with realistic
// sample content so the template can be previewed.
//
// Repeatable fieldsets are filled from every repetition in the HTML, not just the first.
//
// Usage:
//   node tools/liferay/create-content.js <path-to-html> --structure <id> [--title "..."]
//   add --apply to actually create it

const fs = require('fs');
const path = require('path');
const { config, authRequest } = require('./client');
const { parse, elementChildren, textOf } = require('./lib/html-parser');
const { extract, detectRepeatingGroup, words, humanize } = require('./extract-fields');

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 ? process.argv[i + 1] : fallback;
}

function signature(node) {
  return `${node.tag}.${(node.classList || []).slice().sort().join('.')}`;
}

function descendants(root) {
  const out = [];
  (function walk(n) {
    elementChildren(n).forEach((c) => {
      out.push(c);
      walk(c);
    });
  })(root);
  return out;
}

/**
 * Finds the node in `member` that plays the same role as `node` does in `template`.
 * Child index alone is unreliable: a repetition with one fewer paragraph would shift
 * every following value by one slot.
 */
function counterpart(node, template, member) {
  const sig = signature(node);
  const inTemplate = descendants(template).filter((n) => signature(n) === sig);
  const occurrence = inTemplate.indexOf(node);
  if (occurrence === -1) return null;
  return descendants(member).filter((n) => signature(n) === sig)[occurrence] || null;
}

function valueOf(node, type) {
  if (!node) return '';
  if (type === 'image') return node.attrs.src || '';
  if (node.tag === 'input') return node.attrs.value || '';
  return textOf(node).trim();
}

function build(fields, scopeNode, scopeTemplate, skipped) {
  const out = [];

  fields.forEach((field) => {
    // Inside a repetition, read the equivalent slot rather than the original node.
    const node =
      scopeTemplate && field.node && scopeNode !== scopeTemplate
        ? counterpart(field.node, scopeTemplate, scopeNode)
        : field.node;

    if (field.type === 'fieldset') {
      const group = detectRepeatingGroup(field.node) || [field.node];
      group.forEach((member) => {
        // A fieldset is transient: it carries no value of its own, only its children.
        out.push({
          name: field.name,
          repeatable: true,
          nestedContentFields: build(field.fields, member, group[0], skipped),
        });
      });
      return;
    }

    if (field.type === 'image') {
      // An image value must reference an uploaded Document; a local file path is not one.
      skipped.push(field.name);
      return;
    }

    if (field.repeatable) {
      const group = (node && node.parent && detectRepeatingGroup(node.parent)) || (node ? [node] : []);
      group.forEach((member) => {
        out.push({
          name: field.name,
          repeatable: true,
          contentFieldValue: { data: valueOf(member, field.type) },
          nestedContentFields: [],
        });
      });
      return;
    }

    out.push({
      name: field.name,
      repeatable: false,
      contentFieldValue: { data: valueOf(node, field.type) },
      nestedContentFields: [],
    });
  });

  return out;
}

async function main() {
  const file = process.argv[2];
  if (!file || file.startsWith('--')) {
    console.error('Usage: node tools/liferay/create-content.js <path-to-html> --structure <id> [--title "..."]');
    process.exit(1);
  }
  if (!fs.existsSync(file)) {
    console.error(`No such file: ${file}`);
    process.exit(1);
  }

  const structureId = arg('structure');
  if (!structureId) {
    console.error('Missing --structure <contentStructureId>');
    process.exit(1);
  }

  const feature = path.basename(path.dirname(path.resolve(file)));
  const title = arg('title', humanize(words(feature)));
  const apply = process.argv.includes('--apply');

  const root = parse(fs.readFileSync(file, 'utf8'));
  const fields = extract(root, {});
  const skipped = [];
  const contentFields = build(fields, null, null, skipped);

  const payload = {
    contentStructureId: Number(structureId),
    title,
    title_i18n: { [config.defaultLocale || 'en_US']: title },
    contentFields,
  };

  const count = (list) => list.reduce((n, f) => n + 1 + count(f.nestedContentFields || []), 0);
  console.log(`structure : ${structureId}`);
  console.log(`title     : ${title}`);
  console.log(`values    : ${count(contentFields)}`);
  if (skipped.length) {
    console.log(`skipped   : ${skipped.join(', ')} (image fields need an uploaded Document)`);
  }

  const outFile = path.join('liferay', feature, 'content.json');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), 'utf8');

  if (!apply) {
    console.log('');
    console.log(`Dry run. Payload written to ${outFile}`);
    console.log('Re-run with --apply to create the web content.');
    return;
  }

  const res = await authRequest('POST', `/o/headless-delivery/v1.0/sites/${config.siteId}/structured-contents`, {
    body: payload,
    timeout: 60000,
  });

  console.log('');
  console.log(`status    : ${res.status}`);
  if (res.status >= 400) {
    console.error((res.text || '').slice(0, 600));
    process.exit(1);
  }

  const id = res.json && res.json.id;
  const check = await authRequest(
    'GET',
    `/o/headless-delivery/v1.0/structured-contents/${id}?nestedFields=contentFields`,
    { timeout: 45000 }
  );
  if (check.status !== 200 || !check.json) {
    console.error('Created, but reading it back failed. Verify in the UI.');
    process.exit(1);
  }

  console.log(`contentId : ${id}`);
  console.log(`key       : ${check.json.key || ''}`);
  console.log(`stored    : ${count(check.json.contentFields || [])} values`);
  console.log('Verified by reading it back.');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
