const INITIALIZED = 'vfMegaMenuInit';

/**
 * Enhances every `.vf-mega-menu` inside `root` (or `root` itself).
 * Selecting a `.vf-mega-menu__primary` item with `aria-controls` shows the matching `.vf-mega-menu__secondary` panel.
 * Safe to call multiple times; already-initialized menus are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
export function initMegaMenu(root = document) {
  const cleanups = [];
  const menus =
    root instanceof Element && root.matches('.vf-mega-menu')
      ? [root]
      : root.querySelectorAll('.vf-mega-menu');

  menus.forEach((menu) => {
    if (menu.dataset[INITIALIZED]) return;
    menu.dataset[INITIALIZED] = 'true';

    const tabs = [...menu.querySelectorAll('.vf-mega-menu__primary [aria-controls]')];
    const panels = [...menu.querySelectorAll('.vf-mega-menu__secondary')];

    const select = (tab) => {
      const target = tab.getAttribute('aria-controls');
      tabs.forEach((item) => item.setAttribute('aria-expanded', String(item === tab)));
      panels.forEach((panel) => (panel.hidden = panel.id !== target));
    };

    const onSelect = (event) => {
      const tab = event.target.closest('.vf-mega-menu__primary [aria-controls]');
      if (tab && tab.getAttribute('aria-expanded') !== 'true') select(tab);
    };

    menu.addEventListener('click', onSelect);
    menu.addEventListener('mouseover', onSelect);
    cleanups.push(() => {
      menu.removeEventListener('click', onSelect);
      menu.removeEventListener('mouseover', onSelect);
      delete menu.dataset[INITIALIZED];
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
