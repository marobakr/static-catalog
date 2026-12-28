#!/usr/bin/env node
'use strict';

// Creates a Web Content article from the source HTML, using the visible text and image
// paths as its values. Intended for seeding a freshly created structure with realistic
// sample content so the template can be previewed.
//
// Repeatable fieldsets are filled from every repetition in the HTML, not just the first.
//
// Image fields cannot hold a local path, so the referenced files are uploaded into the
// Documents & Media folder named by --folder (created on first use) and the field points
// at the resulting Document.
//
// Usage:
//   node tools/liferay/create-content.js <path-to-html> --structure <id> [--title "..."]
//                                        [--folder agent-static-pages] [--images app]
//   add --apply to actually create it

const fs = require('fs');
const path = require('path');
const { config, authRequest } = require('./client');
const { parse, elementChildren, textOf } = require('./lib/html-parser');
const { extract, detectRepeatingGroup, siblingRuns, backgroundImageUrl, words, humanize } = require('./extract-fields');
const { ensureFolder, ensureDocument, imageFieldValue } = require('./lib/documents');

const IMAGE_FOLDER = 'agent-static-pages';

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

function valueOf(node, type, field) {
  if (!node) return '';
  if (field && field.linkUrl) return node.attrs.href || '';
  if (type === 'image') return imageSrc(node);
  if (node.tag === 'input') return node.attrs.value || '';
  return textOf(node).trim();
}

/** An image is either an <img> or an element with an inline background-image. */
function imageSrc(node) {
  if (!node) return '';
  return node.attrs.src || backgroundImageUrl(node) || '';
}

