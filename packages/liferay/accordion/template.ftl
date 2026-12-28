<style>
/* packages/components/src/tokens/tokens.css */
/*
 * Design tokens. Placeholder values — replace with the values from Figma.
 * Every component must consume these variables instead of hard-coded values,
 * so consumers can theme the library by overriding them.
 */
:root {
  /* Colors */
  --vf-color-primary: #e60000;
  --vf-color-primary-hover: #bd0000;
  --vf-color-on-primary: #ffffff;
  --vf-color-secondary: #25282b;
  --vf-color-on-secondary: #ffffff;
  --vf-color-text: #25282b;
  --vf-color-text-muted: #6b6f73;
  --vf-color-surface: #ffffff;
  --vf-color-surface-alt: #f4f4f4;
  --vf-color-border: #d9d9d9;
  --vf-color-success: #008a00;
  --vf-color-focus: #0096ad;

  --vf-color-text-on-dark: #fdfefe;
  --vf-color-surface-transparent-dark: #00000029;
  --vf-opacity-80: 0.8;

  /* Typography */
  --vf-font-family: var(--typography-font-family-primary, "Vodafone VF"), "Vodafone", "Helvetica Neue", Arial, sans-serif;
  --vf-font-size-xs: 0.75rem;
  --vf-font-size-sm: 0.875rem;
  --vf-font-size-md: 1rem;
  --vf-font-size-lg: 1.25rem;
  --vf-font-size-xl: 1.5rem;
  --vf-font-size-heading-sm: 1.125rem; /* 18 */
  --vf-font-size-heading-lg: 2rem; /* 32 */
  --vf-font-weight-regular: 400;
  --vf-font-weight-medium: 500;
  --vf-font-weight-semibold: 600;
  --vf-font-weight-bold: 700;
  --vf-line-height: 1.5;
  --vf-line-height-heading-sm: 1.15; /* 20.7 / 18 */
  --vf-line-height-body-sm: 1.15; /* 16.1 / 14 */
  --vf-line-height-link: 1.15; /* 18.4 / 16 */
  --vf-line-height-tight: 1.15;

  /* Spacing */
  --vf-space-1: 0.25rem;
  --vf-space-2: 0.5rem;
  --vf-space-3: 0.75rem;
  --vf-space-4: 1rem;
  --vf-space-5: 1.5rem;
  --vf-space-6: 2rem;
  --vf-space-7: 2.5rem;
  --vf-space-8: 3rem; /* 48 */

  /* Radius & elevation */
  --vf-radius-sm: 4px;
  --vf-radius-md: 6px;
  --vf-radius-lg: 12px;
  --vf-radius-xl: 16px;
  --vf-radius-2xl: 24px;
  --vf-radius-button-sm: 8px;
  --vf-shadow-sm: 0 1px 3px rgb(0 0 0 / 0.12);
  --vf-shadow-md: 0 4px 12px rgb(0 0 0 / 0.12);

  /* Motion */
  --vf-transition: 150ms ease-in-out;
  /* Neutrals (Figma core neutral scale) */
  --vf-color-neutral-900: #1c1d1d;
  --vf-color-neutral-25: #fdfefe;
  --vf-color-neutral-50: #f4f6f7;
  --vf-color-neutral-100: #edeff0;
  --vf-color-neutral-200: #e9ebec;
  --vf-color-neutral-300: #dbdedf;
  --vf-color-neutral-400: #bec1c2;
  --vf-color-neutral-500: #a4a8a9;
  --vf-color-neutral-600: #5e6162;
  --vf-color-neutral-700: #383b3b;
  --vf-color-black: #000000;
  --vf-blur-scrim: 40px;
  --vf-blur-card: 5px;
  --vf-color-surface-dark: #121313;
  --vf-color-highlight-on-dark: #c8807c;
  --vf-color-white-alpha-8: rgb(255 255 255 / 0.08);
  --vf-color-black-alpha-48: rgb(0 0 0 / 0.48);
  --vf-color-black-alpha-70: rgb(0 0 0 / 0.7);
  --vf-color-danger: #fb3748;

  /* Button */
  --vf-button-overlay-hover: rgb(28 29 29 / 0.08);
  --vf-button-overlay-pressed: rgb(28 29 29 / 0.12);
  --vf-button-transparent-bg: rgb(255 255 255 / 0.08);
  --vf-button-transparent-border: rgb(255 255 255 / 0.16);
  --vf-button-destructive-bg: rgb(230 0 0 / 0.04);
  --vf-button-destructive-hover: rgb(251 55 72 / 0.08);
  --vf-button-destructive-pressed: rgb(251 55 72 / 0.16);
  --vf-button-secondary-dark-bg: #444848;
  --vf-button-secondary-dark-border: #ffffff29;
  --vf-button-blur: 10px;
}

