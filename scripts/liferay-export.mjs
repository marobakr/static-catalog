#!/usr/bin/env node
// Renders component variants from Storybook into Liferay-ready source folders + a preview page.
//
//   node scripts/liferay-export.mjs <component id|name> [--variants <list>|all] [--set arg=value ...] [--name <feature>]
//
//   --variants  comma list of variant ids (C12-V1 or V1), export names or story names; default: all
//   --set       override an arg for every selected variant (repeatable), e.g. --set recommended=true
//   --name      feature folder name (only with a single variant); default <component>[-<variant>]
//
// For each variant writes packages/liferay/<feature>/{source.html, images/} — the input of
// tools/liferay-agent (extract-fields / generate-template / create-content) — and one preview page
// packages/liferay/.preview/<component>.html showing every selected variant.
// Styles and JS come from packages/liferay/theme/{theme.css,theme.js}, not from the template.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { resolve, dirname, basename, extname, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  REPO_ROOT,
  COMPONENTS_ROOT,
  REGISTRY_FILE,
  openStories,
  closeStories,
  loadComponent,
  renderStory,
  sanitize,
  repoPath,
} from './lib/stories.mjs';

const OUT_ROOT = resolve(REPO_ROOT, 'packages', 'liferay');
const PREVIEW_DIR = resolve(OUT_ROOT, '.preview');
const THEME_CSS = resolve(OUT_ROOT, 'theme', 'theme.css');
const THEME_JS = resolve(OUT_ROOT, 'theme', 'theme.js');
const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' };
const ASSET_URL = /(?:\/@fs\/[^"')\s]+?|\/src\/[^"')\s]+?)\.(?:png|jpe?g|svg|gif|webp|avif)/g;

function parseArgs(argv) {
  const out = { target: null, variants: 'all', set: {}, name: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--variants') out.variants = argv[++i];
    else if (a === '--name') out.name = argv[++i];
    else if (a === '--set') {
      const [k, ...rest] = argv[++i].split('=');
      const raw = rest.join('=');
      try {
        out.set[k] = JSON.parse(raw);
      } catch {
        out.set[k] = raw;
      }
    } else if (!out.target) out.target = a;
  }
  return out;
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const opts = parseArgs(process.argv.slice(2));
if (!opts.target) fail('Usage: node scripts/liferay-export.mjs <component id|name> [--variants <list>|all] [--set arg=value] [--name <feature>]');
if (!existsSync(REGISTRY_FILE)) fail('component-registry.json missing. Run: npm run components:registry');

const registry = JSON.parse(readFileSync(REGISTRY_FILE, 'utf8'));
const t = opts.target.toLowerCase();
const component = registry.components.find((c) => c.id.toLowerCase() === t || c.name === t || c.title.toLowerCase() === t);
if (!component) fail(`Unknown component "${opts.target}". Run: npm run components:registry -- --list`);

const wanted =
  opts.variants === 'all'
    ? component.variants
    : opts.variants.split(',').map((raw) => {
        const k = raw.trim().toLowerCase();
        const v = component.variants.find(
          (v) => v.id.toLowerCase() === k || v.id.toLowerCase().endsWith(`-${k}`) || v.export.toLowerCase() === k || v.name.toLowerCase() === k
        );
        if (!v) fail(`Unknown variant "${raw}" for ${component.id} ${component.name}. Known: ${component.variants.map((v) => `${v.id} ${v.name}`).join(', ')}`);
        return v;
      });
if (opts.name && wanted.length !== 1) fail('--name works with exactly one variant.');

const featureName = (v) => opts.name ?? (v.name.toLowerCase() === 'default' ? component.name : `${component.name}-${sanitize(v.name)}`);

/** Absolute path of an asset URL produced by Vite SSR. */
const assetPath = (url) => (url.startsWith('/@fs/') ? url.slice(5) : resolve(COMPONENTS_ROOT, `.${url}`));

const dataUri = (file) => `data:${MIME[extname(file).toLowerCase()] ?? 'application/octet-stream'};base64,${readFileSync(file).toString('base64')}`;

/** Drops state left by running init*() during render (e.g. data-vf-accordion-init) so the page JS re-initializes. */
const stripRuntimeState = (html) => html.replace(/\sdata-vf-[a-z-]+-init="[^"]*"/g, '');

/** Marks elements matching the story's `parameters.liferay.ignore` selectors with data-lfr-ignore (kept as static markup, not fields). */
function markIgnored(html, selectors = []) {
  if (!selectors.length) return html;
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  selectors.forEach((sel) => tpl.content.querySelectorAll(sel).forEach((el) => el.setAttribute('data-lfr-ignore', '')));
  return tpl.innerHTML;
}

const ASSET_URL_ONLY = new RegExp(`^${ASSET_URL.source}$`);

/** CSS custom property icons in inline styles (e.g. --vf-mega-menu-icon: url(...)) are inlined like CSS icons: not editable fields. */
const inlineStyleIcons = (html) =>
  html.replace(/(--[\w-]+:\s*url\(\s*['"]?)([^'")\s]+)(['"]?\s*\))/g, (m, open, url, close) =>
    ASSET_URL_ONLY.test(url) ? `${open}${dataUri(assetPath(url))}${close}` : m
  );

await openStories();
const results = [];
let error;
try {
  const { meta, stories } = await loadComponent(component.name);
  const knownArgs = new Set([...Object.keys(meta.argTypes ?? {}), ...Object.keys(meta.args ?? {})]);
  const unknown = Object.keys(opts.set).filter((k) => !knownArgs.has(k));
  if (unknown.length) throw new Error(`Unknown arg(s) for ${component.name}: ${unknown.join(', ')}. Known: ${[...knownArgs].join(', ')}`);
  for (const v of wanted) {
    const story = stories.find((s) => s.exportName === v.export).story;
    const ignore = { ...meta.parameters?.liferay, ...story.parameters?.liferay }.ignore;
    const html = inlineStyleIcons(stripRuntimeState(markIgnored(renderStory(meta, story, opts.set).html, ignore)));
    const feature = featureName(v);
    const dir = resolve(OUT_ROOT, feature);
    rmSync(resolve(dir, 'images'), { recursive: true, force: true });
    mkdirSync(resolve(dir, 'images'), { recursive: true });

    const used = new Map();
    const markup = html.replace(ASSET_URL, (url) => {
      const file = assetPath(url);
      if (!used.has(file)) {
        let name = basename(file);
        while ([...used.values()].includes(name)) name = `${basename(dirname(file))}-${name}`;
        used.set(file, name);
        copyFileSync(file, resolve(dir, 'images', name));
      }
      return `images/${used.get(file)}`;
    });

    rmSync(resolve(dir, 'styles.css'), { force: true });
    writeFileSync(
      resolve(dir, 'source.html'),
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${component.title} — ${v.name}</title>
</head>
<body>
<div class="vf-root">
${markup.trim()}
</div>
</body>
</html>
`,
      'utf8'
    );
    results.push({ v, feature, dir, markup });
  }
} catch (e) {
  error = e;
} finally {
  await closeStories();
}
if (error) fail(error.message);

// Preview: every selected variant on one page, using the global theme CSS/JS and each feature's images.
mkdirSync(PREVIEW_DIR, { recursive: true });
const previewFile = resolve(PREVIEW_DIR, `${component.name}.html`);
const rel = (p) => relative(PREVIEW_DIR, p).replace(/\\/g, '/');
if (!existsSync(THEME_CSS)) fail('Theme CSS missing. Run: npm run theme:css');
writeFileSync(
  previewFile,
  `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Preview — ${component.id} ${component.title}</title>
  <link rel="stylesheet" href="${rel(THEME_CSS)}" />
  <style>
    body { margin: 0; padding: 24px; background: #161616; color: #fff; font-family: system-ui, sans-serif; }
    body[data-bg="light"] { background: #fff; color: #161616; }
    body[data-bg="red"] { background: #e60000; }
    .pv-bar { display: flex; gap: 8px; margin-bottom: 24px; }
    .pv-variant { margin-bottom: 48px; }
    .pv-variant > h2 { font: 600 14px/1.4 system-ui, sans-serif; opacity: .8; margin: 0 0 12px; }
    .pv-variant > h2 code { font-weight: 400; }
  </style>
</head>
<body>
  <div class="pv-bar">
    <strong>${component.id} ${component.title}</strong>
    <button onclick="document.body.dataset.bg='dark'">Dark</button>
    <button onclick="document.body.dataset.bg='light'">Light</button>
    <button onclick="document.body.dataset.bg='red'">Red</button>
  </div>
${results
  .map(
    ({ v, feature, dir, markup }) => `  <section class="pv-variant" id="${v.id}">
    <h2>${v.id} · ${v.name} → <code>packages/liferay/${feature}/</code></h2>
    <div class="vf-root">
${markup.trim().replace(/(["'(])images\//g, `$1${rel(resolve(dir, 'images'))}/`)}
    </div>
  </section>`
  )
  .join('\n')}
${existsSync(THEME_JS) ? `  <script src="${rel(THEME_JS)}"></script>` : ''}
</body>
</html>
`,
  'utf8'
);

// Remember which feature folder each variant was exported to.
component.liferay ??= {};
component.liferay.variants ??= {};
for (const { v, feature } of results) component.liferay.variants[v.id] = { ...component.liferay.variants[v.id], feature };
writeFileSync(REGISTRY_FILE, JSON.stringify(registry, null, 2) + '\n', 'utf8');

console.log(`${component.id} ${component.name}${component.interactive ? '  (interactive: theme.js)' : ''}`);
for (const { v, feature } of results) {
  const changed = Object.entries(opts.set).map(([k, val]) => `${k}=${JSON.stringify(val)}`).join(' ');
  console.log(`  ${v.id}  ${v.name.padEnd(18)} -> packages/liferay/${feature}/source.html${changed ? `  [${changed}]` : ''}`);
}
console.log(`preview : ${repoPath(previewFile)}`);
console.log(`url     : ${pathToFileURL(previewFile).href}`);
