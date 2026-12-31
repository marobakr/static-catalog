# @vf/static-catalog-components

Static, framework-agnostic component library (HTML + CSS + vanilla JS) for the VF product catalog,
documented in Storybook and distributed as an npm package.

## Development

This package lives in the monorepo at `packages/components/`. Run commands from the repo root:

```bash
npm install
npm run dev                                                    # http://localhost:6006
npm run build -w @vf/static-catalog-components                 # builds the library into dist/
npm run build-storybook                                        # static Storybook into storybook-static/
```

## Project structure

```
src/
  tokens/tokens.css              design tokens (CSS custom properties) — from Figma
  styles/base.css                scoped base styles (.vf-root)
  styles.css                     full bundle (imports everything)
  theme/liferay-theme.css        Liferay theme source: Tailwind + @vodafone/red-styles + custom.css (+ catalog vf-* via theme:css)
  theme/storybook.css            Storybook CSS: same theme system, plus catalog vf-* during migration
  theme/custom.css               extra CSS when utilities cannot match the design
  theme/liferay-theme.js         Liferay theme JS source: initAll() on page load

  index.js                       JS entry: initAll() + every component's init function
  components/<name>/
    <name>.css                   leftover CSS for masks, crops, overlays, and JS hooks
    <name>.js                    optional behavior: export function init<Name>(root)
    <name>.stories.js            Storybook markup (Tailwind utilities + hook classes/data attributes)
```

The build auto-discovers `src/components/*`, emitting `dist/components/<name>.css` and
`dist/components/<name>.js` (when present).

## Adding a component

1. Create `src/components/<name>/` with `<name>.stories.js`. Add `<name>.css` only for leftovers utilities cannot cover.
2. If it needs behavior, add `<name>.js` exporting `init<Name>(root = document)`, then
   export it from `src/index.js` and call it inside `initAll()`.
3. Add `@import "./components/<name>/<name>.css";` to `src/styles.css` when leftover CSS exists.
4. Style markup with Tailwind utilities and catalog tokens (`var(--vf-…)`). Keep a JS hook class or data attribute.

## Consuming the library

### For Developers Using This Library

#### Step 1: Install from Registry

```bash
npm install @vf/static-catalog-components
```

**Note:** You need the registry configured in your project's `.npmrc`:

```
@vf:registry=https://your-registry-url.com
//your-registry-url.com/:_authToken=YOUR_TOKEN
```

Ask your team for the registry URL and auth token.

#### Step 2: View Available Components

Browse the component documentation at:
- **Local Storybook:** Ask your team for the Storybook URL
- **Or see available components:**
  - `button` - Interactive buttons with variants
  - `accordion` - Expandable/collapsible content sections
  - *(more components added over time)*

#### Step 3: Import Styles and Initialize

Add to your HTML `<head>`:

```html
<link rel="stylesheet" href="node_modules/@vf/static-catalog-components/styles.css">
```

Initialize components in your JavaScript (after DOM loads):

```js
import { initAll } from '@vf/static-catalog-components';

// Call after DOM is ready
document.addEventListener('DOMContentLoaded', initAll);
```

Or for specific components only:

```js
import { initAccordion } from '@vf/static-catalog-components/components/accordion';

document.addEventListener('DOMContentLoaded', () => {
  initAccordion();
});
```

#### Step 4: Use Components in Your HTML

Each component uses semantic HTML with CSS classes (BEM naming with `vf-` prefix):

```html
<!-- Button component -->
<button class="vf-button">Default Button</button>
<button class="vf-button vf-button--primary">Primary Button</button>
<button class="vf-button" disabled>Disabled Button</button>

<!-- Accordion component (call initAccordion() for the toggle) -->
<div class="vf-accordion">
  <div class="vf-accordion__item">
    <h3 class="vf-accordion__heading">
      <button type="button" class="vf-accordion__trigger" id="t1" aria-expanded="false" aria-controls="p1">
        <span class="vf-accordion__label-group"><span class="vf-accordion__text"><span class="vf-accordion__title">Expand to see content</span></span></span>
        <span class="vf-accordion__chevron" aria-hidden="true"></span>
      </button>
    </h3>
    <div class="vf-accordion__panel" id="p1" role="region" aria-labelledby="t1" hidden>Hidden content goes here</div>
  </div>
</div>

```

