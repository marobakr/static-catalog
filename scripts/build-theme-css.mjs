#!/usr/bin/env node
// Compiles the Liferay global theme CSS:
//   Tailwind utilities + @vodafone/red-styles + custom.css + catalog vf-* styles
// Output is a single file for upload as the Liferay theme global:
//   packages/liferay/theme/theme.css
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INPUT = resolve(REPO_ROOT, 'packages', 'components', 'src', 'theme', 'liferay-theme.css');
const OUTPUT = resolve(REPO_ROOT, 'packages', 'liferay', 'theme', 'theme.css');
const CLI = resolve(REPO_ROOT, 'node_modules', '@tailwindcss', 'cli', 'dist', 'index.mjs');
const CATALOG_ENTRY = resolve(REPO_ROOT, 'packages', 'components', 'src', 'styles.css');
const RED_STYLES_ROOT = resolve(REPO_ROOT, 'node_modules', '@vodafone', 'red-styles');

const MIME = {
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
};

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!existsSync(INPUT)) fail(`Theme source missing: ${INPUT}`);
if (!existsSync(CLI)) fail('Tailwind CLI missing. Run: npm install');
if (!existsSync(CATALOG_ENTRY)) fail(`Catalog CSS missing: ${CATALOG_ENTRY}`);

mkdirSync(dirname(OUTPUT), { recursive: true });

const compiled = spawnSync(process.execPath, [CLI, '-i', INPUT, '-o', OUTPUT], {
  cwd: REPO_ROOT,
  stdio: 'inherit',
});
if (compiled.status !== 0) fail('Tailwind CSS compile failed.');

function dataUri(file) {
  const mime = MIME[extname(file).toLowerCase()] ?? 'application/octet-stream';
  return `data:${mime};base64,${readFileSync(file).toString('base64')}`;
}

function resolveFontFile(url, cssFile) {
  const candidates = [
    resolve(dirname(cssFile), url),
    resolve(RED_STYLES_ROOT, url.replace(/^\.\.\//, '')),
    resolve(RED_STYLES_ROOT, 'base', url),
  ];
  return candidates.find((file) => existsSync(file) && /\.woff2?$/i.test(file));
}

/** Inline red-styles font files left after the Tailwind compile. */
function inlineThemeFonts(css, cssFile) {
  const missing = [];
  const next = css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (match, _quote, rawUrl) => {
    const url = rawUrl.trim();
    if (!url || /^(data:|https?:|\/\/|#)/i.test(url)) return match;
    const file = resolveFontFile(url, cssFile);
    if (!file) {
      missing.push(url);
      return match;
    }
    return `url("${dataUri(file)}")`;
  });
  if (missing.length) {
    fail(`Theme CSS still references local files:\n${[...new Set(missing)].map((url) => `  ${url}`).join('\n')}`);
  }
  return next;
}

function isLocalAssetUrl(url) {
  return Boolean(url) && !/^(data:|https?:|\/\/|#)/i.test(url) && /\.[a-z0-9]+$/i.test(url.split('?')[0]);
}

function inlineCssUrls(css, cssFile) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (match, _quote, rawUrl) => {
    const url = rawUrl.trim();
    if (!isLocalAssetUrl(url)) return match;
    const file = resolve(dirname(cssFile), url);
    if (!existsSync(file)) fail(`Catalog CSS asset missing: ${url} (from ${cssFile})`);
    return `url("${dataUri(file)}")`;
  });
}

/** Flatten catalog @imports and inline fonts/icons against each source file. */
function catalogCss(entry, seen = new Set()) {
  const file = resolve(entry);
  if (seen.has(file)) return '';
  seen.add(file);
  const src = readFileSync(file, 'utf8');
  const imports = [...src.matchAll(/@import\s+["'](.+?)["']\s*;/g)];
  const imported = imports.map((m) => catalogCss(resolve(dirname(file), m[1]), seen)).join('\n');
  const body = src.replace(/@import\s+["'].+?["']\s*;\s*/g, '').trim();
  return `${imported}${imported && body ? '\n' : ''}${body ? `/* ${file.replace(/\\/g, '/').split('/packages/')[1] ?? file} */\n${inlineCssUrls(body, file)}\n` : ''}`;
}

const themeCss = inlineThemeFonts(readFileSync(OUTPUT, 'utf8'), OUTPUT).trim();
const catalog = catalogCss(CATALOG_ENTRY).trim();
const css = `${themeCss}\n\n/* catalog vf-* styles */\n${catalog}\n`;
writeFileSync(OUTPUT, css, 'utf8');

const hasTailwind = css.includes('--tw-') && /\.flex\b/.test(css) && /\.p-4\b/.test(css);
const hasRedStyles = css.includes('.btn') && css.includes('.badge') && css.includes('--color-vf-red-500');
const hasCatalog = css.includes('.vf-root') && css.includes('.vf-accordion') && css.includes('.vf-footer') && css.includes('.vf-top-navigation');
const hasFonts =
  css.includes('data:font/woff;base64,') &&
  css.includes('Vodafone VF EN') &&
  !/vodafone-regular-(en|ar)\.woff/.test(css) &&
  !/vf-regular\.woff/.test(css) &&
  !/font-family:\s*"Vodafone VF"/.test(css);
const hasIcons = css.includes('data:image/svg+xml;base64,') && !/chevron-down\.svg/.test(css);
const leftoverUrls = [...css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)].map((m) => m[2].trim()).filter(isLocalAssetUrl);
if (!hasTailwind) fail('Compiled theme CSS is missing Tailwind utilities.');
if (!hasRedStyles) fail('Compiled theme CSS is missing @vodafone/red-styles.');
if (!hasCatalog) fail('Compiled theme CSS is missing catalog vf-* component styles.');
if (!hasFonts) fail('Compiled theme CSS still references external font files.');
if (!hasIcons) fail('Compiled theme CSS is missing inlined catalog icon assets.');
if (leftoverUrls.length) fail(`Compiled theme CSS still has local urls:\n${[...new Set(leftoverUrls)].map((url) => `  ${url}`).join('\n')}`);

console.log(`theme css : ${OUTPUT}`);
console.log(`bytes     : ${Buffer.byteLength(css)}`);
console.log('contents  : Tailwind utilities + @vodafone/red-styles + custom.css + catalog vf-* styles');