/* Icon button, radio button, bottom drawer */
:root {
  --vf-color-neutral-850: #2a2c2c;
  --vf-color-surface-elevated-dark: #1c1d1d;
  --vf-color-border-subtle-dark: #383b3b;
  --vf-color-border-strong-dark: #747879;
  --vf-color-indicator-dark: #dee0e1;
  --vf-color-danger-border: #ff5c6a;
  --vf-radius-drawer: 28px;
}

/* Section intro / banners */
:root {
  --vf-font-size-display: 3rem;
  --vf-font-size-display-sm: 2.5rem;
  --vf-font-size-price: 2.25rem; /* 36 */
  --vf-line-height-price: 1.147; /* 41.3 / 36 */
  --vf-color-tick: #b2f0cc;
  --vf-font-size-subheading: 1.5rem;
  --vf-line-height-none: 1;
  --vf-color-red-775: #6e0f00;
  --vf-color-white: #ffffff;
  --vf-radius-banner: 24px;
}

/* Badge, divider, list */
:root {
  --vf-color-badge-neutral-high: #2a2c2c;
  --vf-color-badge-neutral-low: #e9ebec;
  --vf-color-badge-success-high: #1c955a;
  --vf-color-badge-success-low: #e3faef;
  --vf-color-badge-success-low-dark: #0b4026;
  --vf-color-badge-information-high: #1a7fcd;
  --vf-color-badge-information-low: #d4ebfb;
  --vf-color-badge-warning-high: #f6b51e;
  --vf-color-badge-warning-low: #fff0b3;
  --vf-color-badge-error-high: #fb3748;
  --vf-color-badge-error-low: #ffe3e6;
  --vf-font-size-heading-md: 1.25rem;
  --vf-line-height-heading-md: 1.15;
}

/* Tile / selection cards */
:root {
  --vf-color-text-accent: #ff3016;
  --vf-radius-card: 20px;
  --vf-font-size-display-xs: 1.75rem; /* 28 */
  --vf-line-height-display-xs: 1.146; /* 32.1 / 28 */
}

/* packages/components/src/styles/base.css */
/* Minimal base, scoped to .vf-root so it never leaks into the host project. */
.vf-root {
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-md);
  line-height: var(--vf-line-height);
  color: var(--vf-color-text);
}

.vf-root *,
.vf-root *::before,
.vf-root *::after {
  box-sizing: border-box;
}

.vf-visually-hidden {
  position: absolute !important;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* packages/components/src/components/accordion/accordion.css */
/*
 * Accordion — Figma "web / accordionItemWithSlot" (item) and "web / faqAccordion" (stack of items).
 * type:     collapsed | expanded (aria-expanded on the trigger, panel `hidden`)
 * variant:  with divider (`--divider`) | without divider (default)
 * state:    default | hover | pressed (`.is-hover` / `.is-pressed`) | disabled (`.is-disabled`)
 * show caption / description / badge: include or omit the matching elements.
 * Not built yet: leading slot.
 * `--on-dark` is the dark surface used on the landing page.
 */
.vf-accordion {
  --_surface: var(--vf-color-neutral-25);
  display: flex;
  flex-direction: column;
  gap: var(--vf-space-1);
  overflow: clip;
  font-family: var(--vf-font-family);
}

.vf-accordion--on-dark {
  border-radius: var(--vf-radius-2xl);
  background: var(--vf-color-surface-elevated-dark);
}

.vf-accordion__item {
  --_bg: var(--vf-color-neutral-25);
  --_title: var(--vf-color-neutral-900);
  --_caption: var(--vf-color-primary);
  --_description: var(--vf-color-neutral-600);
  --_divider: var(--vf-color-neutral-200);

  box-sizing: border-box;
  overflow: clip;
  padding: var(--vf-space-4) var(--vf-space-5);
  border-radius: var(--vf-radius-2xl);
  background: var(--_bg);
  color: var(--_title);
}

/* Dark surface: the item is transparent over the dark container */
.vf-accordion__item--on-dark,
.vf-accordion--on-dark .vf-accordion__item {
  --_bg: transparent;
  --_title: var(--vf-color-text-on-dark);
  --_description: var(--vf-color-neutral-400);
  --_divider: var(--vf-color-border-subtle-dark);
}

.vf-accordion__item--divider {
  border-bottom: 1px solid var(--_divider);
}

.vf-accordion__heading {
  margin: 0;
}

.vf-accordion__trigger {
  display: flex;
  gap: var(--vf-space-4);
  align-items: center;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}
.vf-accordion__trigger:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: 4px;
}

