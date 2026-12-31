const INITIALIZED = 'vfSegmentedTabsInit';

/**
 * Enhances every `.vf-segmented-tabs` or `[data-vf-segmented-tabs]` inside `root` (or `root` itself):
 * click / Arrow / Home / End select a tab (roving tabindex) and dispatch a
 * bubbling `vf-tabs-change` event with `detail: { index, tab }`.
 * Safe to call multiple times; already-initialized controls are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
export function initSegmentedTabs(root = document) {
  const cleanups = [];
  const controls =
    root instanceof Element && root.matches('.vf-segmented-tabs, [data-vf-segmented-tabs]')
      ? [root]
      : root.querySelectorAll('.vf-segmented-tabs, [data-vf-segmented-tabs]');

  controls.forEach((control) => {
    if (control.dataset[INITIALIZED]) return;
    control.dataset[INITIALIZED] = 'true';

    const tabs = () => [...control.querySelectorAll('.vf-segmented-tabs__tab, [data-vf-segmented-tab]')];

    const select = (tab, focus = false) => {
      const all = tabs();
      all.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      if (focus) tab.focus();
      control.dispatchEvent(
        new CustomEvent('vf-tabs-change', { bubbles: true, detail: { index: all.indexOf(tab), tab } })
      );
    };

    const onClick = (event) => {
      const tab = event.target.closest('.vf-segmented-tabs__tab, [data-vf-segmented-tab]');
      if (tab && tab.getAttribute('aria-selected') !== 'true') select(tab);
    };

    const onKeydown = (event) => {
      const tab = event.target.closest('.vf-segmented-tabs__tab, [data-vf-segmented-tab]');
      if (!tab) return;
      const all = tabs();
      const i = all.indexOf(tab);
      const next = {
        ArrowRight: all[(i + 1) % all.length],
        ArrowLeft: all[(i - 1 + all.length) % all.length],
        Home: all[0],
        End: all[all.length - 1],
      }[event.key];
      if (!next) return;
      event.preventDefault();
      select(next, true);
    };

    // Roving tabindex: only the selected tab is in the tab order.
    tabs().forEach((t) => (t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1));

    control.addEventListener('click', onClick);
    control.addEventListener('keydown', onKeydown);
    cleanups.push(() => {
      control.removeEventListener('click', onClick);
      control.removeEventListener('keydown', onKeydown);
      delete control.dataset[INITIALIZED];
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
