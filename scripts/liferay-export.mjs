#!/usr/bin/env node
// Renders component variants from Storybook into Liferay-ready source folders + a preview page.
//
//   node scripts/liferay-export.mjs <component id|name> [--variants <list>|all] [--set arg=value ...] [--name <feature>]
//
//   --variants  comma list of variant ids (C12-V1 or V1), export names or story names; default: all
//   --set       override an arg for every selected variant (repeatable), e.g. --set recommended=true
//   --name      feature folder name (only with a single variant); default <component>[-<variant>]
//
// For each variant writes packages/liferay/<feature>/{source.html, styles.css, images/} — the input of
// tools/liferay-agent (extract-fields / generate-template / create-content) — and one preview page
// packages/liferay/.preview/<component>.html showing every selected variant.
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
const TOKENS = resolve(COMPONENTS_ROOT, 'src', 'tokens', 'tokens.css');
const BASE = resolve(COMPONENTS_ROOT, 'src', 'styles', 'base.css');
const FONTS = resolve(COMPONENTS_ROOT, 'src', 'tokens', 'fonts.css');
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

/** CSS files a story imports (in order), resolved to absolute paths. */
function storyCss(storyFile) {
  const src = readFileSync(resolve(REPO_ROOT, storyFile), 'utf8');
  return [...src.matchAll(/^import\s+['"](.+?\.css)['"]/gm)].map((m) => resolve(REPO_ROOT, dirname(storyFile), m[1]));
}

/** tokens + base + component CSS, fonts dropped (the site provides them), url() assets inlined. */
function buildCss(files) {
  return files
    .map((file) => {
      const css = readFileSync(file, 'utf8')
        .replace(/^@import\s+["']\.\/fonts\.css["'];?\s*$/m, '')
        .replace(/url\(\s*["']?(\.{1,2}\/[^"')]+)["']?\s*\)/g, (_, rel) => `url("${dataUri(resolve(dirname(file), rel))}")`);
      return `/* ${repoPath(file)} */\n${css.trim()}\n`;
    })
    .join('\n');
}

/** Component JS files whose init*() the story imports (e.g. top-navigation also needs mega-menu + segmented-tabs). */
function storyInitFiles(component) {
  const src = readFileSync(resolve(REPO_ROOT, component.storyFile), 'utf8');
  const files = [...src.matchAll(/^import\s*\{[^}]*\binit\w+[^}]*\}\s*from\s*['"](.+?\.js)['"]/gm)].map((m) =>
    resolve(REPO_ROOT, dirname(component.storyFile), m[1])
  );
  const own = resolve(COMPONENTS_ROOT, 'src', 'components', component.name, `${component.name}.js`);
  return files.length ? [...new Set(files)] : existsSync(own) ? [own] : [];
}

/**
 * Inline init script for interactive components: every component JS the story initializes (dependency-free),
 * each in its own scope, initialized only on the .vf-root right before the script. Kept in the template via data-lfr-keep.
 */
function initScript(component) {
  const parts = storyInitFiles(component).map((file) => {
    const src = readFileSync(file, 'utf8');
    if (/^\s*import\s/m.test(src)) throw new Error(`${repoPath(file)} has imports; inline init scripts need dependency-free component JS.`);
    const fn = src.match(/export\s+function\s+(init\w+)/)?.[1];
    if (!fn) throw new Error(`${repoPath(file)} exports no init<Name>() function.`);
    const body = src
      .replace(/^export\s+/gm, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .trim();
    return `/* ${repoPath(file)} */\n(function () {\n${body}\n${fn}(root);\n})();`;
  });
  if (!parts.length) return '';
  const code = `(function () {
var script = document.currentScript;
var root = (script && script.previousElementSibling) || document;
${parts.join('\n')}
})();`;
  // Liferay collapses newlines in rendered web content, so the script must still parse as one line.
  try {
    new Function(code.replace(/\s*\n\s*/g, ' '));
  } catch (e) {
    throw new Error(`Inline script for ${component.name} breaks when newlines are collapsed (as Liferay renders it): ${e.message}`);
  }
  return `<script data-lfr-keep>\n${code}\n</script>`;
}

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
  const css = buildCss([TOKENS, BASE, ...storyCss(component.storyFile)]);
  const script = component.interactive ? initScript(component) : '';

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

    writeFileSync(resolve(dir, 'styles.css'), css, 'utf8');
    writeFileSync(
      resolve(dir, 'source.html'),
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${component.title} — ${v.name}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
<div class="vf-root">
${markup.trim()}
</div>${script ? `\n${script}` : ''}
</body>
</html>
`,
      'utf8'
    );
    results.push({ v, feature, dir, markup, script });
  }
} catch (e) {
  error = e;
} finally {
  await closeStories();
}
if (error) fail(error.message);

// Preview: every selected variant on one page, using each feature's own styles and images.
mkdirSync(PREVIEW_DIR, { recursive: true });
const previewFile = resolve(PREVIEW_DIR, `${component.name}.html`);
const rel = (p) => relative(PREVIEW_DIR, p).replace(/\\/g, '/');
writeFileSync(
  previewFile,
  `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Preview — ${component.id} ${component.title}</title>
  <link rel="stylesheet" href="${rel(FONTS)}" />
  <link rel="stylesheet" href="${rel(resolve(results[0].dir, 'styles.css'))}" />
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
    ({ v, feature, dir, markup, script }) => `  <section class="pv-variant" id="${v.id}">
    <h2>${v.id} · ${v.name} → <code>packages/liferay/${feature}/</code></h2>
    <div class="vf-root">
${markup.trim().replace(/(["'(])images\//g, `$1${rel(resolve(dir, 'images'))}/`)}
    </div>${script ? `\n${script}` : ''}
  </section>`
  )
  .join('\n')}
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

console.log(`${component.id} ${component.name}${component.interactive ? '  (interactive: init script inlined)' : ''}`);
for (const { v, feature } of results) {
  const changed = Object.entries(opts.set).map(([k, val]) => `${k}=${JSON.stringify(val)}`).join(' ');
  console.log(`  ${v.id}  ${v.name.padEnd(18)} -> packages/liferay/${feature}/source.html${changed ? `  [${changed}]` : ''}`);
}
console.log(`preview : ${repoPath(previewFile)}`);
console.log(`url     : ${pathToFileURL(previewFile).href}`);
