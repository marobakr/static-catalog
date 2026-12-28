// Loads Storybook stories in Node (Vite SSR + happy-dom) so scripts can list and render variants.
import { GlobalRegistrator } from '@happy-dom/global-registrator';
import { readdirSync, existsSync } from 'node:fs';
import { resolve, relative } from 'node:path';

export const REPO_ROOT = resolve(import.meta.dirname, '..', '..');
export const COMPONENTS_ROOT = resolve(REPO_ROOT, 'packages', 'components');
export const COMPONENTS_DIR = resolve(COMPONENTS_ROOT, 'src', 'components');
export const REGISTRY_FILE = resolve(REPO_ROOT, 'component-registry.json');

/** Storybook's id sanitizer. */
export const sanitize = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Storybook's storyNameFromExport: "ImageEnd" -> "Image End". */
export const startCase = (s) =>
  String(s)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^./, (c) => c.toUpperCase());

export const repoPath = (abs) => relative(REPO_ROOT, abs).replace(/\\/g, '/');

let server;

export async function openStories() {
  if (!GlobalRegistrator.isRegistered) GlobalRegistrator.register();
  const { createServer } = await import('vite');
  server = await createServer({
    root: COMPONENTS_ROOT,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, ws: false },
    build: { assetsInlineLimit: 0 },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
}

export async function closeStories() {
  await server?.close();
  await GlobalRegistrator.unregister().catch(() => {});
}

/** Every component folder that has a <name>.stories.js, sorted by name. */
export function componentNames() {
  return readdirSync(COMPONENTS_DIR)
    .filter((name) => existsSync(resolve(COMPONENTS_DIR, name, `${name}.stories.js`)))
    .sort();
}

/** { meta, stories: [{ exportName, name, storyId, story }] } for one component. */
export async function loadComponent(name) {
  const mod = await server.ssrLoadModule(`/src/components/${name}/${name}.stories.js`);
  const meta = mod.default;
  const exclude = meta.excludeStories ?? [];
  const stories = Object.entries(mod)
    .filter(([key, value]) => key !== 'default' && value && typeof value === 'object' && !exclude.includes(key))
    .map(([exportName, story]) => {
      const storyName = story.name ?? startCase(exportName);
      return { exportName, name: storyName, storyId: `${sanitize(meta.title)}--${sanitize(startCase(exportName))}`, story };
    });
  return { meta, stories };
}

/** Renders a story to an HTML string (same as Storybook's preview, minus the .vf-root wrapper). */
export function renderStory(meta, story, overrides = {}) {
  const args = { ...meta.args, ...story.args, ...overrides };
  const render = story.render ?? meta.render;
  const out = render(args, { args, argTypes: meta.argTypes ?? {}, parameters: { ...meta.parameters, ...story.parameters } });
  return { args, html: typeof out === 'string' ? out : out.outerHTML };
}