---

### Full Example: Complete HTML Page

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VF Components Demo</title>
  
  <!-- Import component library styles -->
  <link rel="stylesheet" href="node_modules/@vf/static-catalog-components/styles.css">
</head>
<body>
  <div class="vf-root">
    <header>
      <h1>My Product Page</h1>
    </header>

    <main>
      <!-- Button Examples -->
      <section>
        <h2>Actions</h2>
        <button class="vf-button">Save</button>
        <button class="vf-button vf-button--primary">Submit</button>
      </section>

      <!-- Accordion Example -->
      <section>
        <h2>FAQ</h2>
        <div class="vf-accordion">
          <div class="vf-accordion__item">
            <button class="vf-accordion__trigger" aria-expanded="false">
              What is this product?
            </button>
            <div class="vf-accordion__content">
              <p>This is an amazing product that solves your problems.</p>
            </div>
          </div>
          
          <div class="vf-accordion__item">
            <button class="vf-accordion__trigger" aria-expanded="false">
              How much does it cost?
            </button>
            <div class="vf-accordion__content">
              <p>Pricing starts at $99/month.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- Initialize components (must be after HTML) -->
  <script type="module">
    import { initAll } from 'node_modules/@vf/static-catalog-components/dist/index.js';
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAll);
    } else {
      initAll();
    }
  </script>
</body>
</html>
```

---

### Component API Reference

Each component exports an initialization function:

```js
import { 
  initAccordion
} from '@vf/static-catalog-components/components/accordion';

// Initialize in a specific root element (defaults to document)
const cleanup = initAccordion(document);  

// All init functions return a cleanup function
// Call it to remove event listeners and reset state
cleanup();
```

---

### Customizing with Design Tokens

Override design tokens in your CSS to customize colors, spacing, etc:

```css
:root {
  --vf-primary-color: #0066cc;
  --vf-secondary-color: #6c757d;
  --vf-spacing-unit: 8px;
  --vf-border-radius: 4px;
}
```

**Available tokens:** See `node_modules/@vf/static-catalog-components/dist/tokens.css`

---

### Troubleshooting

**Q: Styles aren't loading**
- Ensure the CSS link is in `<head>` before component HTML
- Check the file path: `node_modules/@vf/static-catalog-components/styles.css`
- Open DevTools to verify CSS is loaded (look for `vf-` class styles)

**Q: Interactive components (accordion, etc.) aren't working**
- Make sure you imported and called the init function: `initAll()` or `initAccordion()`
- Call it **after** the DOM is ready (check DevTools console for errors)
- Verify the HTML structure matches the examples (class names must be exact)

**Q: Components don't have the right styling**
- Verify CSS is imported before component HTML
- Check that you're using the correct class names with `vf-` prefix
- Check if design token overrides are conflicting

**Q: Event listeners not working**
- Did you call `initAll()` or the specific component init function?
- Check DevTools console for JavaScript errors
- Verify HTML structure has the correct attributes (e.g., `aria-expanded` on accordion triggers)

---

## Development (For Component Library Maintainers)

## Publishing & Versioning (For Maintainers)

Before publishing a new version:

```bash
# 1. Make sure everything builds correctly
npm run build

# 2. Test in Storybook
npm run dev

# 3. Bump the version (patch, minor, or major)
npm version patch      # 0.1.0 → 0.1.1 (bug fixes)
npm version minor      # 0.1.0 → 0.2.0 (new components)
npm version major      # 0.1.0 → 1.0.0 (breaking changes)

# 4. Push to git
git push origin main --tags

# 5. Publish to npm registry
npm publish
```

**Setup your registry** (one-time, before first publish):

Copy `.npmrc.example` (repo root) to `.npmrc` (git-ignored), set your registry URL and auth:

```
@vf:registry=https://your-registry-url.com
//your-registry-url.com/:_authToken=YOUR_SECRET_TOKEN
```

**Note:** Consumers need the same registry mapping in their projects' `.npmrc` files.
