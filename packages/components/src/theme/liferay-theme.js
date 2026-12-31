/**
 * Liferay global theme JS source.
 * Compile with: npm run theme:js
 * Output: packages/liferay/theme/theme.js  (upload this file as the Liferay theme JS)
 *
 * Initializes every interactive catalog component on the page:
 * accordion, carousel, segmented-tabs, mega-menu, top-navigation.
 */
import { initAll } from '../index.js';

function boot(root = document) {
  initAll(root);
}

function start() {
  boot(document);

  // Liferay can render or replace portlets after the first load.
  if (window.Liferay?.on) {
    window.Liferay.on('allPortletsReady', () => boot(document));
    window.Liferay.on('endNavigate', () => boot(document));
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}

window.VFTheme = { initAll, boot };
