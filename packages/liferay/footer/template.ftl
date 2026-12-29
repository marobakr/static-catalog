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

/* Navigation */
:root {
  --vf-color-surface-raised-dark: #232424;
  --vf-space-0-5: 0.125rem; /* 2 */
  --vf-opacity-50: 0.5;
  --vf-radius-full: 999px;
  --vf-blur-overlay: 7.5px;
  --vf-shadow-menu: 0 22px 36px -12px rgb(0 0 0 / 0.16), 0 12px 24px -8px rgb(0 0 0 / 0.08), 0 3px 6px -1px rgb(0 0 0 / 0.08);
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

/* packages/components/src/components/footer/footer.css */
/*
 * Footer — Figma "web / footer".
 * Markup: __top > (__logo, __social > .vf-icon-button*), __columns > __column > (__heading, __links > li > __link),
 * .vf-divider, __bottom > (__copyright, __legal > (__legal-link, .vf-divider--vertical)*).
 */
.vf-footer {
  container: vf-footer / inline-size;
  --vf-divider-color: var(--vf-color-border-subtle-dark);
  display: flex;
  flex-direction: column;
  gap: var(--vf-space-6);
  box-sizing: border-box;
  width: 100%;
  padding: var(--vf-space-7) var(--vf-space-6);
  background: var(--vf-color-surface-elevated-dark);
  color: var(--vf-color-text-on-dark);
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-md);
  line-height: var(--vf-line-height-link);
}

.vf-footer__top,
.vf-footer__bottom {
  display: flex;
  gap: var(--vf-space-4);
  align-items: center;
  justify-content: space-between;
}
.vf-footer__logo {
  display: block;
  width: 60px;
  height: 60px;
}
.vf-footer__logo img {
  display: block;
  width: 100%;
  height: 100%;
}
.vf-footer__social {
  display: flex;
  gap: var(--vf-space-1);
  align-items: center;
}

.vf-footer__columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--vf-space-6) var(--vf-space-4);
  align-items: start;
}
.vf-footer__column {
  display: flex;
  flex-direction: column;
  gap: var(--vf-space-5);
}
.vf-footer__heading {
  margin: 0;
  color: inherit;
  font-size: var(--vf-font-size-heading-md);
  font-weight: var(--vf-font-weight-semibold);
  line-height: var(--vf-line-height-heading-md);
  text-decoration: none;
}
.vf-footer__links {
  display: flex;
  flex-direction: column;
  gap: var(--vf-space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.vf-footer__link {
  display: block;
  color: inherit;
  text-decoration: none;
}
.vf-footer__link:hover,
a.vf-footer__heading:hover {
  text-decoration: underline;
}

.vf-footer__bottom {
  flex-wrap: wrap;
}
.vf-footer__copyright {
  margin: 0;
  white-space: pre;
}
.vf-footer__legal {
  --vf-divider-color: var(--vf-color-border-strong-dark);
  display: flex;
  flex-wrap: wrap;
  gap: var(--vf-space-2);
  align-items: center;
}
.vf-footer__legal .vf-divider--vertical {
  align-self: center;
  height: 18px;
  min-height: 0;
}
.vf-footer__legal-link {
  color: inherit;
  font-weight: var(--vf-font-weight-medium);
  text-decoration: underline;
  text-underline-position: from-font;
  white-space: nowrap;
}
.vf-footer__legal-link:hover {
  text-decoration-thickness: 2px;
}

.vf-footer__logo:focus-visible,
.vf-footer__heading:focus-visible,
.vf-footer__link:focus-visible,
.vf-footer__legal-link:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: 2px;
  border-radius: var(--vf-radius-sm);
}

@container vf-footer (min-width: 720px) {
  .vf-footer__columns {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: var(--vf-space-4);
  }
}
@media (max-width: 640px) {
  .vf-footer {
    padding: var(--vf-space-6) var(--vf-space-4);
  }
}

/* packages/components/src/components/icon-button/icon-button.css */
/*
 * Icon button — Figma "Icon Button".
 * variant: neutral (default) | accent | destructive | secondary
 * style:   filled | outlined | ghost | transparent
 * size:    sm (32) | md (40, default) | lg (48) | xl (64)
 * state:   default | hover | pressed | disabled
 * Figma combinations: neutral × all styles, accent filled, destructive filled / outlined / ghost, secondary filled.
 * `--on-dark` is the ghost button on dark surfaces. Set `--vf-icon-button-icon` on `__icon` to swap the glyph.
 */
.vf-icon-button {
  --_size: 40px;
  --_radius: var(--vf-radius-lg);
  --_bg: transparent;
  --_color: var(--vf-color-neutral-900);
  --_border: transparent;
  --_hover-bg: var(--vf-color-neutral-50);
  --_pressed-bg: var(--vf-color-neutral-50);
  --_overlay: transparent;
  --_hover-overlay: transparent;
  --_pressed-overlay: transparent;

  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--_size);
  height: var(--_size);
  padding: 0;
  box-sizing: border-box;
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  background-color: var(--_bg);
  background-image: linear-gradient(var(--_overlay), var(--_overlay));
  color: var(--_color);
  cursor: pointer;
  transition: background-color var(--vf-transition), background-image var(--vf-transition),
    border-color var(--vf-transition);
}