.vf-accordion__label-group {
  display: flex;
  flex: 1 0 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.vf-accordion__caption {
  color: var(--_caption);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-body-sm);
}

.vf-accordion__text {
  display: flex;
  gap: var(--vf-space-2);
  align-items: center;
}

.vf-accordion__title {
  color: var(--_title);
  font-size: var(--vf-font-size-md);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-link);
}

.vf-accordion__description {
  color: var(--_description);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-regular);
  line-height: var(--vf-line-height-body-sm);
}

/* Trailing chevron: 32px box, 16px icon; rotates when expanded */
.vf-accordion__chevron {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--vf-radius-button-sm);
}
.vf-accordion__chevron::before {
  content: "";
  width: 16px;
  height: 16px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiB2aWV3Qm94PSIwIDAgMTYgMTYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJpY29ucyAvIEFycm93IC8gb3V0bGluZSAvIGFycm93LWRvd240Ij4KPHBhdGggaWQ9InNoYXBlIiBkPSJNOCAxMS4xOTk3QzcuNTMzMzMgMTEuMTk5NyA3LjA2NjY3IDExLjAxOTcgNi43MTMzMyAxMC42NjY0TDIuMzY2NjggNi4zMTk3N0MyLjE3MzM1IDYuMTI2NDMgMi4xNzMzNSA1LjgwNjQzIDIuMzY2NjggNS42MTMxQzIuNTYwMDEgNS40MTk3NyAyLjg4MDAxIDUuNDE5NzcgMy4wNzMzNSA1LjYxMzFMNy40MiA5Ljk1OTczQzcuNzQgMTAuMjc5NyA4LjI2IDEwLjI3OTcgOC41OCA5Ljk1OTczTDEyLjkyNjcgNS42MTMxQzEzLjEyIDUuNDE5NzcgMTMuNDQgNS40MTk3NyAxMy42MzMzIDUuNjEzMUMxMy44MjY3IDUuODA2NDMgMTMuODI2NyA2LjEyNjQzIDEzLjYzMzMgNi4zMTk3N0w5LjI4NjY3IDEwLjY2NjRDOC45MzMzMyAxMS4wMTk3IDguNDY2NjcgMTEuMTk5NyA4IDExLjE5OTdaIiBmaWxsPSIjRkRGRUZFIi8+CjwvZz4KPC9zdmc+Cg==") center / contain no-repeat;
  mask: url("data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiB2aWV3Qm94PSIwIDAgMTYgMTYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJpY29ucyAvIEFycm93IC8gb3V0bGluZSAvIGFycm93LWRvd240Ij4KPHBhdGggaWQ9InNoYXBlIiBkPSJNOCAxMS4xOTk3QzcuNTMzMzMgMTEuMTk5NyA3LjA2NjY3IDExLjAxOTcgNi43MTMzMyAxMC42NjY0TDIuMzY2NjggNi4zMTk3N0MyLjE3MzM1IDYuMTI2NDMgMi4xNzMzNSA1LjgwNjQzIDIuMzY2NjggNS42MTMxQzIuNTYwMDEgNS40MTk3NyAyLjg4MDAxIDUuNDE5NzcgMy4wNzMzNSA1LjYxMzFMNy40MiA5Ljk1OTczQzcuNzQgMTAuMjc5NyA4LjI2IDEwLjI3OTcgOC41OCA5Ljk1OTczTDEyLjkyNjcgNS42MTMxQzEzLjEyIDUuNDE5NzcgMTMuNDQgNS40MTk3NyAxMy42MzMzIDUuNjEzMUMxMy44MjY3IDUuODA2NDMgMTMuODI2NyA2LjEyNjQzIDEzLjYzMzMgNi4zMTk3N0w5LjI4NjY3IDEwLjY2NjRDOC45MzMzMyAxMS4wMTk3IDguNDY2NjcgMTEuMTk5NyA4IDExLjE5OTdaIiBmaWxsPSIjRkRGRUZFIi8+CjwvZz4KPC9zdmc+Cg==") center / contain no-repeat;
  transition: transform var(--vf-transition);
}
.vf-accordion__trigger[aria-expanded="true"] .vf-accordion__chevron::before {
  transform: rotate(180deg);
}

.vf-accordion__panel {
  padding-top: var(--vf-space-4);
  color: var(--_description);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-regular);
  line-height: var(--vf-line-height-body-sm);
}
.vf-accordion__panel[hidden] {
  display: none;
}

