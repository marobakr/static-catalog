const INITIALIZED = 'vfAccordionInit';

/**
 * Enhances every `.vf-accordion__item` inside `root` (or `root` itself):
 * clicking the trigger toggles `aria-expanded` and the panel's `hidden` attribute.
 * Safe to call multiple times; already-initialized items are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
export function initAccordion(root = document) {
  const cleanups = [];
  const items =
    root instanceof Element && root.matches('.vf-accordion__item')
      ? [root]
      : root.querySelectorAll('.vf-accordion__item');

  items.forEach((item) => {
    if (item.dataset[INITIALIZED]) return;
    item.dataset[INITIALIZED] = 'true';

    const trigger = item.querySelector('.vf-accordion__trigger');
    if (!trigger) return;

    const onClick = () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      // Look up inside the item so it also works before the node is attached to the document.
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId && item.querySelector(`#${CSS.escape(panelId)}`);
      if (panel) panel.hidden = expanded;
    };

    trigger.addEventListener('click', onClick);
    cleanups.push(() => {
      trigger.removeEventListener('click', onClick);
      delete item.dataset[INITIALIZED];
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
