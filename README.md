# Vodafone Static Framework

Static Vodafone web pages and shared frontend assets built with Gulp, Sass, Babel, and BrowserSync.

The source lives in `app/`. The Gulp pipeline expands shared HTML partials, compiles Sass and JavaScript, copies assets, and creates a production-ready site in `dist/`.

## Requirements

- Node.js `20.19` or later
- npm

Check your Node.js version with:

```bash
node --version
```

## Getting Started

Install the dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

The site is served at [http://localhost:9000](http://localhost:9000). The development server watches HTML, partials, Sass, JavaScript, images, and fonts, and reloads the browser when relevant files change.

To use another port:

```bash
npm start -- --port 9001
```

## Commands

| Command | Description |
| --- | --- |
| `npm start` | Clean temporary output, prepare development assets, and serve the site with BrowserSync. |
| `npm run build` | Create a production build in `dist/`, including minified HTML, CSS, and JavaScript. |
| `npm run serve:dist` | Build the production site and serve `dist/` with BrowserSync. |
| `npm run lint` | Lint application JavaScript and apply ESLint fixes where configured. |
| `npm test` | Start the browser-based Mocha test server. |
| `npm run tasks` | List the available Gulp tasks. |
| `npm run svg:output` | Generate the single-color SVG sprite at `app/svgs/svg_output/all.svg`. |
| `npm run generate:svg-multicolor-sprite` | Generate the multicolor SVG sprite at `app/svgs/svg_multi_output/all-multi.svg`. |

The test server is available at [http://localhost:9000](http://localhost:9000) by default. Use a different port when another server is already running:

```bash
npm test -- --port 9001
```

## Project Structure

```text
app/
  *.html             Page entry points
  partials/          Shared HTML fragments such as the header and footer
  scripts/           Application and vendor JavaScript
  styles/            Sass entry points and shared Sass modules
  images/            Page and shared image assets
  fonts/             Font files
  svgs/              SVG sources and generated sprites
.tmp/                Development build output (generated)
dist/                Production build output (generated)
test/                Browser-based Mocha test runner and specifications
gulpfile.mjs         Build, serve, watch, lint, and asset tasks
```

## HTML Partials

Pages in `app/` can include shared fragments using the `@@` prefix. The include base path is `app`.

```html
@@include('partials/header.html')
```

HTML partials are expanded into `.tmp/` during development and into the production bundle during `npm run build`.

## Build Behavior

- Development assets are written to `.tmp/` and include source maps.
- Production assets are written to `dist/` and are minified.
- Sass is compiled, autoprefixed, and then written as CSS.
- JavaScript is transpiled with Babel and minified for production.
- HTML is processed with `gulp-file-include`, bundled through `gulp-useref`, and minified for production.
- Images, SVGs, fonts, and non-HTML files under `app/` are copied to the corresponding production locations.

Generated folders can be removed and recreated safely by the Gulp tasks.

## CSS and JavaScript

- Add or update Sass through `app/styles/style.scss` and the modules under `app/styles/scss/`.
- Add application JavaScript under `app/scripts/`.
- Vendor JavaScript under `app/scripts/vendors/` is excluded from linting.
- ESLint uses the rules in `eslint.config.mjs`.
- Babel uses the configuration in `babel.config.json`.

## Tests

The project currently uses a browser-based Mocha runner at `test/index.html`. Add test cases to `test/spec/` and load source files in the runner when needed. Run `npm test`, then open the test server in a browser.

## Internal SCSS Sync

The `pull` and `push` scripts synchronize `app/styles/scss/` with the internal Vodafone UI SCSS repository through Git subtree commands. They require access to the internal Git server and should only be used when that synchronization is intended.