/* Disabled */
.vf-accordion__item.is-disabled {
  --_bg: var(--vf-color-neutral-200);
  --_title: var(--vf-color-neutral-500);
  --_caption: var(--vf-color-neutral-500);
  --_description: var(--vf-color-neutral-500);
}
.vf-accordion__item.is-disabled .vf-accordion__trigger {
  cursor: not-allowed;
  pointer-events: none;
}

/* packages/components/src/components/badge/badge.css */
/*
 * Badge — Figma "Semantic Badges".
 * tone:       neutral (default) | success | information | warning | error
 * prominence: high (default) | low (`--low`)
 * size:       small (18, default) | large (24, `--lg`)
 * type:       default | with dot (`vf-badge__dot` element)
 * Not built yet: with icon left / right, with VF logo, with flag.
 * `vf-badge--on-dark` swaps to the dark-surface colors (only success / low is known so far).
 */
.vf-badge {
  --_bg: var(--vf-color-badge-neutral-high);
  --_color: var(--vf-color-white);
  --_height: 18px;
  --_pad: var(--vf-space-1);
  --_radius: var(--vf-radius-sm);
  --_dot: 8px;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  height: var(--_height);
  padding: 0 var(--_pad);
  box-sizing: border-box;
  overflow: clip;
  border-radius: var(--_radius);
  background: var(--_bg);
  color: var(--_color);
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-xs);
  font-weight: var(--vf-font-weight-medium);
  line-height: 1.15;
  text-align: center;
  white-space: nowrap;
}

.vf-badge--lg {
  --_height: 24px;
  --_pad: var(--vf-space-2);
  --_radius: var(--vf-radius-button-sm);
  --_dot: 12px;
}

.vf-badge__dot {
  flex-shrink: 0;
  width: var(--_dot);
  height: var(--_dot);
  background: radial-gradient(circle, currentColor 2.5px, transparent 3px);
}
.vf-badge--lg:has(.vf-badge__dot) {
  padding-left: var(--vf-space-1);
}

/* Tones — high prominence */
.vf-badge--success { --_bg: var(--vf-color-badge-success-high); }
.vf-badge--information { --_bg: var(--vf-color-badge-information-high); }
.vf-badge--warning { --_bg: var(--vf-color-badge-warning-high); --_color: #3a2a00; }
.vf-badge--error { --_bg: var(--vf-color-badge-error-high); }

/* Low prominence */
.vf-badge--low { --_color: #000000; }
.vf-badge--neutral.vf-badge--low { --_bg: var(--vf-color-badge-neutral-low); }
.vf-badge--success.vf-badge--low { --_bg: var(--vf-color-badge-success-low); --_color: #062a18; }
.vf-badge--information.vf-badge--low { --_bg: var(--vf-color-badge-information-low); --_color: #001a2d; }
.vf-badge--warning.vf-badge--low { --_bg: var(--vf-color-badge-warning-low); --_color: #3a2a00; }
.vf-badge--error.vf-badge--low { --_bg: var(--vf-color-badge-error-low); --_color: #3a0b0f; }

/* Dark surface */
.vf-badge--on-dark.vf-badge--success.vf-badge--low {
  --_bg: var(--vf-color-badge-success-low-dark);
  --_color: #f0fcf6;
}
</style>

<div class="vf-root">
	<div>
		<div class="vf-accordion vf-accordion--on-dark">
			<#list VfAccordionOnDark.getSiblings() as VfAccordionOnDark>
				<div class="vf-accordion__item">
					<h3 class="vf-accordion__heading">
						<button type="button" class="vf-accordion__trigger" id="vf-acc-1-0-t" aria-expanded="true" aria-controls="vf-acc-1-0-p">
							<span class="vf-accordion__label-group">
								<span class="vf-accordion__text">
									<span class="vf-accordion__title">${VfAccordionOnDark.VfAccordionTitle.getData()}</span>
								</span>
							</span>
							<span class="vf-accordion__chevron" aria-hidden="true"></span>
						</button>
					</h3>
					<div class="vf-accordion__panel" id="vf-acc-1-0-p" role="region" aria-labelledby="vf-acc-1-0-t">${VfAccordionOnDark.VfAccordionPanel.getData()}</div>
				</div>
			</#list>
		</div>
	</div>
</div>
<script>
<#noparse>
(function () {
const INITIALIZED = 'vfAccordionInit';

/**
 * Enhances every `.vf-accordion__item` inside `root` (or `root` itself):
 * clicking the trigger toggles `aria-expanded` and the panel's `hidden` attribute.
 * Safe to call multiple times; already-initialized items are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
function initAccordion(root = document) {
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
var script = document.currentScript;
var root = (script && script.previousElementSibling) || document;
initAccordion(root);
})();
</#noparse>
</script>
