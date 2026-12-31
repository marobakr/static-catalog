#!/usr/bin/env node
// Compiles the Liferay global theme JS:
//   accordion + carousel + segmented-tabs + mega-menu + top-navigation
// Output is a single classic script for upload as the Liferay theme JS:
//   packages/liferay/theme/theme.js
import { build } from 'vite';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INPUT = resolve(REPO_ROOT, 'packages', 'components', 'src', 'theme', 'liferay-theme.js');
const OUTPUT_DIR = resolve(REPO_ROOT, 'packages', 'liferay', 'theme');
const OUTPUT = resolve(OUTPUT_DIR, 'theme.js');

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!existsSync(INPUT)) fail(`Theme JS source missing: ${INPUT}`);

await build({
  configFile: false,
  logLevel: 'warn',
  build: {
    lib: {
      entry: INPUT,
      name: 'VFThemeBundle',
      formats: ['iife'],
      fileName: () => 'theme.js',
    },
    outDir: OUTPUT_DIR,
    emptyOutDir: false,
    minify: false,
    sourcemap: false,
  },
});

if (!existsSync(OUTPUT)) fail(`Theme JS was not written: ${OUTPUT}`);

const js = readFileSync(OUTPUT, 'utf8');
const required = ['initAccordion', 'initCarousel', 'initSegmentedTabs', 'initMegaMenu', 'initTopNavigation', 'initAll'];
const missing = required.filter((name) => !js.includes(name));
if (missing.length) fail(`Compiled theme JS is missing: ${missing.join(', ')}`);
if (/^\s*import\s/m.test(js) || /^\s*export\s/m.test(js)) fail('Compiled theme JS still contains ES module syntax.');

console.log(`theme js  : ${OUTPUT}`);
console.log(`bytes     : ${Buffer.byteLength(js)}`);
console.log('contents  : accordion, carousel, segmented-tabs, mega-menu, top-navigation');
