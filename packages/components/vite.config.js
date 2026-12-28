import { defineConfig } from 'vite';
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const src = resolve(import.meta.dirname, 'src');
const componentsDir = resolve(src, 'components');

// Auto-discover components: every folder in src/components may contain <name>.css and/or <name>.js.
const entries = {
  index: resolve(src, 'index.js'),
  styles: resolve(src, 'styles.css'),
  tokens: resolve(src, 'tokens/tokens.css'),
};
for (const name of readdirSync(componentsDir)) {
  for (const ext of ['js', 'css']) {
    const file = resolve(componentsDir, name, `${name}.${ext}`);
    // Separate keys so name.js and name.css don't collide; output names are fixed below.
    if (existsSync(file)) entries[`components/${name}.${ext}`] = file;
  }
}

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: true,
    minify: false,
    cssMinify: true,
    lib: {
      entry: entries,
      formats: ['es'],
    },
    rollupOptions: {
      output: {
        entryFileNames: (chunk) => chunk.name.replace(/\.js$/, '') + '.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (asset) => {
          const name = asset.names?.[0] ?? asset.name ?? '';
          return name.endsWith('.css') ? '[name][extname]' : 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