/** The file the HTML points at, looked up next to the HTML and then under the images root. */
function resolveLocal(src, htmlDir, imagesRoot) {
  if (!src || /^(https?:)?\/\//.test(src) || src.startsWith('data:')) return null;
  const clean = src.split(/[?#]/)[0];
  return [path.resolve(htmlDir, clean), path.resolve(imagesRoot, clean)].find((f) => fs.existsSync(f)) || null;
}

/**
 * Every repetition a repeatable field stands for. The extractor collapses a contiguous run
 * of same-signature siblings into one field, so the values have to be read back the same way;
 * detectRepeatingGroup alone misses runs that sit beside unrelated siblings.
 */
function repetitionsOf(node) {
  if (!node) return [];
  if (!node.parent) return [node];
  const run = siblingRuns(node.parent).find((r) => r.includes(node));
  return run && run.length > 1 ? run : [node];
}

function build(fields, scopeNode, scopeTemplate, images) {
  const out = [];

  fields.forEach((field) => {
    // Inside a repetition, read the equivalent slot rather than the original node.
    const node =
      scopeTemplate && field.node && scopeNode !== scopeTemplate
        ? counterpart(field.node, scopeTemplate, scopeNode)
        : field.node;

    if (field.type === 'fieldset') {
      const group = detectRepeatingGroup(field.node) || repetitionsOf(field.node);
      group.forEach((member) => {
        // A fieldset is transient: it carries no value of its own, only its children.
        out.push({
          name: field.name,
          repeatable: true,
          nestedContentFields: build(field.fields, member, group[0], images),
        });
      });
      return;
    }

    if (field.type === 'image') {
      const members = field.repeatable ? repetitionsOf(node) : [node];
      members.forEach((member) => {
        // The value is filled in later, once the file has been uploaded as a Document.
        const entry = {
          name: field.name,
          repeatable: Boolean(field.repeatable),
          contentFieldValue: {},
          nestedContentFields: [],
        };
        images.push({ field: field.name, src: imageSrc(member), entry });
        out.push(entry);
      });
      return;
    }

    if (field.repeatable) {
      repetitionsOf(node).forEach((member) => {
        out.push({
          name: field.name,
          repeatable: true,
          contentFieldValue: { data: valueOf(member, field.type, field) },
          nestedContentFields: [],
        });
      });
      return;
    }

    out.push({
      name: field.name,
      repeatable: false,
      contentFieldValue: { data: valueOf(node, field.type, field) },
      nestedContentFields: [],
    });
  });

  return out;
}

/** Removes the given field entries from the payload tree, at any depth. */
function prune(payload, drop) {
  if (!drop.size) return;
  (function walk(holder) {
    const list = holder.contentFields || holder.nestedContentFields;
    if (!list) return;
    const kept = list.filter((f) => !drop.has(f));
    kept.forEach(walk);
    if (holder.contentFields) holder.contentFields = kept;
    else holder.nestedContentFields = kept;
  })(payload);
}

async function grantGuestView(contentId) {
  const endpoint = `/o/headless-delivery/v1.0/structured-contents/${contentId}/permissions`;
  const permission = await authRequest('PUT', endpoint, {
    body: [{ roleName: 'Guest', actionIds: ['VIEW'] }],
    timeout: 45000,
  });

  if (permission.status >= 400) {
    throw new Error(`Guest VIEW permission failed (HTTP ${permission.status}): ${(permission.text || '').slice(0, 300)}`);
  }

  const check = await authRequest('GET', endpoint, {
    timeout: 45000,
  });

  const guest = check.json && (check.json.items || []).find(item => item.roleName === 'Guest');
  if (check.status !== 200 || !guest || !guest.actionIds.includes('VIEW')) {
    throw new Error(`Guest VIEW permission read-back failed (HTTP ${check.status})`);
  }

  console.log('guest    : VIEW granted and verified');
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
  const folderName = arg('folder', IMAGE_FOLDER);
  const imagesRoot = path.resolve(arg('images', 'app'));
  const apply = process.argv.includes('--apply');

  const root = parse(fs.readFileSync(file, 'utf8'));
  const fields = extract(root, {});
  const images = [];
  const contentFields = build(fields, null, null, images);

  const htmlDir = path.dirname(path.resolve(file));
  images.forEach((img) => {
    img.file = resolveLocal(img.src, htmlDir, imagesRoot);
  });

  const unresolved = images.filter((i) => !i.file);
  const resolved = images.filter((i) => i.file);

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
  console.log(`folder    : ${folderName}`);
  if (resolved.length) {
    console.log(`images    : ${resolved.map((i) => `${i.field} <- ${path.relative(process.cwd(), i.file).replace(/\\/g, '/')}`).join(', ')}`);
  }
  if (unresolved.length) {
    console.log(`skipped   : ${unresolved.map((i) => `${i.field} (no local file for "${i.src}")`).join(', ')}`);
  }

  const outFile = path.join(require('./lib/paths').outputDir(), feature, 'content.json');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  if (!apply) {
    const { folder } = await ensureFolder(folderName, { apply: false });
    console.log(folder ? `          folder exists (id ${folder.id})` : '          folder does not exist yet; it will be created');
    prune(payload, new Set(unresolved.map((i) => i.entry)));
    fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), 'utf8');
    console.log('');
    console.log(`Dry run. Payload written to ${outFile}`);
    console.log('Re-run with --apply to create the web content.');
    return;
  }

  const { folder, created } = await ensureFolder(folderName);
  console.log(created ? `          created folder (id ${folder.id})` : `          folder exists (id ${folder.id})`);

  const uploads = new Map();
  const failed = [];
  for (const img of resolved) {
    if (!uploads.has(img.file)) {
      // One rejected file (size limits, blocked extensions) must not sink the whole article.
      try {
        const { document, uploaded } = await ensureDocument(folder.id, img.file);
        uploads.set(img.file, document);
        console.log(`          ${uploaded ? 'uploaded' : 'reused  '} ${document.title} (id ${document.id})`);
      } catch (err) {
        uploads.set(img.file, null);
        console.log(`          FAILED   ${path.basename(img.file)}: ${err.message.split('\n')[0]}`);
      }
    }
    const doc = uploads.get(img.file);
    if (doc) img.entry.contentFieldValue = imageFieldValue(doc);
    else failed.push(img);
  }

  // Fields with no usable Document cannot carry a value, so they must not be sent at all.
  prune(payload, new Set([...unresolved, ...failed].map((i) => i.entry)));
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), 'utf8');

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
  try {
    await grantGuestView(id);
  } catch (err) {
    console.error(`Created, but guest VIEW permission was not granted: ${err.message}`);
    process.exit(1);
  }
  console.log('Verified by reading it back.');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
