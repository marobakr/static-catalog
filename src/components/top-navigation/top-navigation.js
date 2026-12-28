const INITIALIZED = 'vfTopNavigationInit';

/**
 * Enhances every `.vf-top-navigation` inside `root` (or `root` itself).
 * Each `.vf-top-navigation__link[aria-controls]` toggles its `.vf-mega-menu`; Escape or a click outside closes it.
 * Safe to call multiple times; already-initialized navigations are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
export function initTopNavigation(root = document) {
  const cleanups = [];
  const navigations =
    root instanceof Element && root.matches('.vf-top-navigation')
      ? [root]
      : root.querySelectorAll('.vf-top-navigation');

  navigations.forEach((navigation) => {
    if (navigation.dataset[INITIALIZED]) return;
    navigation.dataset[INITIALIZED] = 'true';

    const triggers = [...navigation.querySelectorAll('.vf-top-navigation__link[aria-controls]')];
    const menus = [...navigation.querySelectorAll(':scope > .vf-mega-menu')];
    const doc = navigation.ownerDocument;

    const open = (trigger) => {
      const target = trigger?.getAttribute('aria-controls');
      triggers.forEach((item) => item.setAttribute('aria-expanded', String(item === trigger)));
      menus.forEach((menu) => (menu.hidden = menu.id !== target));
    };
    const current = () => triggers.find((item) => item.getAttribute('aria-expanded') === 'true');

    const onClick = (event) => {
      const trigger = event.target.closest('.vf-top-navigation__link[aria-controls]');
      if (trigger) open(trigger === current() ? null : trigger);
    };
    const onKeydown = (event) => {
      const trigger = current();
      if (event.key !== 'Escape' || !trigger) return;
      open(null);
      trigger.focus();
    };
    const onOutside = (event) => {
      if (!navigation.isConnected) return doc.removeEventListener('click', onOutside);
      if (!navigation.contains(event.target)) open(null);
    };

    open(current() ?? null);
    navigation.addEventListener('click', onClick);
    navigation.addEventListener('keydown', onKeydown);
    doc.addEventListener('click', onOutside);
    cleanups.push(() => {
      navigation.removeEventListener('click', onClick);
      navigation.removeEventListener('keydown', onKeydown);
      doc.removeEventListener('click', onOutside);
      delete navigation.dataset[INITIALIZED];
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