.vf-icon-button__icon {
  width: 20px;
  height: 20px;
  background-color: currentColor;
  -webkit-mask: var(--vf-icon-button-icon, url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTcuODMgMS4xNmEuOC44IDAgMCAxIDEuMDEgMS4wMUwyLjE3IDE4Ljg0YS44LjggMCAwIDEtMS4wMS0xLjAxTDE3LjgzIDEuMTZaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTEuMTYgMS4xNmEuOC44IDAgMCAxIDEuMDEgMGwxNi42NyAxNi42N2EuOC44IDAgMCAxLTEuMDEgMS4wMUwxLjE2IDIuMTdhLjguOCAwIDAgMSAwLTEuMDFaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==")) center / contain no-repeat;
  mask: var(--vf-icon-button-icon, url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTcuODMgMS4xNmEuOC44IDAgMCAxIDEuMDEgMS4wMUwyLjE3IDE4Ljg0YS44LjggMCAwIDEtMS4wMS0xLjAxTDE3LjgzIDEuMTZaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTEuMTYgMS4xNmEuOC44IDAgMCAxIDEuMDEgMGwxNi42NyAxNi42N2EuOC44IDAgMCAxLTEuMDEgMS4wMUwxLjE2IDIuMTdhLjguOCAwIDAgMSAwLTEuMDFaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==")) center / contain no-repeat;
}

.vf-icon-button--on-dark {
  --_color: var(--vf-color-text-on-dark);
  --_hover-bg: var(--vf-color-white-alpha-8);
  --_pressed-bg: var(--vf-button-transparent-border);
}

/* Sizes */
.vf-icon-button--sm {
  --_size: 32px;
  --_radius: var(--vf-radius-button-sm);
}
.vf-icon-button--lg {
  --_size: 48px;
  --_radius: var(--vf-radius-xl);
}
.vf-icon-button--xl {
  --_size: 64px;
  --_radius: var(--vf-radius-xl);
}

/* Styles (neutral) */
.vf-icon-button--filled {
  --_bg: var(--vf-color-neutral-850);
  --_color: var(--vf-color-text-on-dark);
  --_hover-overlay: rgb(255 255 255 / 0.08);
  --_pressed-overlay: rgb(255 255 255 / 0.12);
}
.vf-icon-button--outlined {
  --_border: var(--vf-color-neutral-200);
}
.vf-icon-button--transparent {
  --_bg: var(--vf-color-white-alpha-8);
  --_border: var(--vf-button-transparent-border);
  --_color: var(--vf-color-text-on-dark);
  --_hover-bg: var(--vf-color-white-alpha-8);
  --_pressed-bg: var(--vf-color-white-alpha-8);
}

/* Variants */
.vf-icon-button--accent {
  --_bg: var(--vf-color-primary);
  --_color: var(--vf-color-on-primary);
}
.vf-icon-button--destructive.vf-icon-button--filled {
  --_bg: var(--vf-color-danger);
  --_color: var(--vf-color-on-primary);
}
.vf-icon-button--destructive.vf-icon-button--outlined {
  --_border: var(--vf-color-danger-border);
}
.vf-icon-button--destructive.vf-icon-button--outlined,
.vf-icon-button--destructive.vf-icon-button--ghost {
  --_color: var(--vf-color-danger);
  --_hover-bg: rgb(251 55 72 / 0.08);
  --_pressed-bg: rgb(251 55 72 / 0.16);
}
.vf-icon-button--secondary {
  --_bg: var(--vf-color-neutral-50);
  --_border: var(--vf-color-neutral-200);
  --_color: var(--vf-color-neutral-900);
}

/* Interaction (`.is-hover` / `.is-pressed` mirror the states for stories) */
.vf-icon-button:hover,
.vf-icon-button.is-hover {
  --_overlay: var(--_hover-overlay);
}
.vf-icon-button:active,
.vf-icon-button.is-pressed {
  --_overlay: var(--_pressed-overlay);
}
/* Outlined / ghost: fill appears, outline disappears (destructive outlined keeps it) */
.vf-icon-button--outlined:hover, .vf-icon-button--outlined.is-hover,
.vf-icon-button--ghost:hover, .vf-icon-button--ghost.is-hover {
  --_bg: var(--_hover-bg);
  --_border: transparent;
}
.vf-icon-button--outlined:active, .vf-icon-button--outlined.is-pressed,
.vf-icon-button--ghost:active, .vf-icon-button--ghost.is-pressed {
  --_bg: var(--_pressed-bg);
  --_border: transparent;
}
.vf-icon-button--destructive.vf-icon-button--outlined:hover,
.vf-icon-button--destructive.vf-icon-button--outlined.is-hover,
.vf-icon-button--destructive.vf-icon-button--outlined:active,
.vf-icon-button--destructive.vf-icon-button--outlined.is-pressed {
  --_border: var(--vf-color-danger-border);
}
.vf-icon-button--secondary:hover, .vf-icon-button--secondary.is-hover,
.vf-icon-button--secondary:active, .vf-icon-button--secondary.is-pressed {
  --_border: transparent;
}

.vf-icon-button:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: 2px;
}

/* Disabled */
.vf-icon-button:disabled,
.vf-icon-button[aria-disabled="true"] {
  --_bg: var(--vf-color-neutral-200);
  --_color: var(--vf-color-neutral-500);
  --_border: transparent;
  --_overlay: transparent;
  cursor: not-allowed;
  pointer-events: none;
}
.vf-icon-button--transparent:disabled,
.vf-icon-button--transparent[aria-disabled="true"] {
  --_bg: var(--vf-color-white-alpha-8);
}

/* packages/components/src/components/divider/divider.css */
/*
 * Divider — Figma "divider".
 * direction: horizontal (default) | vertical (`--vertical`)
 * variant:   with spacing (default, 4px around the line) | without spacing (`--flush`)
 * Line color: `--vf-divider-color` (defaults to neutral-200; the dark list sets it to #383b3b).
 */
.vf-divider {
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  min-width: 24px;
  padding: var(--vf-space-1) 0;
  overflow: clip;
}

.vf-divider::before {
  content: "";
  display: block;
  width: 100%;
  height: 0;
  border-top: 1px solid var(--vf-divider-color, var(--vf-color-neutral-200));
}

.vf-divider--flush {
  padding: 0;
}

.vf-divider--vertical {
  align-self: stretch;
  width: auto;
  min-width: 0;
  min-height: 24px;
  padding: 0 var(--vf-space-1);
  flex-direction: row;
}
.vf-divider--vertical::before {
  width: 0;
  height: 100%;
  border-top: 0;
  border-left: 1px solid var(--vf-divider-color, var(--vf-color-neutral-200));
}
.vf-divider--vertical.vf-divider--flush {
  padding: 0;
}
</style>

<div class="vf-root">
	<footer class="vf-footer">
		<div class="vf-footer__top">
			<a class="vf-footer__logo" href="#">
				<img src="${Img.getData()}" alt="Vodafone" width="60" height="60">
			</a>
			<#noparse><div class="vf-footer__social"><a class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" href="#" aria-label="Facebook"><span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTguMzMzMyAxMy40OTJDMTguMzMzMyAxNi41MjUzIDE2LjUyNSAxOC4zMzM3IDEzLjQ5MTYgMTguMzMzN0gxMi41QzEyLjA0MTYgMTguMzMzNyAxMS42NjY2IDE3Ljk1ODcgMTEuNjY2NiAxNy41MDAzVjEyLjY5MkMxMS42NjY2IDEyLjQ2NyAxMS44NSAxMi4yNzUzIDEyLjA3NSAxMi4yNzUzTDEzLjU0MTYgMTIuMjUwM0MxMy42NTgzIDEyLjI0MiAxMy43NTgzIDEyLjE1ODcgMTMuNzgzMyAxMi4wNDJMMTQuMDc1IDEwLjQ1MDNDMTQuMSAxMC4zMDAzIDEzLjk4MzMgMTAuMTU4NyAxMy44MjUgMTAuMTU4N0wxMi4wNSAxMC4xODM3QzExLjgxNjYgMTAuMTgzNyAxMS42MzMzIDEwLjAwMDMgMTEuNjI1IDkuNzc1MzJMMTEuNTkxNiA3LjczMzY2QzExLjU5MTYgNy42MDAzMyAxMS43IDcuNDgzNjcgMTEuODQxNiA3LjQ4MzY3TDEzLjg0MTYgNy40NTAzM0MxMy45ODMzIDcuNDUwMzMgMTQuMDkxNiA3LjM0MiAxNC4wOTE2IDcuMjAwMzNMMTQuMDU4MyA1LjIwMDMyQzE0LjA1ODMgNS4wNTg2NSAxMy45NSA0Ljk1MDMzIDEzLjgwODMgNC45NTAzM0wxMS41NTgzIDQuOTgzNjdDMTAuMTc1IDUuMDA4NjcgOS4wNzQ5NiA2LjE0MTk5IDkuMDk5OTYgNy41MjUzM0w5LjE0MTYzIDkuODE2OTlDOS4xNDk5NiAxMC4wNTAzIDguOTY2NjMgMTAuMjMzNyA4LjczMzI5IDEwLjI0Mkw3LjczMzI5IDEwLjI1ODdDNy41OTE2MyAxMC4yNTg3IDcuNDgzMyAxMC4zNjcgNy40ODMzIDEwLjUwODdMNy41MDgzIDEyLjA5MkM3LjUwODMgMTIuMjMzNyA3LjYxNjYzIDEyLjM0MiA3Ljc1ODI5IDEyLjM0Mkw4Ljc1ODI5IDEyLjMyNTNDOC45OTE2MyAxMi4zMjUzIDkuMTc0OTYgMTIuNTA4NyA5LjE4MzI5IDEyLjczMzdMOS4yNTgyOSAxNy40ODM3QzkuMjY2NjMgMTcuOTUwMyA4Ljg5MTYzIDE4LjMzMzcgOC40MjQ5NiAxOC4zMzM3SDYuNTA4MjlDMy40NzQ5NiAxOC4zMzM3IDEuNjY2NjMgMTYuNTI1MyAxLjY2NjYzIDEzLjQ4MzdWNi41MDg2NkMxLjY2NjYzIDMuNDc1MzMgMy40NzQ5NiAxLjY2Njk5IDYuNTA4MjkgMS42NjY5OUgxMy40OTE2QzE2LjUyNSAxLjY2Njk5IDE4LjMzMzMgMy40NzUzMyAxOC4zMzMzIDYuNTA4NjZWMTMuNDkyWiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=')"></span></a><a class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" href="#" aria-label="Instagram"><span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQuMTgzNSAxLjY3NDgzSDUuODI1MjRDMy41MjUyNCAxLjY2NjUgMS42NTg1NyAzLjUzMzE3IDEuNjU4NTcgNS44MzMxN1YxNC4xNzQ4QzEuNjU4NTcgMTYuNDc0OCAzLjUyNTI0IDE4LjM0MTUgNS44MjUyNCAxOC4zNDE1SDE0LjE2NjlDMTYuNDY2OSAxOC4zNDE1IDE4LjMzMzUgMTYuNDgzMiAxOC4zMzM1IDE0LjE4MzJWNS44NDE1QzE4LjMzMzUgMy41NDE1IDE2LjQ3NTIgMS42NzQ4MyAxNC4xNzUyIDEuNjc0ODNIMTQuMTgzNVpNMTIuMzY2OSAxMi4zNjY1QzExLjA2NjkgMTMuNjY2NSA4Ljk1MDIxIDEzLjY2NjUgNy42NTAyNCAxMi4zNjY1QzYuMzUwMjQgMTEuMDY2NSA2LjM1MDI0IDguOTU4MTcgNy42NTAyNCA3LjY0OTgzQzguOTUwMjEgNi4zNDk4MyAxMS4wNjY5IDYuMzQ5ODMgMTIuMzY2OSA3LjY0OTgzQzEzLjY2NjkgOC45NDk4MyAxMy42NjY5IDExLjA1ODIgMTIuMzY2OSAxMi4zNjY1Wk0xNC42MDAyIDYuMzY2NUMxNC4wNzUyIDYuMzY2NSAxMy42NTg1IDUuOTQ5ODMgMTMuNjU4NSA1LjQzMzE3QzEzLjY1ODUgNC45MTY1IDE0LjA3NTIgNC40OTE1IDE0LjU5MTkgNC40OTE1QzE1LjEwODUgNC40OTE1IDE1LjUzMzUgNC45MTY1IDE1LjUzMzUgNS40MzMxN0MxNS41MzM1IDUuOTQ5ODMgMTUuMTA4NSA2LjM2NjUgMTQuNjAwMiA2LjM2NjVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==')"></span></a><a class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" href="#" aria-label="YouTube"><span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTcuOTgzMyA1LjMwODE0QzE3Ljc5MTYgNC40NzQ4IDE3LjIyNSAzLjgwODE0IDE2LjUwODMgMy41ODMxNEMxNS4yMDgzIDMuMTc0OCA5Ljk5OTk2IDMuMTc0OCA5Ljk5OTk2IDMuMTc0OEM5Ljk5OTk2IDMuMTc0OCA0Ljc5MTYzIDMuMTc0OCAzLjQ5MTYzIDMuNTgzMTRDMi43NzQ5NiAzLjgwODE0IDIuMjA4MjkgNC40NjY0NyAyLjAxNjYzIDUuMzA4MTRDMS42NjY2MyA2LjgyNDggMS42NjY2MyA5Ljk5OTg0IDEuNjY2NjMgOS45OTk4NEMxLjY2NjYzIDkuOTk5ODQgMS42NjY2MyAxMy4xNjY1IDIuMDE2NjMgMTQuNjkxNUMyLjIwODI5IDE1LjUyNDggMi43NzQ5NiAxNi4xOTE1IDMuNDkxNjMgMTYuNDE2NUM0Ljc5MTYzIDE2LjgyNDggOS45OTk5NiAxNi44MjQ4IDkuOTk5OTYgMTYuODI0OEM5Ljk5OTk2IDE2LjgyNDggMTUuMjE2NiAxNi44MjQ4IDE2LjUwODMgMTYuNDE2NUMxNy4yMjUgMTYuMTkxNSAxNy43OTE2IDE1LjUzMzIgMTcuOTgzMyAxNC42OTE1QzE4LjMzMzMgMTMuMTc0OCAxOC4zMzMzIDkuOTk5ODQgMTguMzMzMyA5Ljk5OTg0QzE4LjMzMzMgOS45OTk4NCAxOC4zMzMzIDYuODMzMTQgMTcuOTgzMyA1LjMwODE0Wk04LjMzMzI5IDEyLjQ5OThWNy40OTk4TDEyLjY2NjYgOS45OTk4NEw4LjMzMzI5IDEyLjQ5OThaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==')"></span></a></div></#noparse>
		</div>
		<#noparse><nav class="vf-footer__columns" aria-label="Footer"><div class="vf-footer__column"><h3 class="vf-footer__heading">About Vodafone</h3><ul class="vf-footer__links"><li><a class="vf-footer__link" href="#">About us</a></li><li><a class="vf-footer__link" href="#">Executive Leadership</a></li><li><a class="vf-footer__link" href="#">Careers</a></li></ul></div><div class="vf-footer__column"><h3 class="vf-footer__heading">Quick Access</h3><ul class="vf-footer__links"><li><a class="vf-footer__link" href="#">Mobility Services</a></li><li><a class="vf-footer__link" href="#">Business Solutions</a></li><li><a class="vf-footer__link" href="#">Digital Store</a></li><li><a class="vf-footer__link" href="#">Offers & Benefits</a></li></ul></div><div class="vf-footer__column"><h3 class="vf-footer__heading">Help</h3><ul class="vf-footer__links"><li><a class="vf-footer__link" href="#">Services FAQ’s</a></li><li><a class="vf-footer__link" href="#">Call us</a></li><li><a class="vf-footer__link" href="#">Store Locator</a></li></ul></div><div class="vf-footer__column"><a class="vf-footer__heading" href="#">V-Hub</a></div><div class="vf-footer__column"><a class="vf-footer__heading" href="#">Innovation center</a></div></nav></#noparse>
		<div class="vf-divider vf-divider--flush" role="separator"></div>
		<div class="vf-footer__bottom">
			<p class="vf-footer__copyright">${VfFooterCopyright.getData()}</p>
			<nav class="vf-footer__legal" aria-label="Legal">
				<a class="vf-footer__legal-link" href="${VfFooterLegalLinkUrl.getData()}">${VfFooterLegalLink.getData()}</a>
				<span class="vf-divider vf-divider--vertical" aria-hidden="true"></span>
				<a class="vf-footer__legal-link" href="${VfRootFooterLegalLinkUrl.getData()}">${VfRootFooterLegalLink.getData()}</a>
				<span class="vf-divider vf-divider--vertical" aria-hidden="true"></span>
				<a class="vf-footer__legal-link" href="${VfRootFooterLegalLink2Url.getData()}">${VfRootFooterLegalLink2.getData()}</a>
				<span class="vf-divider vf-divider--vertical" aria-hidden="true"></span>
				<a class="vf-footer__legal-link" href="${VfRootFooterLegalLink3Url.getData()}">${VfRootFooterLegalLink3.getData()}</a>
			</nav>
		</div>
	</footer>
</div>
