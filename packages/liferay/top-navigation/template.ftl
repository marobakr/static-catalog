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

/* packages/components/src/components/top-navigation/top-navigation.css */
/*
 * Top navigation — Figma "web / primaryTopNavigation".
 * navigation: home | about us (driven by the markup)
 * variant:    default | logged in (`__avatar` replaces the Login button) | no navlinks (`__language` only)
 * show breadcrumbs, show cart notification: optional `__breadcrumbs` and `__notification`.
 * Markup: __secondary > __secondary-link*, __bar > (__logo, __links > __link*, __actions > (__tools, .vf-button | __avatar)),
 * __breadcrumbs > __breadcrumb*, .vf-mega-menu*.
 * A `__link` with `aria-controls` toggles the matching `.vf-mega-menu` (see top-navigation.js).
 */
.vf-top-navigation {
  --_gutter: var(--vf-space-6);
  container: vf-top-navigation / inline-size;
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  border-bottom: 1px solid var(--vf-color-border-subtle-dark);
  color: var(--vf-color-text-on-dark);
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-body-sm);
}

.vf-top-navigation__secondary {
  display: flex;
  min-height: 25px;
  gap: var(--vf-space-4);
  align-items: center;
  padding-left: var(--_gutter);
  overflow-x: auto;
  background: var(--vf-color-surface-elevated-dark);
  scrollbar-width: none;
}
.vf-top-navigation__secondary-link {
  flex-shrink: 0;
  padding: var(--vf-space-1) 0;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
  opacity: var(--vf-opacity-50);
  transition: opacity var(--vf-transition);
}
.vf-top-navigation__secondary-link:hover,
.vf-top-navigation__secondary-link[aria-current="page"] {
  opacity: 1;
}

.vf-top-navigation__bar {
  display: flex;
  gap: var(--vf-space-5);
  align-items: center;
  padding: var(--vf-space-3) var(--_gutter);
  background: var(--vf-color-surface-dark);
}
.vf-top-navigation__logo {
  display: block;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: var(--vf-radius-full);
}
.vf-top-navigation__logo img {
  display: block;
  width: 100%;
  height: 100%;
}
.vf-top-navigation__links {
  display: flex;
  flex: 1 1 0;
  gap: var(--vf-space-2);
  align-items: center;
  min-width: 0;
}
.vf-top-navigation__link {
  display: inline-flex;
  flex-shrink: 0;
  gap: var(--vf-space-1);
  align-items: center;
  margin: 0;
  padding: var(--vf-space-1) var(--vf-space-2);
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}
.vf-top-navigation__arrow {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHZpZXdCb3g9IjAgMCAxNCAxNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNyA5Ljc5OTc5QzYuNTkxNjcgOS43OTk3OSA2LjE4MzMzIDkuNjQyMjkgNS44NzQxNyA5LjMzMzEyTDIuMDcwODQgNS41Mjk4MkMxLjkwMTY4IDUuMzYwNjUgMS45MDE2OCA1LjA4MDY1IDIuMDcwODQgNC45MTE0OEMyLjI0MDAxIDQuNzQyMzIgMi41MjAwMSA0Ljc0MjMyIDIuNjg5MTggNC45MTE0OEw2LjQ5MjUgOC43MTQ3OUM2Ljc3MjUgOC45OTQ3OSA3LjIyNzUgOC45OTQ3OSA3LjUwNzUgOC43MTQ3OUwxMS4zMTA4IDQuOTExNDhDMTEuNDggNC43NDIzMiAxMS43NiA0Ljc0MjMyIDExLjkyOTIgNC45MTE0OEMxMi4wOTgzIDUuMDgwNjUgMTIuMDk4MyA1LjM2MDY1IDExLjkyOTIgNS41Mjk4Mkw4LjEyNTgzIDkuMzMzMTJDNy44MTY2NyA5LjY0MjI5IDcuNDA4MzMgOS43OTk3OSA3IDkuNzk5NzlaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==") center / contain no-repeat;
  mask: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHZpZXdCb3g9IjAgMCAxNCAxNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNyA5Ljc5OTc5QzYuNTkxNjcgOS43OTk3OSA2LjE4MzMzIDkuNjQyMjkgNS44NzQxNyA5LjMzMzEyTDIuMDcwODQgNS41Mjk4MkMxLjkwMTY4IDUuMzYwNjUgMS45MDE2OCA1LjA4MDY1IDIuMDcwODQgNC45MTE0OEMyLjI0MDAxIDQuNzQyMzIgMi41MjAwMSA0Ljc0MjMyIDIuNjg5MTggNC45MTE0OEw2LjQ5MjUgOC43MTQ3OUM2Ljc3MjUgOC45OTQ3OSA3LjIyNzUgOC45OTQ3OSA3LjUwNzUgOC43MTQ3OUwxMS4zMTA4IDQuOTExNDhDMTEuNDggNC43NDIzMiAxMS43NiA0Ljc0MjMyIDExLjkyOTIgNC45MTE0OEMxMi4wOTgzIDUuMDgwNjUgMTIuMDk4MyA1LjM2MDY1IDExLjkyOTIgNS41Mjk4Mkw4LjEyNTgzIDkuMzMzMTJDNy44MTY2NyA5LjY0MjI5IDcuNDA4MzMgOS43OTk3OSA3IDkuNzk5NzlaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==") center / contain no-repeat;
  transition: transform var(--vf-transition);
}
.vf-top-navigation__link[aria-expanded="true"] .vf-top-navigation__arrow {
  transform: rotate(180deg);
}

.vf-top-navigation__actions {
  display: flex;
  flex-shrink: 0;
  gap: var(--vf-space-4);
  align-items: center;
  margin-left: auto;
}
.vf-top-navigation__tools {
  display: flex;
  gap: var(--vf-space-1);
  align-items: center;
}
.vf-top-navigation__tools .vf-icon-button {
  position: relative;
}
.vf-top-navigation__notification {
  position: absolute;
  top: 8px;
  right: 7px;
  box-sizing: border-box;
  width: 8px;
  height: 8px;
  border: 1px solid var(--vf-color-surface-elevated-dark);
  border-radius: var(--vf-radius-full);
  background: var(--vf-color-primary);
}
.vf-top-navigation__avatar {
  display: block;
  width: 40px;
  height: 40px;
  padding: 0;
  overflow: clip;
  border: 0;
  border-radius: var(--vf-radius-lg);
  background: var(--vf-color-neutral-700);
  cursor: pointer;
}
.vf-top-navigation__avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Language switch in the "no navlinks" variant */
.vf-top-navigation__language.vf-segmented-tabs {
  --_tab-selected-bg: var(--vf-color-neutral-600);
  --_tab-color: var(--vf-color-text-on-dark);
  border-radius: var(--vf-radius-full);
}
.vf-top-navigation__language .vf-segmented-tabs__tab {
  height: 32px;
  border-radius: var(--vf-radius-full);
}

.vf-top-navigation__breadcrumbs {
  display: flex;
  box-sizing: border-box;
  min-height: 33px;
  flex-wrap: wrap;
  gap: var(--vf-space-1);
  align-items: center;
  padding: var(--vf-space-2) var(--_gutter);
  background: var(--vf-color-surface-elevated-dark);
}
.vf-top-navigation__breadcrumb {
  display: inline-flex;
  gap: var(--vf-space-1);
  align-items: center;
  color: var(--vf-color-neutral-400);
  text-decoration: none;
  white-space: nowrap;
}
.vf-top-navigation__breadcrumb::after {
  content: "";
  width: 12px;
  height: 12px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOC45MTAxIDIwLjY2OTVDOC43MjAxIDIwLjY2OTUgOC41MzAxIDIwLjU5OTUgOC4zODAxIDIwLjQ0OTVDOC4wOTAxIDIwLjE1OTUgOC4wOTAxIDE5LjY3OTUgOC4zODAxIDE5LjM4OTVMMTQuOTAwMSAxMi44Njk1QzE1LjM4MDEgMTIuMzg5NSAxNS4zODAxIDExLjYwOTUgMTQuOTAwMSAxMS4xMjk1TDguMzgwMSA0LjYwOTUzQzguMDkwMSA0LjMxOTUzIDguMDkwMSAzLjgzOTUzIDguMzgwMSAzLjU0OTUzQzguNjcwMSAzLjI1OTUzIDkuMTUwMSAzLjI1OTUzIDkuNDQwMSAzLjU0OTUzTDE1Ljk2MDEgMTAuMDY5NUMxNi40NzAxIDEwLjU3OTUgMTYuNzYwMSAxMS4yNjk1IDE2Ljc2MDEgMTEuOTk5NUMxNi43NjAxIDEyLjcyOTUgMTYuNDgwMSAxMy40MTk1IDE1Ljk2MDEgMTMuOTI5NUw5LjQ0MDEgMjAuNDQ5NUM5LjI5MDEgMjAuNTg5NSA5LjEwMDEgMjAuNjY5NSA4LjkxMDEgMjAuNjY5NVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K") center / contain no-repeat;
  mask: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOC45MTAxIDIwLjY2OTVDOC43MjAxIDIwLjY2OTUgOC41MzAxIDIwLjU5OTUgOC4zODAxIDIwLjQ0OTVDOC4wOTAxIDIwLjE1OTUgOC4wOTAxIDE5LjY3OTUgOC4zODAxIDE5LjM4OTVMMTQuOTAwMSAxMi44Njk1QzE1LjM4MDEgMTIuMzg5NSAxNS4zODAxIDExLjYwOTUgMTQuOTAwMSAxMS4xMjk1TDguMzgwMSA0LjYwOTUzQzguMDkwMSA0LjMxOTUzIDguMDkwMSAzLjgzOTUzIDguMzgwMSAzLjU0OTUzQzguNjcwMSAzLjI1OTUzIDkuMTUwMSAzLjI1OTUzIDkuNDQwMSAzLjU0OTUzTDE1Ljk2MDEgMTAuMDY5NUMxNi40NzAxIDEwLjU3OTUgMTYuNzYwMSAxMS4yNjk1IDE2Ljc2MDEgMTEuOTk5NUMxNi43NjAxIDEyLjcyOTUgMTYuNDgwMSAxMy40MTk1IDE1Ljk2MDEgMTMuOTI5NUw5LjQ0MDEgMjAuNDQ5NUM5LjI5MDEgMjAuNTg5NSA5LjEwMDEgMjAuNjY5NSA4LjkxMDEgMjAuNjY5NVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K") center / contain no-repeat;
}
.vf-top-navigation__breadcrumb:hover {
  color: var(--vf-color-text-on-dark);
}
.vf-top-navigation__breadcrumb[aria-current="page"] {
  color: var(--vf-color-text-on-dark);
}
.vf-top-navigation__breadcrumb[aria-current="page"]::after {
  content: none;
}

.vf-top-navigation > .vf-mega-menu {
  position: absolute;
  top: calc(100% + 1px + var(--vf-space-2));
  right: var(--_gutter);
  left: var(--_gutter);
  z-index: 10;
  width: auto;
  animation: vf-top-navigation-open var(--vf-transition);
}
@keyframes vf-top-navigation-open {
  from {
    opacity: 0;
    transform: translateY(calc(-1 * var(--vf-space-2)));
  }
}

.vf-top-navigation__secondary-link:focus-visible,
.vf-top-navigation__logo:focus-visible,
.vf-top-navigation__link:focus-visible,
.vf-top-navigation__avatar:focus-visible,
.vf-top-navigation__breadcrumb:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: -3px;
}

@container vf-top-navigation (max-width: 820px) {
  .vf-top-navigation > * {
    --_gutter: var(--vf-space-4);
  }
  .vf-top-navigation__bar {
    flex-wrap: wrap;
    gap: var(--vf-space-3);
  }
  .vf-top-navigation__links {
    flex-basis: 100%;
    order: 1;
    overflow-x: auto;
    scrollbar-width: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vf-top-navigation > .vf-mega-menu {
    animation: none;
  }
}

/* packages/components/src/components/button/button.css */
/*
 * Button — Figma "button" component set.
 * variant: primary | secondary | transparent | tertiary | destructive
 * size:    sm (32) | md (40, default) | lg (48) | xl (64)
 * state:   default | hover | pressed | disabled
 * Hover / pressed are a dark overlay painted over the variant background.
 */
.vf-button {
  --_bg: transparent;
  --_color: var(--vf-color-neutral-900);
  --_border: transparent;
  --_overlay: transparent;
  --_overlay-hover: var(--vf-button-overlay-hover);
  --_overlay-pressed: var(--vf-button-overlay-pressed);
  --_height: 40px;
  --_pad-x: var(--vf-space-4);
  --_radius: var(--vf-radius-lg);
  --_font-size: var(--vf-font-size-md);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--vf-space-1);
  min-height: var(--_height);
  padding: 0 var(--_pad-x);
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  background-color: var(--_bg);
  background-image: linear-gradient(var(--_overlay), var(--_overlay));
  color: var(--_color);
  font-family: var(--vf-font-family);
  font-size: var(--_font-size);
  font-weight: var(--vf-font-weight-semibold);
  line-height: var(--vf-line-height-tight);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  overflow: clip;
  transition: background-color var(--vf-transition), background-image var(--vf-transition),
    color var(--vf-transition), border-color var(--vf-transition);
}

.vf-button:hover,
.vf-button.is-hover {
  --_overlay: var(--_overlay-hover);
}
.vf-button:active,
.vf-button.is-pressed {
  --_overlay: var(--_overlay-pressed);
}

.vf-button:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: 2px;
}

/* Icons (optional, 18px, inherit the label color) */
.vf-button__icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4IiBmaWxsPSJub25lIj48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0LjcyIDAuODYpIiBkPSJNMC42NDMxMjUgMTYuMjgwNkMwLjQ3ODEyNSAxNi4yODA2IDAuMzEzMTI1IDE2LjIyMDYgMC4xODU2MjUgMTYuMDkzMUMtMC4wNjE4NzUgMTUuODQ1NiAtMC4wNjE4NzUgMTUuNDMzMSAwLjE4NTYyNSAxNS4xODU2TDcuMjM1NjQgOC4xMzU2TDAuMTkzMTI1IDEuMDkzMTJDLTAuMDU0Mzc0OCAwLjg0NTYyNSAtMC4wNTQzNzQ4IDAuNDMzMTI1IDAuMTkzMTI1IDAuMTg1NjI1QzAuNDQ4MTI1IC0wLjA2MTg3NSAwLjg1MzEyNSAtMC4wNjE4NzUgMS4xMDA2MyAwLjE4NTYyNUw4LjE5NTY0IDcuMjgwNkM4LjMwMDY0IDcuMzc4MSA4LjM5ODE0IDcuNTEzMDkgOC40NTgxNCA3LjY2MzA5QzguNTI1NjQgNy44MTMwOSA4LjU1NTY0IDcuOTcwNTkgOC41NTU2NCA4LjEzNTZDOC41NTU2NCA4LjMwMDYgOC41MTgxNCA4LjQ2NTYgOC40NTgxNCA4LjYxNTU5QzguMzk4MTQgOC43NTgwOSA4LjMwMDY0IDguODkzMSA4LjE4MDY0IDkuMDA1NTlMMS4xMDA2MyAxNi4wODU2QzAuOTczMTI1IDE2LjIxMzEgMC44MDgxMjUgMTYuMjczMSAwLjY0MzEyNSAxNi4yNzMxVjE2LjI4MDZaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==") center / contain no-repeat;
  mask: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgdmlld0JveD0iMCAwIDE4IDE4IiBmaWxsPSJub25lIj48cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0LjcyIDAuODYpIiBkPSJNMC42NDMxMjUgMTYuMjgwNkMwLjQ3ODEyNSAxNi4yODA2IDAuMzEzMTI1IDE2LjIyMDYgMC4xODU2MjUgMTYuMDkzMUMtMC4wNjE4NzUgMTUuODQ1NiAtMC4wNjE4NzUgMTUuNDMzMSAwLjE4NTYyNSAxNS4xODU2TDcuMjM1NjQgOC4xMzU2TDAuMTkzMTI1IDEuMDkzMTJDLTAuMDU0Mzc0OCAwLjg0NTYyNSAtMC4wNTQzNzQ4IDAuNDMzMTI1IDAuMTkzMTI1IDAuMTg1NjI1QzAuNDQ4MTI1IC0wLjA2MTg3NSAwLjg1MzEyNSAtMC4wNjE4NzUgMS4xMDA2MyAwLjE4NTYyNUw4LjE5NTY0IDcuMjgwNkM4LjMwMDY0IDcuMzc4MSA4LjM5ODE0IDcuNTEzMDkgOC40NTgxNCA3LjY2MzA5QzguNTI1NjQgNy44MTMwOSA4LjU1NTY0IDcuOTcwNTkgOC41NTU2NCA4LjEzNTZDOC41NTU2NCA4LjMwMDYgOC41MTgxNCA4LjQ2NTYgOC40NTgxNCA4LjYxNTU5QzguMzk4MTQgOC43NTgwOSA4LjMwMDY0IDguODkzMSA4LjE4MDY0IDkuMDA1NTlMMS4xMDA2MyAxNi4wODU2QzAuOTczMTI1IDE2LjIxMzEgMC44MDgxMjUgMTYuMjczMSAwLjY0MzEyNSAxNi4yNzMxVjE2LjI4MDZaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==") center / contain no-repeat;
}
.vf-button__icon--left {
  transform: scaleX(-1);
}

/* Variants */
.vf-button--primary {
  --_bg: var(--vf-color-primary);
  --_color: var(--vf-color-on-primary);
}

.vf-button--secondary {
  --_bg: var(--vf-color-neutral-100);
  --_border: var(--vf-color-neutral-200);
  --_color: var(--vf-color-neutral-900);
}
.vf-button--secondary:hover,
.vf-button--secondary:active,
.vf-button--secondary.is-hover,
.vf-button--secondary.is-pressed {
  --_border: transparent;
}
/* Secondary on a dark surface (as used in the landing-page sections). */
.vf-button--secondary.vf-button--on-dark {
  --_bg: var(--vf-button-secondary-dark-bg);
  --_border: var(--vf-button-secondary-dark-border);
  --_color: var(--vf-color-text-on-dark);
  --_overlay-hover: rgb(255 255 255 / 0.08);
  --_overlay-pressed: rgb(255 255 255 / 0.12);
}

.vf-button--transparent {
  --_bg: var(--vf-button-transparent-bg);
  --_border: var(--vf-button-transparent-border);
  --_color: var(--vf-color-on-primary);
  --_overlay-hover: transparent;
  --_overlay-pressed: transparent;
  -webkit-backdrop-filter: blur(var(--vf-button-blur));
  backdrop-filter: blur(var(--vf-button-blur));
}

.vf-button--tertiary {
  --_border: var(--vf-color-neutral-300);
  --_color: var(--vf-color-neutral-900);
}

/* Tertiary on a dark surface (e.g. "Cancel" in the bottom drawer footer). */
.vf-button--tertiary.vf-button--on-dark {
  --_border: var(--vf-button-secondary-dark-border);
  --_color: var(--vf-color-text-on-dark);
  --_overlay-hover: rgb(255 255 255 / 0.08);
  --_overlay-pressed: rgb(255 255 255 / 0.12);
  font-weight: var(--vf-font-weight-medium);
}

.vf-button--destructive {
  --_bg: var(--vf-button-destructive-bg);
  --_color: var(--vf-color-danger);
  --_overlay-hover: var(--vf-button-destructive-hover);
  --_overlay-pressed: var(--vf-button-destructive-pressed);
}

/* Sizes */
.vf-button--sm {
  --_height: 32px;
  --_pad-x: var(--vf-space-3);
  --_radius: var(--vf-radius-button-sm);
  --_font-size: var(--vf-font-size-sm);
}
.vf-button--lg {
  --_height: 48px;
  --_pad-x: var(--vf-space-5);
  --_radius: var(--vf-radius-xl);
}
.vf-button--xl {
  --_height: 64px;
  --_pad-x: var(--vf-space-6);
  --_radius: var(--vf-radius-xl);
}

.vf-button--block {
  display: flex;
  width: 100%;
}

/* Disabled */
.vf-button:disabled,
.vf-button[aria-disabled="true"] {
  --_bg: var(--vf-color-neutral-200);
  --_color: var(--vf-color-neutral-500);
  --_border: transparent;
  --_overlay: transparent;
  cursor: not-allowed;
  pointer-events: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.vf-button--transparent:disabled,
.vf-button--transparent[aria-disabled="true"] {
  --_bg: var(--vf-button-transparent-bg);
}

/* Microphone icon (swap for the arrow icon) */
.vf-button__icon--microphone {
  -webkit-mask-image: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOSAxMi4xODc1QzcuMDM1IDEyLjE4NzUgNS40Mzc1IDEwLjU5IDUuNDM3NSA4LjYyNVY0LjVDNS40Mzc1IDIuNTM1IDcuMDM1LjkzNzUgOSAuOTM3NVMxMi41NjI1IDIuNTM1IDEyLjU2MjUgNC41djQuMTI1YzAgMS45NjUtMS41OTc1IDMuNTYyNS0zLjU2MjUgMy41NjI1Wk05IDIuMDYyNWMtMS4zNDI1IDAtMi40Mzc1IDEuMDk1LTIuNDM3NSAyLjQzNzV2NC4xMjVjMCAxLjM0MjUgMS4wOTUgMi40Mzc1IDIuNDM3NSAyLjQzNzVzMi40Mzc1LTEuMDk1IDIuNDM3NS0yLjQzNzVWNC41YzAtMS4zNDI1LTEuMDk1LTIuNDM3NS0yLjQzNzUtMi40Mzc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik05IDE0LjgxMzNjLTMuNDcyNSAwLTYuMy0yLjgyNzUtNi4zLTYuM1Y3LjIzODNjMC0uMzA3NS4yNTUtLjU2MjUuNTYyNS0uNTYyNXMuNTYyNS4yNTUuNTYyNS41NjI1djEuMjc1YzAgMi44NSAyLjMyNSA1LjE3NSA1LjE3NSA1LjE3NXM1LjE3NS0yLjMyNSA1LjE3NS01LjE3NVY3LjIzODNjMC0uMzA3NS4yNTUtLjU2MjUuNTYyNS0uNTYyNXMuNTYyNS4yNTUuNTYyNS41NjI1djEuMjc1YzAgMy40NzI1LTIuODI3NSA2LjMtNi4zIDYuM1oiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNOSAxNy4wNjI1YS41NjI1LjU2MjUgMCAwIDEtLjU2MjUtLjU2MjV2LTIuMjVhLjU2MjUuNTYyNSAwIDAgMSAxLjEyNSAwdjIuMjVBLjU2MjUuNTYyNSAwIDAgMSA5IDE3LjA2MjVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==");
  mask-image: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOSAxMi4xODc1QzcuMDM1IDEyLjE4NzUgNS40Mzc1IDEwLjU5IDUuNDM3NSA4LjYyNVY0LjVDNS40Mzc1IDIuNTM1IDcuMDM1LjkzNzUgOSAuOTM3NVMxMi41NjI1IDIuNTM1IDEyLjU2MjUgNC41djQuMTI1YzAgMS45NjUtMS41OTc1IDMuNTYyNS0zLjU2MjUgMy41NjI1Wk05IDIuMDYyNWMtMS4zNDI1IDAtMi40Mzc1IDEuMDk1LTIuNDM3NSAyLjQzNzV2NC4xMjVjMCAxLjM0MjUgMS4wOTUgMi40Mzc1IDIuNDM3NSAyLjQzNzVzMi40Mzc1LTEuMDk1IDIuNDM3NS0yLjQzNzVWNC41YzAtMS4zNDI1LTEuMDk1LTIuNDM3NS0yLjQzNzUtMi40Mzc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik05IDE0LjgxMzNjLTMuNDcyNSAwLTYuMy0yLjgyNzUtNi4zLTYuM1Y3LjIzODNjMC0uMzA3NS4yNTUtLjU2MjUuNTYyNS0uNTYyNXMuNTYyNS4yNTUuNTYyNS41NjI1djEuMjc1YzAgMi44NSAyLjMyNSA1LjE3NSA1LjE3NSA1LjE3NXM1LjE3NS0yLjMyNSA1LjE3NS01LjE3NVY3LjIzODNjMC0uMzA3NS4yNTUtLjU2MjUuNTYyNS0uNTYyNXMuNTYyNS4yNTUuNTYyNS41NjI1djEuMjc1YzAgMy40NzI1LTIuODI3NSA2LjMtNi4zIDYuM1oiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNOSAxNy4wNjI1YS41NjI1LjU2MjUgMCAwIDEtLjU2MjUtLjU2MjV2LTIuMjVhLjU2MjUuNTYyNSAwIDAgMSAxLjEyNSAwdjIuMjVBLjU2MjUuNTYyNSAwIDAgMSA5IDE3LjA2MjVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==");
  transform: none;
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

/* packages/components/src/components/segmented-tabs/segmented-tabs.css */
/*
 * Segmented tabs — Figma "web / segmentedTabs" (+ "_webSegmentedControl_base").
 * Variants: number of tabs (2–10, driven by markup); each tab is selected yes/no.
 * `vf-segmented-tabs--on-dark` is the dark-surface mode used on the landing page.
 */
.vf-segmented-tabs {
  --_bg: var(--vf-color-neutral-200);
  --_tab-selected-bg: var(--vf-color-neutral-25);
  --_tab-selected-color: var(--vf-color-neutral-900);
  --_tab-color: var(--vf-color-neutral-600);

  display: inline-flex;
  align-items: center;
  gap: var(--vf-space-1);
  max-width: 100%;
  padding: var(--vf-space-1);
  overflow-x: auto;
  border-radius: var(--vf-radius-lg);
  background: var(--_bg);
  font-family: var(--vf-font-family);
}

.vf-segmented-tabs--on-dark {
  --_bg: var(--vf-color-neutral-700);
  --_tab-selected-bg: var(--vf-color-surface-dark);
  --_tab-selected-color: var(--vf-color-text-on-dark);
  --_tab-color: var(--vf-color-neutral-400);
}

.vf-segmented-tabs__tab {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: var(--vf-space-2);
  height: 36px;
  padding: 0 var(--vf-space-3);
  border: 0;
  border-radius: var(--vf-radius-button-sm);
  background: transparent;
  color: var(--_tab-color);
  font-family: inherit;
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-tight);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--vf-transition), color var(--vf-transition);
}

.vf-segmented-tabs__tab[aria-selected="true"] {
  background: var(--_tab-selected-bg);
  color: var(--_tab-selected-color);
}

.vf-segmented-tabs__tab:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: 2px;
}

/* show icon: 14px glyph before the label, set with --vf-segmented-tabs-icon (follows the tab text colour) */
.vf-segmented-tabs__icon {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  background-color: currentColor;
  -webkit-mask: var(--vf-segmented-tabs-icon) center / contain no-repeat;
  mask: var(--vf-segmented-tabs-icon) center / contain no-repeat;
}

/* packages/components/src/components/mega-menu/mega-menu.css */
/*
 * Mega menu — Figma "web / megaMenu" with "web / navMenuItem" and "_webPattern / megaMenuPromoCard".
 * Markup: __primary > __item* (level-1-menu, optional), __content > (__secondary > __item*, __promo).
 * Item: __item > (__icon, __text > (__title, __description)).
 *   state: default | hover | selected (`aria-expanded="true"`).
 *   `__icon` uses --vf-mega-menu-icon and, when selected, --vf-mega-menu-icon-active.
 * A primary item with `aria-controls` shows the matching `__secondary` panel (see mega-menu.js).
 */
.vf-mega-menu {
  container: vf-mega-menu / inline-size;
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  box-sizing: border-box;
  width: 100%;
  overflow: clip;
  border-radius: var(--vf-radius-2xl);
  background: var(--vf-color-surface-elevated-dark);
  box-shadow: var(--vf-shadow-menu);
  color: var(--vf-color-text-on-dark);
  font-family: var(--vf-font-family);
}
.vf-mega-menu[hidden],
.vf-mega-menu__secondary[hidden] {
  display: none;
}

.vf-mega-menu__primary {
  display: flex;
  flex: 0 0 292px;
  flex-direction: column;
  gap: var(--vf-space-2);
  box-sizing: border-box;
  padding: var(--vf-space-4);
  background: var(--vf-color-surface-raised-dark);
}
.vf-mega-menu__content {
  display: flex;
  flex: 1 1 0;
  gap: var(--vf-space-4);
  align-items: flex-start;
  box-sizing: border-box;
  min-width: 0;
  padding: var(--vf-space-4);
}
.vf-mega-menu__secondary {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: var(--vf-space-0-5);
  min-width: 0;
}

.vf-mega-menu__item {
  display: flex;
  flex-shrink: 0;
  gap: var(--vf-space-3);
  align-items: flex-start;
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: var(--vf-space-3);
  border: 0;
  border-radius: var(--vf-radius-xl);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--vf-transition);
}
.vf-mega-menu__item:hover,
.vf-mega-menu__item[aria-expanded="true"] {
  background: var(--vf-color-neutral-850);
}
.vf-mega-menu__item:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: -3px;
}
.vf-mega-menu__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  background-color: currentColor;
  -webkit-mask: var(--vf-mega-menu-icon) center / contain no-repeat;
  mask: var(--vf-mega-menu-icon) center / contain no-repeat;
}
.vf-mega-menu__item[aria-expanded="true"] .vf-mega-menu__icon {
  -webkit-mask-image: var(--vf-mega-menu-icon-active, var(--vf-mega-menu-icon));
  mask-image: var(--vf-mega-menu-icon-active, var(--vf-mega-menu-icon));
}
.vf-mega-menu__text {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: var(--vf-space-1);
  min-width: 0;
}
.vf-mega-menu__title {
  min-height: 19px;
  font-size: var(--vf-font-size-md);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-link);
}
.vf-mega-menu__description {
  /* Fixed two-line box; longer copy overflows into the item padding, as in Figma. */
  height: 33px;
  color: var(--vf-color-neutral-400);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-regular);
  line-height: var(--vf-line-height-body-sm);
}

/* Promo card */
.vf-mega-menu__promo {
  position: relative;
  flex: 0 0 349px;
  height: 367px;
  overflow: clip;
  border-radius: var(--vf-radius-xl);
  color: var(--vf-color-white);
}
.vf-mega-menu__promo-image {
  position: absolute;
  top: -30.02%;
  left: -7.89%;
  width: 116.22%;
  height: 138.15%;
  max-width: none;
}
.vf-mega-menu__promo-content {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: var(--vf-space-3);
  padding: var(--vf-space-4);
  border-radius: var(--vf-radius-xl);
  background: var(--vf-color-black-alpha-70);
  -webkit-backdrop-filter: blur(var(--vf-blur-overlay));
  backdrop-filter: blur(var(--vf-blur-overlay));
}
.vf-mega-menu__promo-title {
  min-height: 19px;
  margin: 0;
  font-size: var(--vf-font-size-md);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-link);
}
.vf-mega-menu__promo-description {
  min-height: 81px;
  margin: 0;
  opacity: var(--vf-opacity-80);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-regular);
  line-height: var(--vf-line-height-body-sm);
}

@container vf-mega-menu (max-width: 1100px) {
  .vf-mega-menu__primary {
    flex-basis: 240px;
  }
  .vf-mega-menu__promo {
    flex-basis: 280px;
  }
  .vf-mega-menu__promo-image {
    object-fit: cover;
  }
  .vf-mega-menu__description {
    height: auto;
    min-height: 33px;
  }
}
@container vf-mega-menu (max-width: 820px) {
  .vf-mega-menu__promo {
    display: none;
  }
}
@container vf-mega-menu (max-width: 560px) {
  .vf-mega-menu__primary,
  .vf-mega-menu__content {
    flex-basis: 100%;
  }
}
</style>

<div class="vf-root">
	<div>
		<header class="vf-top-navigation">
			<nav class="vf-top-navigation__secondary" aria-label="Secondary">
				<#list VfTopNavigationSecondaryLink.getSiblings() as VfTopNavigationSecondaryLink>
					<a class="vf-top-navigation__secondary-link" href="#">${VfTopNavigationSecondaryLink.getData()}</a>
				</#list>
			</nav>
			<div class="vf-top-navigation__bar">
				<a class="vf-top-navigation__logo" href="#">
					<img src="${Img.getData()}" alt="Vodafone" width="32" height="32">
				</a>
				<#noparse><nav class="vf-top-navigation__links" aria-label="Main"><button type="button" class="vf-top-navigation__link" aria-controls="top-navigation-menu-0" aria-expanded="false">Mobile & Connectivity<span class="vf-top-navigation__arrow" aria-hidden="true"></span></button><button type="button" class="vf-top-navigation__link" aria-controls="top-navigation-menu-1" aria-expanded="false">Digital Solutions<span class="vf-top-navigation__arrow" aria-hidden="true"></span></button><button type="button" class="vf-top-navigation__link" aria-controls="top-navigation-menu-2" aria-expanded="false">Business Benefits</button></nav></#noparse>
				<div class="vf-top-navigation__actions">
					<div class="vf-top-navigation__tools">
						<button type="button" class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" aria-label="Toggle theme">
							<span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAuMzgzMiAxOC45NTg0QzEwLjI0MTUgMTguOTU4NCAxMC4wOTk5IDE4Ljk1ODQgOS45NTgyMSAxOC45NTAxQzUuMjkxNTggMTguNzQxOCAxLjM5MTU4IDE0Ljk4MzQgMS4wNjY1OCAxMC40MDAxQzAuNzgzMjQ4IDYuNDY2NzYgMy4wNTgyNSAyLjc5MTc2IDYuNzI0OTIgMS4yNTAwOUM3Ljc2NjU4IDAuODE2NzY0IDguMzE2NTggMS4xNTAwOSA4LjU0OTg3IDEuMzkxNzZDOC43ODMyMSAxLjYyNTA5IDkuMTA4MjEgMi4xNjY3NiA4LjY3NDg3IDMuMTU4NDNDOC4yOTE1OCA0LjA0MTc2IDguMDk5OTIgNC45ODM0MyA4LjEwODI1IDUuOTUwMDlDOC4xMjQ5MiA5LjY0MTc1IDExLjE5MTUgMTIuNzc1MSAxNC45MzMyIDEyLjkyNTFDMTUuNDc0OSAxMi45NTAxIDE2LjAwODIgMTIuOTA4NCAxNi41MjQ5IDEyLjgxNjhDMTcuNjI0OSAxMi42MTY4IDE4LjA4MzIgMTMuMDU4NCAxOC4yNTgyIDEzLjM0MThDMTguNDMzMiAxMy42MjUxIDE4LjYzMzIgMTQuMjMzNCAxNy45NjY1IDE1LjEzMzRDMTYuMTk5OSAxNy41NTAxIDEzLjM5MTUgMTguOTU4NCAxMC4zODMyIDE4Ljk1ODRaTTIuMzA4MjUgMTAuMzA4NEMyLjU5MTU4IDE0LjI3NTEgNS45NzQ5MiAxNy41MjUxIDEwLjAwODIgMTcuNzAwMUMxMi43NDk5IDE3LjgzMzQgMTUuMzQ5OSAxNi41ODM0IDE2Ljk0OTkgMTQuNDAwMUMxNy4wNzQ5IDE0LjIyNTEgMTcuMTMzMiAxNC4xMDAxIDE3LjE1ODIgMTQuMDMzNEMxNy4wODMyIDE0LjAyNTEgMTYuOTQ5OSAxNC4wMTY4IDE2Ljc0MTUgMTQuMDU4NEMxNi4xMzMyIDE0LjE2NjggMTUuNDk5OSAxNC4yMDg0IDE0Ljg3NDkgMTQuMTgzNEMxMC40NzQ5IDE0LjAwODQgNi44NzQ5MiAxMC4zMTY4IDYuODQ5OTIgNS45NjY3NkM2Ljg0OTkyIDQuODE2NzYgNy4wNzQ5MiAzLjcwODQzIDcuNTMzMjUgMi42NjY3NkM3LjYxNjU4IDIuNDgzNDMgNy42MzMyNSAyLjM1ODQzIDcuNjQxNTggMi4yOTE3NkM3LjU2NjU4IDIuMjkxNzYgNy40MzMyNSAyLjMwODQzIDcuMjE2NTggMi40MDAwOUM0LjA0MTU4IDMuNzMzNDMgMi4wNzQ5MiA2LjkxNjc2IDIuMzA4MjUgMTAuMzA4NFoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K')"></span>
						</button>
						<button type="button" class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" aria-label="Search">
							<span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS41ODMyOSAxOC4xMjVDNC44NzQ5NiAxOC4xMjUgMS4wNDE2MyAxNC4yOTE3IDEuMDQxNjMgOS41ODMzNUMxLjA0MTYzIDQuODc1MDIgNC44NzQ5NiAxLjA0MTY5IDkuNTgzMjkgMS4wNDE2OUMxNC4yOTE2IDEuMDQxNjkgMTguMTI1IDQuODc1MDIgMTguMTI1IDkuNTgzMzVDMTguMTI1IDE0LjI5MTcgMTQuMjkxNiAxOC4xMjUgOS41ODMyOSAxOC4xMjVaTTkuNTgzMjkgMi4yOTE2OUM1LjU1ODI5IDIuMjkxNjkgMi4yOTE2MyA1LjU2NjY5IDIuMjkxNjMgOS41ODMzNUMyLjI5MTYzIDEzLjYgNS41NTgyOSAxNi44NzUgOS41ODMyOSAxNi44NzVDMTMuNjA4MyAxNi44NzUgMTYuODc1IDEzLjYgMTYuODc1IDkuNTgzMzVDMTYuODc1IDUuNTY2NjkgMTMuNjA4MyAyLjI5MTY5IDkuNTgzMjkgMi4yOTE2OVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTguMzMzMyAxOC45NTgyQzE4LjE3NSAxOC45NTgyIDE4LjAxNjYgMTguODk5OSAxNy44OTE2IDE4Ljc3NDlMMTYuMjI1IDE3LjEwODJDMTUuOTgzMyAxNi44NjY2IDE1Ljk4MzMgMTYuNDY2NiAxNi4yMjUgMTYuMjI0OUMxNi40NjY2IDE1Ljk4MzIgMTYuODY2NiAxNS45ODMyIDE3LjEwODMgMTYuMjI0OUwxOC43NzUgMTcuODkxNkMxOS4wMTY2IDE4LjEzMzIgMTkuMDE2NiAxOC41MzMyIDE4Ljc3NSAxOC43NzQ5QzE4LjY1IDE4Ljg5OTkgMTguNDkxNiAxOC45NTgyIDE4LjMzMzMgMTguOTU4MloiIGZpbGw9IiMwMDAiLz48L3N2Zz4K')"></span>
						</button>
						<button type="button" class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" aria-label="Cart">
							<span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUuMTU4MyAxNC43OTE3SDYuMjgzMjhDNS40NTgyOCAxNC43OTE3IDQuNjY2NjIgMTQuNDQxNyA0LjEwODI4IDEzLjgzMzRDMy41NDk5NSAxMy4yMjUgMy4yNjY2MyAxMi40MDg0IDMuMzMzMjkgMTEuNTgzNEw0LjAyNDk2IDMuMjgzMzVDNC4wNDk5NiAzLjAyNTAyIDMuOTU4MjggMi43NzUwMyAzLjc4MzI4IDIuNTgzMzZDMy42MDgyOCAyLjM5MTcgMy4zNjY2MyAyLjI5MTY5IDMuMTA4MjkgMi4yOTE2OUgxLjY2NjYzQzEuMzI0OTYgMi4yOTE2OSAxLjA0MTYzIDIuMDA4MzUgMS4wNDE2MyAxLjY2NjY5QzEuMDQxNjMgMS4zMjUwMiAxLjMyNDk2IDEuMDQxNjkgMS42NjY2MyAxLjA0MTY5SDMuMTE2NjNDMy43MjQ5NyAxLjA0MTY5IDQuMjk5OTUgMS4zMDAwMiA0LjcwODI4IDEuNzQxNjlDNC45MzMyOCAxLjk5MTY5IDUuMDk5OTYgMi4yODMzNSA1LjE5MTYzIDIuNjA4MzVIMTUuNkMxNi40NDE2IDIuNjA4MzUgMTcuMjE2NiAyLjk0MTY5IDE3Ljc4MzMgMy41NDE2OUMxOC4zNDE2IDQuMTUwMDIgMTguNjI1IDQuOTQxNjkgMTguNTU4MyA1Ljc4MzM1TDE4LjEwODMgMTIuMDMzNEMxOC4wMTY2IDEzLjU1ODQgMTYuNjgzMyAxNC43OTE3IDE1LjE1ODMgMTQuNzkxN1pNNS4yMzMyOSAzLjg1MDAyTDQuNTgzMjkgMTEuNjgzNEM0LjU0MTYzIDEyLjE2NjcgNC42OTk5NiAxMi42MjUgNS4wMjQ5NiAxMi45ODM0QzUuMzQ5OTYgMTMuMzQxNyA1Ljc5OTk1IDEzLjUzMzQgNi4yODMyOCAxMy41MzM0SDE1LjE1ODNDMTYuMDI1IDEzLjUzMzQgMTYuODA4MyAxMi44IDE2Ljg3NSAxMS45MzM0TDE3LjMyNSA1LjY4MzM2QzE3LjM1ODMgNS4xOTE3IDE3LjIgNC43MjUwMyAxNi44NzUgNC4zODMzNkMxNi41NSA0LjAzMzM2IDE2LjEgMy44NDE2OCAxNS42MDgzIDMuODQxNjhINS4yMzMyOVYzLjg1MDAyWiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xMy41NDE3IDE4Ljk1ODNDMTIuNjI1IDE4Ljk1ODMgMTEuODc1IDE4LjIwODMgMTEuODc1IDE3LjI5MTdDMTEuODc1IDE2LjM3NSAxMi42MjUgMTUuNjI1IDEzLjU0MTcgMTUuNjI1QzE0LjQ1ODMgMTUuNjI1IDE1LjIwODMgMTYuMzc1IDE1LjIwODMgMTcuMjkxN0MxNS4yMDgzIDE4LjIwODMgMTQuNDU4MyAxOC45NTgzIDEzLjU0MTcgMTguOTU4M1pNMTMuNTQxNyAxNi44NzVDMTMuMzA4MyAxNi44NzUgMTMuMTI1IDE3LjA1ODMgMTMuMTI1IDE3LjI5MTdDMTMuMTI1IDE3LjUyNSAxMy4zMDgzIDE3LjcwODMgMTMuNTQxNyAxNy43MDgzQzEzLjc3NSAxNy43MDgzIDEzLjk1ODMgMTcuNTI1IDEzLjk1ODMgMTcuMjkxN0MxMy45NTgzIDE3LjA1ODMgMTMuNzc1IDE2Ljg3NSAxMy41NDE3IDE2Ljg3NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNNi44NzQ5MiAxOC45NTgzQzUuOTU4MjUgMTguOTU4MyA1LjIwODI1IDE4LjIwODMgNS4yMDgyNSAxNy4yOTE3QzUuMjA4MjUgMTYuMzc1IDUuOTU4MjUgMTUuNjI1IDYuODc0OTIgMTUuNjI1QzcuNzkxNTkgMTUuNjI1IDguNTQxNTkgMTYuMzc1IDguNTQxNTkgMTcuMjkxN0M4LjU0MTU5IDE4LjIwODMgNy43OTE1OSAxOC45NTgzIDYuODc0OTIgMTguOTU4M1pNNi44NzQ5MiAxNi44NzVDNi42NDE1OSAxNi44NzUgNi40NTgyNSAxNy4wNTgzIDYuNDU4MjUgMTcuMjkxN0M2LjQ1ODI1IDE3LjUyNSA2LjY0MTU5IDE3LjcwODMgNi44NzQ5MiAxNy43MDgzQzcuMTA4MjUgMTcuNzA4MyA3LjI5MTU5IDE3LjUyNSA3LjI5MTU5IDE3LjI5MTdDNy4yOTE1OSAxNy4wNTgzIDcuMTA4MjUgMTYuODc1IDYuODc0OTIgMTYuODc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNy41IDcuMjkxNjlINy41QzcuMTU4MzMgNy4yOTE2OSA2Ljg3NSA3LjAwODM1IDYuODc1IDYuNjY2NjlDNi44NzUgNi4zMjUwMiA3LjE1ODMzIDYuMDQxNjkgNy41IDYuMDQxNjlIMTcuNUMxNy44NDE3IDYuMDQxNjkgMTguMTI1IDYuMzI1MDIgMTguMTI1IDYuNjY2NjlDMTguMTI1IDcuMDA4MzUgMTcuODQxNyA3LjI5MTY5IDE3LjUgNy4yOTE2OVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K')"></span>
						</button>
					</div>
					<button type="button" class="vf-button vf-button--primary">${VfButtonPrimary.getData()}</button>
				</div>
			</div>
			<#noparse><nav class="vf-mega-menu" id="top-navigation-menu-0" aria-label="Mobile &amp; Connectivity" hidden><div class="vf-mega-menu__primary"><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-0-0" aria-expanded="true"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUuNSAyMi43NUg4LjVDNS42MSAyMi43NSAzLjI1IDIwLjQgMy4yNSAxNy41VjYuNUMzLjI1IDMuNiA1LjYxIDEuMjUgOC41IDEuMjVIMTUuNUMxOC4zOSAxLjI1IDIwLjc1IDMuNiAyMC43NSA2LjVWMTcuNUMyMC43NSAyMC40IDE4LjM5IDIyLjc1IDE1LjUgMjIuNzVaTTguNSAyLjc1QzYuNDMgMi43NSA0Ljc1IDQuNDMgNC43NSA2LjVWMTcuNUM0Ljc1IDE5LjU3IDYuNDMgMjEuMjUgOC41IDIxLjI1SDE1LjVDMTcuNTcgMjEuMjUgMTkuMjUgMTkuNTcgMTkuMjUgMTcuNVY2LjVDMTkuMjUgNC40MyAxNy41NyAyLjc1IDE1LjUgMi43NUg4LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE0IDYuNzVIMTBDOS41OSA2Ljc1IDkuMjUgNi40MSA5LjI1IDZDOS4yNSA1LjU5IDkuNTkgNS4yNSAxMCA1LjI1SDE0QzE0LjQxIDUuMjUgMTQuNzUgNS41OSAxNC43NSA2QzE0Ljc1IDYuNDEgMTQuNDEgNi43NSAxNCA2Ljc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xMiAxOS4yNUMxMS4zMSAxOS4yNSAxMC43NSAxOC42OSAxMC43NSAxOEMxMC43NSAxNy4zMSAxMS4zIDE2Ljc1IDEyIDE2Ljc1QzEyLjY5IDE2Ljc1IDEzLjI1IDE3LjMxIDEzLjI1IDE4QzEzLjI1IDE4LjY5IDEyLjcgMTkuMjUgMTIgMTkuMjVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg=='); --vf-mega-menu-icon-active: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUuNSAySDguNUM2LjAzIDIgNCA0LjAyIDQgNi41VjE3LjVDNCAxOS45NyA2LjAzIDIyIDguNSAyMkgxNS41QzE3Ljk4IDIyIDIwIDE5Ljk3IDIwIDE3LjVWNi41QzIwIDQuMDIgMTcuOTggMiAxNS41IDJaTTEyIDE5LjI1QzExLjMxIDE5LjI1IDEwLjc1IDE4LjY5IDEwLjc1IDE4QzEwLjc1IDE3LjMxIDExLjMgMTYuNzUgMTIgMTYuNzVDMTIuNjkgMTYuNzUgMTMuMjUgMTcuMzEgMTMuMjUgMThDMTMuMjUgMTguNjkgMTIuNyAxOS4yNSAxMiAxOS4yNVpNMTQgNi43NUgxMEM5LjU5IDYuNzUgOS4yNSA2LjQxIDkuMjUgNkM5LjI1IDUuNTkgOS41OSA1LjI1IDEwIDUuMjVIMTRDMTQuNDEgNS4yNSAxNC43NSA1LjU5IDE0Ljc1IDZDMTQuNzUgNi40MSAxNC40MSA2Ljc1IDE0IDYuNzVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Mobile Plans</span><span class="vf-mega-menu__description">Check out our mobile plans optimised for businesses</span></span></button><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-0-1" aria-expanded="false"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTEuOTk5OCAxMy4zMDA4QzExLjg2OTggMTMuMzAwOCAxMS43Mzk4IDEzLjI3MDkgMTEuNjE5OCAxMy4yMDA5TDIuNzg5ODUgOC4wOTA4OEMyLjQyOTg1IDcuODgwODggMi4zMDk4MyA3LjQyMDg1IDIuNTE5ODMgNy4wNjA4NUMyLjcyOTgzIDYuNzAwODUgMy4xNzk4MyA2LjU4MDgzIDMuNTQ5ODMgNi43OTA4M0wxMS45OTk4IDExLjY4MDhMMjAuMzk5OCA2LjgyMDg2QzIwLjc1OTggNi42MTA4NiAyMS4yMTk4IDYuNzQwODggMjEuNDI5OCA3LjA5MDg4QzIxLjYzOTggNy40NTA4OCAyMS41MDk4IDcuOTEwODUgMjEuMTU5OCA4LjEyMDg1TDEyLjM4OTkgMTMuMjAwOUMxMi4yNTk5IDEzLjI2MDkgMTIuMTI5OCAxMy4zMDA4IDExLjk5OTggMTMuMzAwOFoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTIgMjIuMzU5MUMxMS41OSAyMi4zNTkxIDExLjI1IDIyLjAxOTEgMTEuMjUgMjEuNjA5MVYxMi41MzkxQzExLjI1IDEyLjEyOTEgMTEuNTkgMTEuNzg5MSAxMiAxMS43ODkxQzEyLjQxIDExLjc4OTEgMTIuNzUgMTIuMTI5MSAxMi43NSAxMi41MzkxVjIxLjYwOTFDMTIuNzUgMjIuMDE5MSAxMi40MSAyMi4zNTkxIDEyIDIyLjM1OTFaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTEyLjAwMDEgMjIuNzVDMTEuMTIwMSAyMi43NSAxMC4yNTAxIDIyLjU2IDkuNTYwMTIgMjIuMThMNC4yMjAxMiAxOS4yMUMyLjc3MDEyIDE4LjQxIDEuNjQwMTQgMTYuNDggMS42NDAxNCAxNC44MlY5LjE2OTk4QzEuNjQwMTQgNy41MDk5OCAyLjc3MDEyIDUuNTkwMDIgNC4yMjAxMiA0Ljc4MDAyTDkuNTYwMTIgMS44MkMxMC45MzAxIDEuMDYgMTMuMDcwMSAxLjA2IDE0LjQ0MDEgMS44MkwxOS43ODAxIDQuNzg5OTdDMjEuMjMwMSA1LjU4OTk3IDIyLjM2MDEgNy41MTk5OSAyMi4zNjAxIDkuMTc5OTlWMTQuODNDMjIuMzYwMSAxNi40OSAyMS4yMzAxIDE4LjQxIDE5Ljc4MDEgMTkuMjJMMTQuNDQwMSAyMi4xOEMxMy43NTAxIDIyLjU2IDEyLjg4MDEgMjIuNzUgMTIuMDAwMSAyMi43NVpNMTIuMDAwMSAyLjc0OTk5QzExLjM3MDEgMi43NDk5OSAxMC43NTAxIDIuODggMTAuMjkwMSAzLjEzTDQuOTUwMTMgNi4wOTk5N0MzLjk5MDEzIDYuNjM5OTcgMy4xNDAxNCA4LjA2OTk5IDMuMTQwMTQgOS4xNzk5OVYxNC44M0MzLjE0MDE0IDE1LjkzIDMuOTkwMTMgMTcuMzcgNC45NTAxMyAxNy45MUwxMC4yOTAxIDIwLjg4QzExLjIwMDEgMjEuMzkgMTIuODAwMSAyMS4zOSAxMy43MTAxIDIwLjg4TDE5LjA1MDEgMTcuOTFDMjAuMDEwMSAxNy4zNyAyMC44NjAxIDE1Ljk0IDIwLjg2MDEgMTQuODNWOS4xNzk5OUMyMC44NjAxIDguMDc5OTkgMjAuMDEwMSA2LjYzOTk3IDE5LjA1MDEgNi4wOTk5N0wxMy43MTAxIDMuMTNDMTMuMjUwMSAyLjg4IDEyLjYzMDEgMi43NDk5OSAxMi4wMDAxIDIuNzQ5OTlaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE3LjAwMDIgMTMuOTkwNUMxNi41OTAyIDEzLjk5MDUgMTYuMjUwMiAxMy42NTA1IDE2LjI1MDIgMTMuMjQwNVYxMC4wMjA2TDcuMTMwMTggNC43NjA1NUM2Ljc3MDE4IDQuNTUwNTUgNi42NTAxNiA0LjA5MDU0IDYuODYwMTYgMy43NDA1NEM3LjA3MDE2IDMuMzgwNTQgNy41MjAxOCAzLjI2MDUyIDcuODgwMTggMy40NzA1MkwxNy4zNzAyIDguOTUwNTZDMTcuNjAwMiA5LjA4MDU2IDE3Ljc1MDIgOS4zMzA1MiAxNy43NTAyIDkuNjAwNTJWMTMuMjYwNkMxNy43NTAyIDEzLjY1MDYgMTcuNDEwMiAxMy45OTA1IDE3LjAwMDIgMTMuOTkwNVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K'); --vf-mega-menu-icon-active: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuMjEgNy44MTk0NUwxMi41MSAxMi4yNzk1QzEyLjIgMTIuNDU5NSAxMS44MSAxMi40NTk1IDExLjQ5IDEyLjI3OTVMMy43ODk5NyA3LjgxOTQ1QzMuMjM5OTcgNy40OTk0NSAzLjA5OTk3IDYuNzQ5NDUgMy41MTk5NyA2LjI3OTQ1QzMuODA5OTcgNS45NDk0NSA0LjEzOTk3IDUuNjc5NDUgNC40ODk5NyA1LjQ4OTQ1TDkuOTA5OTcgMi40ODk0NUMxMS4wNyAxLjgzOTQ1IDEyLjk1IDEuODM5NDUgMTQuMTEgMi40ODk0NUwxOS41MyA1LjQ4OTQ1QzE5Ljg4IDUuNjc5NDUgMjAuMjEgNS45NTk0NSAyMC41IDYuMjc5NDVDMjAuOSA2Ljc0OTQ1IDIwLjc2IDcuNDk5NDUgMjAuMjEgNy44MTk0NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTEuNDMgMTQuMTQwOVYyMC45NjA5QzExLjQzIDIxLjcyMDkgMTAuNjYgMjIuMjIwOSA5Ljk3OTk4IDIxLjg5MDlDNy45MTk5OCAyMC44ODA5IDQuNDQ5OTggMTguOTkwOSA0LjQ0OTk4IDE4Ljk5MDlDMy4yMjk5OCAxOC4zMDA5IDIuMjI5OTggMTYuNTYwOSAyLjIyOTk4IDE1LjEzMDlWOS45NzA4NkMyLjIyOTk4IDkuMTgwODYgMy4wNTk5OCA4LjY4MDg2IDMuNzM5OTggOS4wNzA4NkwxMC45MyAxMy4yNDA5QzExLjIzIDEzLjQzMDkgMTEuNDMgMTMuNzcwOSAxMS40MyAxNC4xNDA5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xMi41NzAxIDE0LjE0MDlWMjAuOTYwOUMxMi41NzAxIDIxLjcyMDkgMTMuMzQwMSAyMi4yMjA5IDE0LjAyMDEgMjEuODkwOUMxNi4wODAxIDIwLjg4MDkgMTkuNTUwMSAxOC45OTA5IDE5LjU1MDEgMTguOTkwOUMyMC43NzAxIDE4LjMwMDkgMjEuNzcwMSAxNi41NjA5IDIxLjc3MDEgMTUuMTMwOVY5Ljk3MDg2QzIxLjc3MDEgOS4xODA4NiAyMC45NDAxIDguNjgwODYgMjAuMjYwMSA5LjA3MDg2TDEzLjA3MDEgMTMuMjQwOUMxMi43NzAxIDEzLjQzMDkgMTIuNTcwMSAxMy43NzA5IDEyLjU3MDEgMTQuMTQwOVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Mobile Services</span></span></button><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-0-2" aria-expanded="false"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTkuMDg5OSAxMi41OTA0QzE4LjkyOTkgMTIuNTkwNCAxOC43Njk5IDEyLjU0MDQgMTguNjI5OSAxMi40MzA0QzE0LjU5OTkgOS4zMjAzOCA5LjM4OTkzIDkuMzIwMzggNS4zNTk5MyAxMi40MzA0QzUuMDI5OTMgMTIuNjgwNCA0LjU1OTkzIDEyLjYyMDQgNC4zMDk5MyAxMi4zMDA0QzQuMDU5OTMgMTEuOTcwNCA0LjExOTk0IDExLjUwMDQgNC40Mzk5NCAxMS4yNTA0QzkuMDI5OTQgNy43MDAzOSAxNC45NTk5IDcuNzAwMzkgMTkuNTM5OSAxMS4yNTA0QzE5Ljg2OTkgMTEuNTAwNCAxOS45Mjk5IDExLjk3MDQgMTkuNjY5OSAxMi4zMDA0QzE5LjUzOTkgMTIuNDkwNCAxOS4zMTk5IDEyLjU5MDQgMTkuMDg5OSAxMi41OTA0WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0yMiA5LjExMDM5QzIxLjg0IDkuMTEwMzkgMjEuNjggOS4wNjA0MSAyMS41NCA4Ljk1MDQxQzE1Ljc0IDQuNDcwNDEgOC4yNTAwNCA0LjQ3MDQxIDIuNDYwMDQgOC45NTA0MUMyLjEzMDA0IDkuMjAwNDEgMS42NjAwMyA5LjE0MDQxIDEuNDEwMDMgOC44MjA0MUMxLjE2MDAzIDguNDkwNDEgMS4yMjAwMiA4LjAyMDM5IDEuNTQwMDIgNy43NzAzOUM3Ljg5MDAyIDIuODYwMzkgMTYuMSAyLjg2MDM5IDIyLjQ2IDcuNzcwMzlDMjIuNzkgOC4wMjAzOSAyMi44NSA4LjQ5MDQxIDIyLjU5IDguODIwNDFDMjIuNDUgOS4wMTA0MSAyMi4yMiA5LjExMDM5IDIyIDkuMTEwMzlaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE3LjIxMDEgMTYuMjM5M0MxNy4wNTAxIDE2LjIzOTMgMTYuODkwMSAxNi4xODkzIDE2Ljc1MDEgMTYuMDc5M0MxMy44NzAxIDEzLjg0OTMgMTAuMTQwMSAxMy44NDkzIDcuMjUwMDcgMTYuMDc5M0M2LjkyMDA3IDE2LjMyOTMgNi40NTAwNyAxNi4yNjkzIDYuMjAwMDcgMTUuOTQ5M0M1Ljk1MDA3IDE1LjYxOTMgNi4wMTAwNyAxNS4xNDkzIDYuMzMwMDcgMTQuODk5M0M5Ljc3MDA3IDEyLjIzOTMgMTQuMjIwMSAxMi4yMzkzIDE3LjY2MDEgMTQuODk5M0MxNy45OTAxIDE1LjE0OTMgMTguMDUwMSAxNS42MTkzIDE3Ljc5MDEgMTUuOTQ5M0MxNy42NTAxIDE2LjEzOTMgMTcuNDMwMSAxNi4yMzkzIDE3LjIxMDEgMTYuMjM5M1oiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTQuNjAwMiAxOS45MDA1QzE0LjQ0MDIgMTkuOTAwNSAxNC4yODAyIDE5Ljg1MDUgMTQuMTQwMiAxOS43NDA1QzEyLjg0MDIgMTguNzMwNSAxMS4xNTAyIDE4LjczMDUgOS44NTAxNyAxOS43NDA1QzkuNTIwMTcgMTkuOTkwNSA5LjA1MDE3IDE5LjkzMDUgOC44MDAxNyAxOS42MTA1QzguNTUwMTcgMTkuMjgwNSA4LjYxMDE2IDE4LjgxMDUgOC45MzAxNiAxOC41NjA1QzEwLjc5MDIgMTcuMTIwNSAxMy4xOTAyIDE3LjEyMDUgMTUuMDUwMiAxOC41NjA1QzE1LjM4MDIgMTguODEwNSAxNS40NDAyIDE5LjI4MDUgMTUuMTgwMiAxOS42MTA1QzE1LjA1MDIgMTkuNzkwNSAxNC44MzAyIDE5LjkwMDUgMTQuNjAwMiAxOS45MDA1WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo='); --vf-mega-menu-icon-active: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTkuMDg5OSAxMi41OTA0QzE4LjkyOTkgMTIuNTkwNCAxOC43Njk5IDEyLjU0MDQgMTguNjI5OSAxMi40MzA0QzE0LjU5OTkgOS4zMjAzOSA5LjM4OTkzIDkuMzIwMzkgNS4zNTk5MiAxMi40MzA0QzUuMDI5OTIgMTIuNjgwNCA0LjU1OTkyIDEyLjYyMDQgNC4zMDk5MiAxMi4zMDA0QzQuMDU5OTIgMTEuOTcwNCA0LjExOTkyIDExLjUwMDQgNC40Mzk5MiAxMS4yNTA0QzkuMDI5OTIgNy43MDAzOSAxNC45NTk5IDcuNzAwMzkgMTkuNTM5OSAxMS4yNTA0QzE5Ljg2OTkgMTEuNTAwNCAxOS45Mjk5IDExLjk3MDQgMTkuNjY5OSAxMi4zMDA0QzE5LjUzOTkgMTIuNDkwNCAxOS4zMTk5IDEyLjU5MDQgMTkuMDg5OSAxMi41OTA0WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0yMiA5LjExMDM5QzIxLjg0IDkuMTEwMzkgMjEuNjggOS4wNjAzOSAyMS41NCA4Ljk1MDM5QzE1Ljc0IDQuNDcwMzkgOC4yNTAwMSA0LjQ3MDM5IDIuNDYwMDEgOC45NTAzOUMyLjEzMDAxIDkuMjAwMzkgMS42NjAwMSA5LjE0MDM5IDEuNDEwMDEgOC44MjAzOUMxLjE1MDAxIDguNTAwMzkgMS4yMTAwMSA4LjAyMDM5IDEuNTQwMDEgNy43NzAzOUM3Ljg5MDAxIDIuODYwMzkgMTYuMSAyLjg2MDM5IDIyLjQ2IDcuNzcwMzlDMjIuNzkgOC4wMjAzOSAyMi44NSA4LjQ5MDM5IDIyLjU5IDguODIwMzlDMjIuNDUgOS4wMTAzOSAyMi4yMiA5LjExMDM5IDIyIDkuMTEwMzlaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE3LjIxMDEgMTYuMjM5M0MxNy4wNTAxIDE2LjIzOTMgMTYuODkwMSAxNi4xODkzIDE2Ljc1MDEgMTYuMDc5M0MxMy44NzAxIDEzLjg0OTMgMTAuMTQwMSAxMy44NDkzIDcuMjUwMDcgMTYuMDc5M0M2LjkyMDA3IDE2LjMyOTMgNi40NTAwNyAxNi4yNjkzIDYuMjAwMDcgMTUuOTQ5M0M1Ljk1MDA3IDE1LjYxOTMgNi4wMTAwNyAxNS4xNDkzIDYuMzMwMDcgMTQuODk5M0M5Ljc3MDA3IDEyLjIzOTMgMTQuMjIwMSAxMi4yMzkzIDE3LjY2MDEgMTQuODk5M0MxNy45OTAxIDE1LjE0OTMgMTguMDUwMSAxNS42MTkzIDE3Ljc5MDEgMTUuOTQ5M0MxNy42NTAxIDE2LjEzOTMgMTcuNDMwMSAxNi4yMzkzIDE3LjIxMDEgMTYuMjM5M1oiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTQuNTk5OSAxOS45MDA1QzE0LjQzOTkgMTkuOTAwNSAxNC4yNzk5IDE5Ljg1MDUgMTQuMTM5OSAxOS43NDA1QzEyLjgzOTkgMTguNzMwNSAxMS4xNDk5IDE4LjczMDUgOS44NDk5MiAxOS43NDA1QzkuNTE5OTEgMTkuOTkwNSA5LjA0OTkxIDE5LjkzMDUgOC43OTk5MSAxOS42MTA1QzguNTQ5OTEgMTkuMjgwNSA4LjYwOTkxIDE4LjgxMDUgOC45Mjk5MSAxOC41NjA1QzEwLjc4OTkgMTcuMTIwNSAxMy4xODk5IDE3LjEyMDUgMTUuMDQ5OSAxOC41NjA1QzE1LjM3OTkgMTguODEwNSAxNS40Mzk5IDE5LjI4MDUgMTUuMTc5OSAxOS42MTA1QzE1LjA0OTkgMTkuNzkwNSAxNC44Mjk5IDE5LjkwMDUgMTQuNTk5OSAxOS45MDA1WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Broadband Services</span><span class="vf-mega-menu__description">Explore our internet offerings that suit your business</span></span></button><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-0-3" aria-expanded="false"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS41IDlINC41QzQuMDkgOSAzLjc1IDguNjYgMy43NSA4LjI1VjUuNzVDMy43NSA0LjY1IDQuNjUgMy43NSA1Ljc1IDMuNzVIOC4yNUM5LjM1IDMuNzUgMTAuMjUgNC42NSAxMC4yNSA1Ljc1VjguMjVDMTAuMjUgOC42NiA5LjkxIDkgOS41IDlaTTUuMjUgNy41SDguNzVWNS43NUM4Ljc1IDUuNDcgOC41MyA1LjI1IDguMjUgNS4yNUg1Ljc1QzUuNDcgNS4yNSA1LjI1IDUuNDcgNS4yNSA1Ljc1VjcuNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNNyA1LjI1QzYuNTkgNS4yNSA2LjI1IDQuOTEgNi4yNSA0LjVWMkM2LjI1IDEuNTkgNi41OSAxLjI1IDcgMS4yNUM3LjQxIDEuMjUgNy43NSAxLjU5IDcuNzUgMlY0LjVDNy43NSA0LjkxIDcuNDEgNS4yNSA3IDUuMjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE5Ljc4IDIyLjc1MDFINC4yMkMyLjU4IDIyLjc1MDEgMS4yNSAyMS40MjAxIDEuMjUgMTkuNzgwMVY5LjUwMDExQzEuMjUgOC40MDAxMSAyLjE1IDcuNTAwMTEgMy4yNSA3LjUwMDExSDEwLjc1QzEwLjkyIDcuNTAwMTEgMTEuMDkgNy41MjAxMSAxMS4yNSA3LjU2MDExVjYuMTEwMTFDMTEuMjUgNS4yMTAxMSAxMS44MiA0LjM5MDExIDEyLjY2IDQuMDcwMTFMMTkuOCAxLjQwMDExQzIwLjQ3IDEuMTUwMTEgMjEuMjEgMS4yNDAxMSAyMS44IDEuNjUwMTFDMjIuMzkgMi4wNjAxMSAyMi43NCAyLjcyMDExIDIyLjc0IDMuNDQwMTFWMTkuNzgwMUMyMi43NCAyMS40MjAxIDIxLjQxIDIyLjc1MDEgMTkuNzcgMjIuNzUwMUgxOS43OFpNMTIuNzUgMjEuMjUwMUgxOS43OEMyMC41OSAyMS4yNTAxIDIxLjI1IDIwLjU5MDEgMjEuMjUgMTkuNzgwMVYzLjQzMDExQzIxLjI1IDMuMjEwMTEgMjEuMTQgMy4wMDAxMSAyMC45NiAyLjg4MDExQzIwLjc4IDIuNzUwMTEgMjAuNTQgMi43MzAxMSAyMC4zNCAyLjgwMDExTDEzLjIgNS40NzAxMUMxMi45NCA1LjU3MDExIDEyLjc2IDUuODIwMTEgMTIuNzYgNi4xMTAxMVYyMS4yNTAxSDEyLjc1Wk0zLjI1IDkuMDAwMTFDMi45NyA5LjAwMDExIDIuNzUgOS4yMjAxMSAyLjc1IDkuNTAwMTFWMTkuNzgwMUMyLjc1IDIwLjU5MDEgMy40MSAyMS4yNTAxIDQuMjIgMjEuMjUwMUgxMS4yNVY5LjUwMDExQzExLjI1IDkuMjIwMTEgMTEuMDMgOS4wMDAxMSAxMC43NSA5LjAwMDExSDMuMjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTYuNUg1LjEyMDEyQzQuNzEwMTIgMTYuNSA0LjM3MDEyIDE2LjE2IDQuMzcwMTIgMTUuNzVDNC4zNzAxMiAxNS4zNCA0LjcxMDEyIDE1IDUuMTIwMTIgMTVIOC44NzAxMkM5LjI4MDEyIDE1IDkuNjIwMTIgMTUuMzQgOS42MjAxMiAxNS43NUM5LjYyMDEyIDE2LjE2IDkuMjgwMTIgMTYuNSA4Ljg3MDEyIDE2LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTYuNUg1LjEyMDEyQzQuNzEwMTIgMTYuNSA0LjM3MDEyIDE2LjE2IDQuMzcwMTIgMTUuNzVDNC4zNzAxMiAxNS4zNCA0LjcxMDEyIDE1IDUuMTIwMTIgMTVIOC44NzAxMkM5LjI4MDEyIDE1IDkuNjIwMTIgMTUuMzQgOS42MjAxMiAxNS43NUM5LjYyMDEyIDE2LjE2IDkuMjgwMTIgMTYuNSA4Ljg3MDEyIDE2LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTIuNzVINS4xMjAxMkM0LjcxMDEyIDEyLjc1IDQuMzcwMTIgMTIuNDEgNC4zNzAxMiAxMkM0LjM3MDEyIDExLjU5IDQuNzEwMTIgMTEuMjUgNS4xMjAxMiAxMS4yNUg4Ljg3MDEyQzkuMjgwMTIgMTEuMjUgOS42MjAxMiAxMS41OSA5LjYyMDEyIDEyQzkuNjIwMTIgMTIuNDEgOS4yODAxMiAxMi43NSA4Ljg3MDEyIDEyLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik03IDIyLjc0OTlDNi41OSAyMi43NDk5IDYuMjUgMjIuNDA5OSA2LjI1IDIxLjk5OTlWMjAuMTI5OUM2LjI1IDE5LjcxOTkgNi41OSAxOS4zNzk5IDcgMTkuMzc5OUM3LjQxIDE5LjM3OTkgNy43NSAxOS43MTk5IDcuNzUgMjAuMTI5OVYyMS45OTk5QzcuNzUgMjIuNDA5OSA3LjQxIDIyLjc0OTkgNyAyMi43NDk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNS4zMzAxIDE4LjMxQzE0LjkyMDEgMTguMzEgMTQuNTgwMSAxNy45NyAxNC41ODAxIDE3LjU2VjguNzI5OThDMTQuNTgwMSA4LjMxOTk4IDE0LjkyMDEgNy45Nzk5OCAxNS4zMzAxIDcuOTc5OThDMTUuNzQwMSA3Ljk3OTk4IDE2LjA4MDEgOC4zMTk5OCAxNi4wODAxIDguNzI5OThWMTcuNTZDMTYuMDgwMSAxNy45NyAxNS43NDAxIDE4LjMxIDE1LjMzMDEgMTguMzFaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE4LjY2OTkgMTguMzFDMTguMjU5OSAxOC4zMSAxNy45MTk5IDE3Ljk3IDE3LjkxOTkgMTcuNTZWOC43Mjk5OEMxNy45MTk5IDguMzE5OTggMTguMjU5OSA3Ljk3OTk4IDE4LjY2OTkgNy45Nzk5OEMxOS4wNzk5IDcuOTc5OTggMTkuNDE5OSA4LjMxOTk4IDE5LjQxOTkgOC43Mjk5OFYxNy41NkMxOS40MTk5IDE3Ljk3IDE5LjA3OTkgMTguMzEgMTguNjY5OSAxOC4zMVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K'); --vf-mega-menu-icon-active: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOC4yNSA0LjVINy43NVYyQzcuNzUgMS41OSA3LjQxIDEuMjUgNyAxLjI1QzYuNTkgMS4yNSA2LjI1IDEuNTkgNi4yNSAyVjQuNUg1Ljc1QzUuMDYgNC41IDQuNSA1LjA2IDQuNSA1Ljc1VjguMjVIOS41VjUuNzVDOS41IDUuMDYgOC45NCA0LjUgOC4yNSA0LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTIxLjM4IDIuMjU5OTlDMjEgMS45OTk5OSAyMC41MSAxLjkyOTk5IDIwLjA3IDIuMDk5OTlMMTIuOTMgNC43Njk5OUMxMi4zNyA0Ljk3OTk5IDEyIDUuNTE5OTkgMTIgNi4xMDk5OVY5LjQ5OTk5QzEyIDguODA5OTkgMTEuNDQgOC4yNDk5OSAxMC43NSA4LjI0OTk5SDMuMjVDMi41NiA4LjI0OTk5IDIgOC44MDk5OSAyIDkuNDk5OTlWMTkuNzhDMiAyMS4wMSAzIDIyIDQuMjIgMjJINi4yNVYyMC4xM0M2LjI1IDE5LjcxIDYuNTggMTkuMzggNyAxOS4zOEM3LjQyIDE5LjM4IDcuNzUgMTkuNzEgNy43NSAyMC4xM1YyMkgxOS43OEMyMS4wMSAyMiAyMiAyMS4wMSAyMiAxOS43OFYzLjQyOTk5QzIyIDIuOTU5OTkgMjEuNzcgMi41Mjk5OSAyMS4zOCAyLjI1OTk5Wk04Ljg3IDE2LjVINS4xMkM0LjcxIDE2LjUgNC4zNyAxNi4xNiA0LjM3IDE1Ljc1QzQuMzcgMTUuMzQgNC43MSAxNSA1LjEyIDE1SDguODdDOS4yOCAxNSA5LjYyIDE1LjM0IDkuNjIgMTUuNzVDOS42MiAxNi4xNiA5LjI4IDE2LjUgOC44NyAxNi41Wk04Ljg3IDEyLjc1SDUuMTJDNC43MSAxMi43NSA0LjM3IDEyLjQxIDQuMzcgMTJDNC4zNyAxMS41OSA0LjcxIDExLjI1IDUuMTIgMTEuMjVIOC44N0M5LjI4IDExLjI1IDkuNjIgMTEuNTkgOS42MiAxMkM5LjYyIDEyLjQxIDkuMjggMTIuNzUgOC44NyAxMi43NVpNMTYuMDggMTcuNTZDMTYuMDggMTcuOTcgMTUuNzQgMTguMzEgMTUuMzMgMTguMzFDMTQuOTIgMTguMzEgMTQuNTggMTcuOTcgMTQuNTggMTcuNTZWOC43Mjk5OUMxNC41OCA4LjMxOTk5IDE0LjkyIDcuOTc5OTkgMTUuMzMgNy45Nzk5OUMxNS43NCA3Ljk3OTk5IDE2LjA4IDguMzE5OTkgMTYuMDggOC43Mjk5OVYxNy41NlpNMTkuNDEgMTcuNTZDMTkuNDEgMTcuOTcgMTkuMDcgMTguMzEgMTguNjYgMTguMzFDMTguMjUgMTguMzEgMTcuOTEgMTcuOTcgMTcuOTEgMTcuNTZWOC43Mjk5OUMxNy45MSA4LjMxOTk5IDE4LjI1IDcuOTc5OTkgMTguNjYgNy45Nzk5OUMxOS4wNyA3Ljk3OTk5IDE5LjQxIDguMzE5OTkgMTkuNDEgOC43Mjk5OVYxNy41NloiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Enterprise Networks</span></span></button></div><div class="vf-mega-menu__content"><div class="vf-mega-menu__secondary" id="top-navigation-menu-0-0"><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUuNSAyMi43NUg4LjVDNS42MSAyMi43NSAzLjI1IDIwLjM5IDMuMjUgMTcuNUMzLjI1IDE3LjA5IDMuNTkgMTYuNzUgNCAxNi43NUM0LjQxIDE2Ljc1IDQuNzUgMTcuMDkgNC43NSAxNy41QzQuNzUgMTkuNTcgNi40MyAyMS4yNSA4LjUgMjEuMjVIMTUuNUMxNy41NyAyMS4yNSAxOS4yNSAxOS41NyAxOS4yNSAxNy41QzE5LjI1IDE3LjA5IDE5LjU5IDE2Ljc1IDIwIDE2Ljc1QzIwLjQxIDE2Ljc1IDIwLjc1IDE3LjA5IDIwLjc1IDE3LjVDMjAuNzUgMjAuMzkgMTguMzkgMjIuNzUgMTUuNSAyMi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMjAgNy4yNUMxOS41OSA3LjI1IDE5LjI1IDYuOTEgMTkuMjUgNi41QzE5LjI1IDQuNDMgMTcuNTcgMi43NSAxNS41IDIuNzVIOC41QzYuNDMgMi43NSA0Ljc1IDQuNDMgNC43NSA2LjVDNC43NSA2LjkxIDQuNDEgNy4yNSA0IDcuMjVDMy41OSA3LjI1IDMuMjUgNi45MSAzLjI1IDYuNUMzLjI1IDMuNjEgNS42MSAxLjI1IDguNSAxLjI1SDE1LjVDMTguMzkgMS4yNSAyMC43NSAzLjYxIDIwLjc1IDYuNUMyMC43NSA2LjkxIDIwLjQxIDcuMjUgMjAgNy4yNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTQgNi43NUgxMEM5LjU5IDYuNzUgOS4yNSA2LjQxIDkuMjUgNkM5LjI1IDUuNTkgOS41OSA1LjI1IDEwIDUuMjVIMTRDMTQuNDEgNS4yNSAxNC43NSA1LjU5IDE0Ljc1IDZDMTQuNzUgNi40MSAxNC40MSA2Ljc1IDE0IDYuNzVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTMuNDk5OTcgMTUuNzQ5OUMzLjMwOTk3IDE1Ljc0OTkgMy4xMTk5NCAxNS42Nzk5IDIuOTY5OTQgMTUuNTI5OUMyLjY3OTk0IDE1LjIzOTkgMi42Nzk5NCAxNC43NTk5IDIuOTY5OTQgMTQuNDY5OUwzLjcxOTk0IDEzLjcxOTlDNC4wMDk5NCAxMy40Mjk5IDQuNDkgMTMuNDI5OSA0Ljc4IDEzLjcxOTlDNS4wNyAxNC4wMDk5IDUuMDcgMTQuNDg5OSA0Ljc4IDE0Ljc3OTlMNC4wMyAxNS41Mjk5QzMuODggMTUuNjc5OSAzLjY4OTk3IDE1Ljc0OTkgMy40OTk5NyAxNS43NDk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik00LjI0OTk3IDEwLjQ5OTlDNC4wNTk5NyAxMC40OTk5IDMuODY5OTQgMTAuNDI5OSAzLjcxOTk0IDEwLjI3OTlMMi45Njk5NCA5LjUyOTk0QzIuNjc5OTQgOS4yMzk5NCAyLjY3OTk0IDguNzU5OTQgMi45Njk5NCA4LjQ2OTk0QzMuMjU5OTQgOC4xNzk5NCAzLjc0IDguMTc5OTQgNC4wMyA4LjQ2OTk0TDQuNzggOS4yMTk5NEM1LjA3IDkuNTA5OTQgNS4wNyA5Ljk4OTk0IDQuNzggMTAuMjc5OUM0LjYzIDEwLjQyOTkgNC40Mzk5NyAxMC40OTk5IDQuMjQ5OTcgMTAuNDk5OVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMi43NSAxMi43NUgyQzEuNTkgMTIuNzUgMS4yNSAxMi40MSAxLjI1IDEyQzEuMjUgMTEuNTkgMS41OSAxMS4yNSAyIDExLjI1SDIuNzVDMy4xNiAxMS4yNSAzLjUgMTEuNTkgMy41IDEyQzMuNSAxMi40MSAzLjE2IDEyLjc1IDIuNzUgMTIuNzVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTIwLjUgMTUuNzQ5OUMyMC4zMSAxNS43NDk5IDIwLjExOTkgMTUuNjc5OSAxOS45Njk5IDE1LjUyOTlMMTkuMjE5OSAxNC43Nzk5QzE4LjkyOTkgMTQuNDg5OSAxOC45Mjk5IDE0LjAwOTkgMTkuMjE5OSAxMy43MTk5QzE5LjUwOTkgMTMuNDI5OSAxOS45OSAxMy40Mjk5IDIwLjI4IDEzLjcxOTlMMjEuMDMgMTQuNDY5OUMyMS4zMiAxNC43NTk5IDIxLjMyIDE1LjIzOTkgMjEuMDMgMTUuNTI5OUMyMC44OCAxNS42Nzk5IDIwLjY5IDE1Ljc0OTkgMjAuNSAxNS43NDk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xOS43NSAxMC40OTk5QzE5LjU2IDEwLjQ5OTkgMTkuMzY5OSAxMC40Mjk5IDE5LjIxOTkgMTAuMjc5OUMxOC45Mjk5IDkuOTg5OTQgMTguOTI5OSA5LjUwOTk0IDE5LjIxOTkgOS4yMTk5NEwxOS45Njk5IDguNDY5OTRDMjAuMjU5OSA4LjE3OTk0IDIwLjc0IDguMTc5OTQgMjEuMDMgOC40Njk5NEMyMS4zMiA4Ljc1OTk0IDIxLjMyIDkuMjM5OTQgMjEuMDMgOS41Mjk5NEwyMC4yOCAxMC4yNzk5QzIwLjEzIDEwLjQyOTkgMTkuOTQgMTAuNDk5OSAxOS43NSAxMC40OTk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0yMiAxMi43NUgyMS4yNUMyMC44NCAxMi43NSAyMC41IDEyLjQxIDIwLjUgMTJDMjAuNSAxMS41OSAyMC44NCAxMS4yNSAyMS4yNSAxMS4yNUgyMkMyMi40MSAxMS4yNSAyMi43NSAxMS41OSAyMi43NSAxMkMyMi43NSAxMi40MSAyMi40MSAxMi43NSAyMiAxMi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTIgMTkuMjVDMTEuMzEgMTkuMjUgMTAuNzUgMTguNjkgMTAuNzUgMThDMTAuNzUgMTcuMzEgMTEuMyAxNi43NSAxMiAxNi43NUMxMi42OSAxNi43NSAxMy4yNSAxNy4zMSAxMy4yNSAxOEMxMy4yNSAxOC42OSAxMi43IDE5LjI1IDEyIDE5LjI1WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">RED Business</span><span class="vf-mega-menu__description">Explore the latest insights and resources tailored by our skilled professionals.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQgMjEuNzVIOC41QzUuNjEgMjEuNzUgMy4yNSAxOS40IDMuMjUgMTYuNVY2LjVDMy4yNSAzLjYgNS42MSAxLjI1IDguNSAxLjI1SDE1LjVDMTguMzkgMS4yNSAyMC43NSAzLjYgMjAuNzUgNi41VjEzLjQxQzIwLjc1IDEzLjY2IDIwLjYyIDEzLjkgMjAuNDEgMTQuMDRDMjAuMiAxNC4xOCAxOS45MyAxNC4yIDE5LjcgMTQuMUMxOS4xNiAxMy44NyAxOC41OCAxMy43NSAxNy45OSAxMy43NUMxNS42NSAxMy43NSAxMy43NCAxNS42NiAxMy43NCAxOEMxMy43NCAxOC45NCAxNC4wMyAxOS44MiAxNC41OSAyMC41NUMxNC43NiAyMC43OCAxNC43OSAyMS4wOCAxNC42NiAyMS4zNEMxNC41NCAyMS41OSAxNC4yOSAyMS43NSAxNCAyMS43NVpNOC41IDIuNzVDNi40MyAyLjc1IDQuNzUgNC40MyA0Ljc1IDYuNVYxNi41QzQuNzUgMTguNTcgNi40MyAyMC4yNSA4LjUgMjAuMjVIMTIuN0MxMi40IDE5LjU1IDEyLjI1IDE4Ljc5IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4LjQyIDEyLjI1IDE4Ljg0IDEyLjMgMTkuMjUgMTIuMzlWNi41QzE5LjI1IDQuNDMgMTcuNTcgMi43NSAxNS41IDIuNzVIOC41WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNCA2Ljc1SDEwQzkuNTkgNi43NSA5LjI1IDYuNDEgOS4yNSA2QzkuMjUgNS41OSA5LjU5IDUuMjUgMTAgNS4yNUgxNEMxNC40MSA1LjI1IDE0Ljc1IDUuNTkgMTQuNzUgNkMxNC43NSA2LjQxIDE0LjQxIDYuNzUgMTQgNi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTggMjMuNzVDMTYuMiAyMy43NSAxNC40OCAyMi44OSAxMy40IDIxLjQ1QzEyLjY1IDIwLjQ2IDEyLjI1IDE5LjI2IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4Ljc5IDEyLjI1IDE5LjU2IDEyLjQxIDIwLjI5IDEyLjcyQzIyLjM5IDEzLjY1IDIzLjc1IDE1LjcyIDIzLjc1IDE4QzIzLjc1IDIxLjE3IDIxLjE3IDIzLjc1IDE4IDIzLjc1Wk0xOCAxMy43NUMxNS42NiAxMy43NSAxMy43NSAxNS42NiAxMy43NSAxOEMxMy43NSAxOC45NCAxNC4wNCAxOS44MiAxNC42IDIwLjU1QzE1LjQgMjEuNjIgMTYuNjcgMjIuMjUgMTggMjIuMjVDMjAuMzQgMjIuMjUgMjIuMjUgMjAuMzQgMjIuMjUgMThDMjIuMjUgMTYuMzIgMjEuMjUgMTQuNzggMTkuNyAxNC4xQzE5LjE2IDEzLjg3IDE4LjU5IDEzLjc1IDE4IDEzLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNy45OTk4IDIwLjc1QzE3LjY5OTggMjAuNzUgMTcuNDA5OCAyMC42MSAxNy4yMjk4IDIwLjM5TDE1LjI1OTggMTguMjNMMTUuMjQ5OCAxOC4yMkMxNC45NTk4IDE3Ljg5IDE0LjkwOTggMTcuNDIgMTUuMTE5OCAxNy4wNUwxNi4wMzk4IDE1LjdDMTYuMjM5OCAxNS40MiAxNi41Mzk4IDE1LjI2IDE2Ljg2OTggMTUuMjZIMTkuMDk5OEMxOS40Mjk4IDE1LjI2IDE5LjcyOTggMTUuNDEgMTkuOTE5OCAxNS42OEwyMC44MTk4IDE2Ljk5QzIxLjA3OTggMTcuMzIgMjEuMDU5OCAxNy44NiAyMC43Mzk4IDE4LjIyTDE4LjcyOTggMjAuNDNDMTguNTI5OCAyMC42NCAxOC4yNjk4IDIwLjc1IDE3Ljk5OTggMjAuNzVaTTE4LjMzOTggMTkuMzhMMTguMzY5OCAxOS40MkMxOC4zNTk4IDE5LjQgMTguMzQ5OCAxOS4zOSAxOC4zMzk4IDE5LjM4Wk0xNi42Mjk4IDE3LjVMMTguMDA5OCAxOS4wMUwxOS4zNjk4IDE3LjUxTDE4Ljg0OTggMTYuNzVIMTcuMTM5OEwxNi42Mjk4IDE3LjVaTTE5LjU3OTggMTcuODJDMTkuNTg5OCAxNy44NCAxOS41OTk4IDE3Ljg2IDE5LjYxOTggMTcuODhMMTkuNTc5OCAxNy44MloiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Business Flex</span><span class="vf-mega-menu__description">New Flex Business bundle got bigger and will meet all your telecom needs and more!</span></span></a></div><div class="vf-mega-menu__secondary" id="top-navigation-menu-0-1" hidden><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQgMjEuNzVIOC41QzUuNjEgMjEuNzUgMy4yNSAxOS40IDMuMjUgMTYuNVY2LjVDMy4yNSAzLjYgNS42MSAxLjI1IDguNSAxLjI1SDE1LjVDMTguMzkgMS4yNSAyMC43NSAzLjYgMjAuNzUgNi41VjEzLjQxQzIwLjc1IDEzLjY2IDIwLjYyIDEzLjkgMjAuNDEgMTQuMDRDMjAuMiAxNC4xOCAxOS45MyAxNC4yIDE5LjcgMTQuMUMxOS4xNiAxMy44NyAxOC41OCAxMy43NSAxNy45OSAxMy43NUMxNS42NSAxMy43NSAxMy43NCAxNS42NiAxMy43NCAxOEMxMy43NCAxOC45NCAxNC4wMyAxOS44MiAxNC41OSAyMC41NUMxNC43NiAyMC43OCAxNC43OSAyMS4wOCAxNC42NiAyMS4zNEMxNC41NCAyMS41OSAxNC4yOSAyMS43NSAxNCAyMS43NVpNOC41IDIuNzVDNi40MyAyLjc1IDQuNzUgNC40MyA0Ljc1IDYuNVYxNi41QzQuNzUgMTguNTcgNi40MyAyMC4yNSA4LjUgMjAuMjVIMTIuN0MxMi40IDE5LjU1IDEyLjI1IDE4Ljc5IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4LjQyIDEyLjI1IDE4Ljg0IDEyLjMgMTkuMjUgMTIuMzlWNi41QzE5LjI1IDQuNDMgMTcuNTcgMi43NSAxNS41IDIuNzVIOC41WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNCA2Ljc1SDEwQzkuNTkgNi43NSA5LjI1IDYuNDEgOS4yNSA2QzkuMjUgNS41OSA5LjU5IDUuMjUgMTAgNS4yNUgxNEMxNC40MSA1LjI1IDE0Ljc1IDUuNTkgMTQuNzUgNkMxNC43NSA2LjQxIDE0LjQxIDYuNzUgMTQgNi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTggMjMuNzVDMTYuMiAyMy43NSAxNC40OCAyMi44OSAxMy40IDIxLjQ1QzEyLjY1IDIwLjQ2IDEyLjI1IDE5LjI2IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4Ljc5IDEyLjI1IDE5LjU2IDEyLjQxIDIwLjI5IDEyLjcyQzIyLjM5IDEzLjY1IDIzLjc1IDE1LjcyIDIzLjc1IDE4QzIzLjc1IDIxLjE3IDIxLjE3IDIzLjc1IDE4IDIzLjc1Wk0xOCAxMy43NUMxNS42NiAxMy43NSAxMy43NSAxNS42NiAxMy43NSAxOEMxMy43NSAxOC45NCAxNC4wNCAxOS44MiAxNC42IDIwLjU1QzE1LjQgMjEuNjIgMTYuNjcgMjIuMjUgMTggMjIuMjVDMjAuMzQgMjIuMjUgMjIuMjUgMjAuMzQgMjIuMjUgMThDMjIuMjUgMTYuMzIgMjEuMjUgMTQuNzggMTkuNyAxNC4xQzE5LjE2IDEzLjg3IDE4LjU5IDEzLjc1IDE4IDEzLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNi44OSAyMC42NTAxQzE2LjY5IDIwLjY1MDEgMTYuNSAyMC41NzAxIDE2LjM2IDIwLjQzMDFMMTQuNzggMTguODUwMUMxNC40OSAxOC41NjAxIDE0LjQ5IDE4LjA4MDEgMTQuNzggMTcuNzkwMUMxNS4wNyAxNy41MDAxIDE1LjU1IDE3LjUwMDEgMTUuODQgMTcuNzkwMUwxNi4xNCAxOC4wOTAxVjE2LjEwMDFDMTYuMTQgMTUuNjkwMSAxNi40OCAxNS4zNTAxIDE2Ljg5IDE1LjM1MDFDMTcuMyAxNS4zNTAxIDE3LjY0IDE1LjY5MDEgMTcuNjQgMTYuMTAwMVYxOS45MDAxQzE3LjY0IDIwLjIwMDEgMTcuNDYgMjAuNDgwMSAxNy4xOCAyMC41OTAxQzE3LjA4IDIwLjYzMDEgMTYuOTkgMjAuNjUwMSAxNi44OSAyMC42NTAxWiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xOS4xMDk5IDIwLjY1QzE4LjY5OTkgMjAuNjUgMTguMzU5OSAyMC4zMSAxOC4zNTk5IDE5LjlWMTYuMUMxOC4zNTk5IDE1LjggMTguNTM5OSAxNS41MiAxOC44MTk5IDE1LjQxQzE5LjA5OTkgMTUuMyAxOS40MTk5IDE1LjM2IDE5LjYzOTkgMTUuNTdMMjEuMjE5OCAxNy4xNUMyMS41MDk4IDE3LjQ0IDIxLjUwOTggMTcuOTIgMjEuMjE5OCAxOC4yMUMyMC45Mjk4IDE4LjUgMjAuNDQ5OSAxOC41IDIwLjE1OTkgMTguMjFMMTkuODU5OSAxNy45MVYxOS45QzE5Ljg1OTkgMjAuMzEgMTkuNTE5OSAyMC42NSAxOS4xMDk5IDIwLjY1WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Plus Business</span><span class="vf-mega-menu__description">With Plus Business you will enjoy much more Internet with the best price in Egypt!</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTYuNDYwMyAyMS40M0wxNC40NjAzIDE1LjA1QzE0LjI1MDMgMTQuMzggMTQuOTQwMyAxMy43OCAxNS41ODAzIDE0LjA3TDIxLjUzMDMgMTYuODVDMjIuMjQwMyAxNy4xOCAyMi4xMjAzIDE4LjIyIDIxLjM2MDMgMTguMzhMMTguOTEwMyAxOC45TDE4LjAwMDMgMjEuNDZDMTcuNzQwMyAyMi4xOSAxNi42OTAzIDIyLjE3IDE2LjQ2MDMgMjEuNDNaIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48cGF0aCBkPSJNMjAgMTFIMTUuODNDMTQuMjcgMTEgMTMgOS43MyAxMyA4LjE3QzEzIDcuNDIgMTMuMyA2LjcgMTMuODMgNi4xN0wxNi4yOCAzLjcyIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48cGF0aCBkPSJNNC43MDk1MyAxNy40NEw2LjQ4OTUzIDE0Ljc4QzYuODA5NTMgMTQuMyA3LjM0OTUzIDE0LjAxIDcuOTI5NTMgMTQuMDFDOC41ODk1MyAxNC4wMSA5LjE4OTUzIDEzLjY0IDkuNDc5NTMgMTMuMDVMOS42MDk1MyAxMi43OEM5Ljg0OTUzIDEyLjI5IDkuODQ5NTMgMTEuNzIgOS42MDk1MyAxMS4yM0w4LjQ3OTUzIDguOTY5OTlDOC4xODk1MyA4LjM3OTk5IDcuNTg5NTMgOC4wMDk5OSA2LjkyOTUzIDguMDA5OTlIMi41MTk1MyIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTExIDJDNi4wMiAyIDIgNi4wMiAyIDExQzIgMTUuOTggNi4wMiAyMCAxMSAyMCIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTIwIDExQzIwIDYuMDIgMTUuOTggMiAxMSAyIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Roaming</span><span class="vf-mega-menu__description">Stay connected with your family and loved ones with calls, SMS and unlimited Internet with no worries and at the best rates.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQuNTkwMSAxOC4zMTA2SDkuNDAwMUM4LjI3MDEgMTguMzEwNiA3LjM1MDEgMTcuMzUwNiA3LjM1MDEgMTYuMTcwNlYxMi4yODA2QzcuMzUwMSAxMS4xMDA2IDguMjcwMSAxMC4xNDA2IDkuNDAwMSAxMC4xNDA2SDE0LjU5MDFDMTUuNzIwMSAxMC4xNDA2IDE2LjY0MDEgMTEuMTAwNiAxNi42NDAxIDEyLjI4MDZWMTYuMTcwNkMxNi42NDAxIDE3LjM1MDYgMTUuNzIwMSAxOC4zMTA2IDE0LjU5MDEgMTguMzEwNlpNOS40MTAxIDExLjY0MDZDOS4xMTAxIDExLjY0MDYgOC44NjAxIDExLjkzMDYgOC44NjAxIDEyLjI4MDZWMTYuMTcwNkM4Ljg2MDEgMTYuNTIwNiA5LjEwMDEgMTYuODEwNiA5LjQxMDEgMTYuODEwNkgxNC42MDAxQzE0LjkwMDEgMTYuODEwNiAxNS4xNTAxIDE2LjUyMDYgMTUuMTUwMSAxNi4xNzA2VjEyLjI4MDZDMTUuMTUwMSAxMS45MzA2IDE0LjkxMDEgMTEuNjQwNiAxNC42MDAxIDExLjY0MDZIOS40MTAxWiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNy4zMjk5IDIyLjc1SDYuNjY5OTJDNC41OTk5MiAyMi43NSAyLjkxOTkyIDIxLjA3IDIuOTE5OTIgMTlWNUMyLjkxOTkyIDIuOTMgNC41OTk5MiAxLjI1IDYuNjY5OTIgMS4yNUgxMy41MDk5QzE0LjUxOTkgMS4yNSAxNS40OTk5IDEuNjcgMTYuMTk5OSAyLjM5TDIwLjAyOTkgNi4zNEMyMC43MDk5IDcuMDQgMjEuMDg5OSA3Ljk3IDIxLjA4OTkgOC45NVYxOUMyMS4wODk5IDIxLjA3IDE5LjQwOTkgMjIuNzUgMTcuMzM5OSAyMi43NUgxNy4zMjk5Wk02LjY2OTkyIDIuNzVDNS40Mjk5MiAyLjc1IDQuNDE5OTIgMy43NiA0LjQxOTkyIDVWMTlDNC40MTk5MiAyMC4yNCA1LjQyOTkyIDIxLjI1IDYuNjY5OTIgMjEuMjVIMTcuMzM5OUMxOC41Nzk5IDIxLjI1IDE5LjU4OTkgMjAuMjQgMTkuNTg5OSAxOVY4Ljk1QzE5LjU4OTkgOC4zNiAxOS4zNTk5IDcuODEgMTguOTU5OSA3LjM4TDE1LjEyOTkgMy40M0MxNC43MDk5IDMgMTQuMTE5OSAyLjc1IDEzLjUwOTkgMi43NUg2LjY2OTkyWiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">International</span><span class="vf-mega-menu__description">Enjoy our services abroad!</span></span></a></div><div class="vf-mega-menu__secondary" id="top-navigation-menu-0-2" hidden><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTkgMjAuNUg1QzIuNzYgMjAuNSAxLjI1IDE4Ljk5IDEuMjUgMTYuNzVWMTEuNzVDMS4yNSA5LjUxIDIuNzYgOCA1IDhIMTlDMjEuMjQgOCAyMi43NSA5LjUxIDIyLjc1IDExLjc1VjE2Ljc1QzIyLjc1IDE4Ljk5IDIxLjI0IDIwLjUgMTkgMjAuNVpNNSA5LjVDMy41OSA5LjUgMi43NSAxMC4zNCAyLjc1IDExLjc1VjE2Ljc1QzIuNzUgMTguMTYgMy41OSAxOSA1IDE5SDE5QzIwLjQxIDE5IDIxLjI1IDE4LjE2IDIxLjI1IDE2Ljc1VjExLjc1QzIxLjI1IDEwLjM0IDIwLjQxIDkuNSAxOSA5LjVINVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTQgMTVINkM1LjU5IDE1IDUuMjUgMTQuNjYgNS4yNSAxNC4yNUM1LjI1IDEzLjg0IDUuNTkgMTMuNSA2IDEzLjVIMTRDMTQuNDEgMTMuNSAxNC43NSAxMy44NCAxNC43NSAxNC4yNUMxNC43NSAxNC42NiAxNC40MSAxNSAxNCAxNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTggMTVIMTdDMTYuNTkgMTUgMTYuMjUgMTQuNjYgMTYuMjUgMTQuMjVDMTYuMjUgMTMuODQgMTYuNTkgMTMuNSAxNyAxMy41SDE4QzE4LjQxIDEzLjUgMTguNzUgMTMuODQgMTguNzUgMTQuMjVDMTguNzUgMTQuNjYgMTguNDEgMTUgMTggMTVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE3IDkuNUMxNi41OSA5LjUgMTYuMjUgOS4xNiAxNi4yNSA4Ljc1VjQuMjVDMTYuMjUgMy44NCAxNi41OSAzLjUgMTcgMy41QzE3LjQxIDMuNSAxNy43NSAzLjg0IDE3Ljc1IDQuMjVWOC43NUMxNy43NSA5LjE2IDE3LjQxIDkuNSAxNyA5LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTcgOS41QzYuNTkgOS41IDYuMjUgOS4xNiA2LjI1IDguNzVWNC4yNUM2LjI1IDMuODQgNi41OSAzLjUgNyAzLjVDNy40MSAzLjUgNy43NSAzLjg0IDcuNzUgNC4yNVY4Ljc1QzcuNzUgOS4xNiA3LjQxIDkuNSA3IDkuNVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">DSL</span><span class="vf-mega-menu__description">Strong internet connection helps businesses share data quickly and access the internet with ease.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuNDU5NyA3LjY5MDE3TDE0LjQ1OTcgMy4wMjAxOEMxMy4wMTk3IDEuOTAwMTggMTAuOTg5OCAxLjkwMDE4IDkuNTQ5OCAzLjAyMDE4TDMuNTQ5OCA3LjY5MDE3QzIuNTc5OCA4LjQ1MDE3IDIuMDA5NzcgOS42MTAxOCAyLjAwOTc3IDEwLjg1MDJWMTguMDAwMkMyLjAwOTc3IDIwLjIxMDIgMy43OTk3NyAyMi4wMDAyIDYuMDA5NzcgMjIuMDAwMkgxOC4wMDk4QzIwLjIxOTggMjIuMDAwMiAyMi4wMDk4IDIwLjIxMDIgMjIuMDA5OCAxOC4wMDAyVjEwLjg1MDJDMjEuOTk5OCA5LjYxMDE4IDIxLjQyOTcgOC40NTAxNyAyMC40NTk3IDcuNjkwMTdaIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTE0LjgyMDEgMTUuMjA5OUMxMy4xMzAxIDEzLjU5OTkgMTAuODgwMiAxMy41OTk5IDkuMTgwMTggMTUuMjA5OSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTYuMzU5ODYgMTIuNjM5N0M3LjA3OTg2IDExLjkzOTcgNy44Njk4MiAxMS4zNzk3IDguNjg5ODIgMTAuOTk5N0MxMC44MDk4IDkuOTg5NjggMTMuMTY5OSA5Ljk4OTY4IDE1LjI4OTkgMTAuOTk5N0MxNi4xMTk5IDExLjM4OTcgMTYuOTA5OSAxMS45Mzk3IDE3LjYxOTkgMTIuNjM5NyIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTExLjkxMDIgMTcuNzIwMkwxMS45MzAyIDE3LjcwMDIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Home Wireless</span><span class="vf-mega-menu__description">Your new office ready to go with our high speed plug and play Home Wireless internet with no landline required</span></span></a></div><div class="vf-mega-menu__secondary" id="top-navigation-menu-0-3" hidden><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuODkwMiAyMS42Mzk2SDE2LjQ1MDJDMTYuMDQwMiAyMS42Mzk2IDE1LjcwMDIgMjEuMjk5NiAxNS43MDAyIDIwLjg4OTZDMTUuNzAwMiAyMC40Nzk2IDE2LjA0MDIgMjAuMTM5NiAxNi40NTAyIDIwLjEzOTZIMjAuODkwMkMyMS4zMDAyIDIwLjEzOTYgMjEuNjQwMiAyMC40Nzk2IDIxLjY0MDIgMjAuODg5NkMyMS42NDAyIDIxLjI5OTYgMjEuMzAwMiAyMS42Mzk2IDIwLjg5MDIgMjEuNjM5NloiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNNy41NjAzNSAyMS42Mzk2SDMuMTEwMzVDMi43MDAzNSAyMS42Mzk2IDIuMzYwMzUgMjEuMjk5NiAyLjM2MDM1IDIwLjg4OTZDMi4zNjAzNSAyMC40Nzk2IDIuNzAwMzUgMjAuMTM5NiAzLjExMDM1IDIwLjEzOTZINy41NjAzNUM3Ljk3MDM1IDIwLjEzOTYgOC4zMTAzNSAyMC40Nzk2IDguMzEwMzUgMjAuODg5NkM4LjMxMDM1IDIxLjI5OTYgNy45NzAzNSAyMS42Mzk2IDcuNTYwMzUgMjEuNjM5NloiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTIgMTguMzI5NEMxMS41OSAxOC4zMjk0IDExLjI1IDE3Ljk4OTQgMTEuMjUgMTcuNTc5NFYxNS4zNTk0QzExLjI1IDE0Ljk0OTQgMTEuNTkgMTQuNjA5NCAxMiAxNC42MDk0QzEyLjQxIDE0LjYwOTQgMTIuNzUgMTQuOTQ5NCAxMi43NSAxNS4zNTk0VjE3LjU3OTRDMTIuNzUgMTcuOTg5NCAxMi40MSAxOC4zMjk0IDEyIDE4LjMyOTRaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTExLjg2MDcgMjIuNzQ5NUMxMS42NzA3IDIyLjc0OTUgMTEuNDgwNyAyMi42Nzk1IDExLjMzMDcgMjIuNTI5NUwxMC4wMDA3IDIxLjE5OTVDOS43MTA3IDIwLjkwOTUgOS43MTA3IDIwLjQyOTUgMTAuMDAwNyAyMC4xMzk1QzEwLjI5MDcgMTkuODQ5NSAxMC43NzA3IDE5Ljg0OTUgMTEuMDYwNyAyMC4xMzk1TDExLjg2MDcgMjAuOTM5NUwxMy4zMzA3IDE5LjQ2OTVDMTMuNjIwNyAxOS4xNzk1IDE0LjEwMDcgMTkuMTc5NSAxNC4zOTA3IDE5LjQ2OTVDMTQuNjgwNyAxOS43NTk1IDE0LjY4MDcgMjAuMjM5NSAxNC4zOTA3IDIwLjUyOTVMMTIuMzkwNyAyMi41Mjk1QzEyLjI0MDcgMjIuNjc5NSAxMi4wNTA3IDIyLjc0OTUgMTEuODYwNyAyMi43NDk1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik03LjI2MDQ3IDE2LjA3OThDNC4zODA0NyAxNi4wNzk4IDEuOTkwNDcgMTMuODI5OCAxLjgxMDQ3IDEwLjk0OThDMS42NDA0NyA4LjIyOTg0IDMuNTIwNDcgNS44MTk4NCA2LjE0MDQ3IDUuMjc5ODRDNy4xOTA0NyAyLjU2OTg0IDEwLjAzMDUgMC44ODk4NDQgMTIuOTMwNSAxLjMxOTg0QzE1Ljc3MDUgMS43Mzk4NCAxNy45NTA1IDQuMDU5ODQgMTguMjYwNSA2Ljg1OTg0QzE5LjYzMDUgNy4wNjk4NCAyMC44NjA1IDcuODk5ODQgMjEuNTYwNSA5LjExOTg0QzIyLjM5MDUgMTAuNTQ5OCAyMi4zOTA1IDEyLjMyOTggMjEuNTYwNSAxMy43NTk4QzIwLjczMDUgMTUuMTg5OCAxOS4yMDA1IDE2LjA3OTggMTcuNTQwNSAxNi4wNzk4SDcuMjYwNDdaTTEyLjAzMDUgMi43NDk4NEM5Ljk1MDQ3IDIuNzQ5ODQgOC4wNDA0NyA0LjExOTg0IDcuNDMwNDcgNi4xNTk4NEM3LjM0MDQ3IDYuNDQ5ODQgNy4xMDA0NyA2LjY0OTg0IDYuODAwNDcgNi42ODk4NEM0LjcyMDQ3IDYuOTM5ODQgMy4xOTA0NyA4Ljc2OTg0IDMuMzIwNDcgMTAuODU5OEMzLjQ1MDQ3IDEyLjk0OTggNS4xODA0NyAxNC41Nzk4IDcuMjcwNDcgMTQuNTc5OEgxNy41NjA1QzE4LjY4MDUgMTQuNTc5OCAxOS43MjA1IDEzLjk3OTggMjAuMjgwNSAxMy4wMDk4QzIwLjg0MDUgMTIuMDM5OCAyMC44NDA1IDEwLjgzOTggMjAuMjgwNSA5Ljg2OTg0QzE5LjcyMDUgOC44OTk4NCAxOC42ODA1IDguMjk5ODQgMTcuNTYwNSA4LjI5OTg0QzE3LjM2MDUgOC4yOTk4NCAxNy4xNzA1IDguMjE5ODQgMTcuMDMwNSA4LjA3OTg0QzE2Ljg5MDUgNy45Mzk4NCAxNi44MTA1IDcuNzQ5ODQgMTYuODEwNSA3LjU0OTg0QzE2LjgxMDUgNS4xODk4NCAxNS4wNjA1IDMuMTQ5ODQgMTIuNzIwNSAyLjc5OTg0QzEyLjQ5MDUgMi43Njk4NCAxMi4yNjA1IDIuNzQ5ODQgMTIuMDMwNSAyLjc0OTg0WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">SD-WAN</span><span class="vf-mega-menu__description">SD-WAN connects your WAN components to manage your network more intelligently and efficiently.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS41IDlINC41QzQuMDkgOSAzLjc1IDguNjYgMy43NSA4LjI1VjUuNzVDMy43NSA0LjY1IDQuNjUgMy43NSA1Ljc1IDMuNzVIOC4yNUM5LjM1IDMuNzUgMTAuMjUgNC42NSAxMC4yNSA1Ljc1VjguMjVDMTAuMjUgOC42NiA5LjkxIDkgOS41IDlaTTUuMjUgNy41SDguNzVWNS43NUM4Ljc1IDUuNDcgOC41MyA1LjI1IDguMjUgNS4yNUg1Ljc1QzUuNDcgNS4yNSA1LjI1IDUuNDcgNS4yNSA1Ljc1VjcuNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNNyA1LjI1QzYuNTkgNS4yNSA2LjI1IDQuOTEgNi4yNSA0LjVWMkM2LjI1IDEuNTkgNi41OSAxLjI1IDcgMS4yNUM3LjQxIDEuMjUgNy43NSAxLjU5IDcuNzUgMlY0LjVDNy43NSA0LjkxIDcuNDEgNS4yNSA3IDUuMjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE5Ljc4IDIyLjc1MDFINC4yMkMyLjU4IDIyLjc1MDEgMS4yNSAyMS40MjAxIDEuMjUgMTkuNzgwMVY5LjUwMDExQzEuMjUgOC40MDAxMSAyLjE1IDcuNTAwMTEgMy4yNSA3LjUwMDExSDEwLjc1QzEwLjkyIDcuNTAwMTEgMTEuMDkgNy41MjAxMSAxMS4yNSA3LjU2MDExVjYuMTEwMTFDMTEuMjUgNS4yMTAxMSAxMS44MiA0LjM5MDExIDEyLjY2IDQuMDcwMTFMMTkuOCAxLjQwMDExQzIwLjQ3IDEuMTUwMTEgMjEuMjEgMS4yNDAxMSAyMS44IDEuNjUwMTFDMjIuMzkgMi4wNjAxMSAyMi43NCAyLjcyMDExIDIyLjc0IDMuNDQwMTFWMTkuNzgwMUMyMi43NCAyMS40MjAxIDIxLjQxIDIyLjc1MDEgMTkuNzcgMjIuNzUwMUgxOS43OFpNMTIuNzUgMjEuMjUwMUgxOS43OEMyMC41OSAyMS4yNTAxIDIxLjI1IDIwLjU5MDEgMjEuMjUgMTkuNzgwMVYzLjQzMDExQzIxLjI1IDMuMjEwMTEgMjEuMTQgMy4wMDAxMSAyMC45NiAyLjg4MDExQzIwLjc4IDIuNzUwMTEgMjAuNTQgMi43MzAxMSAyMC4zNCAyLjgwMDExTDEzLjIgNS40NzAxMUMxMi45NCA1LjU3MDExIDEyLjc2IDUuODIwMTEgMTIuNzYgNi4xMTAxMVYyMS4yNTAxSDEyLjc1Wk0zLjI1IDkuMDAwMTFDMi45NyA5LjAwMDExIDIuNzUgOS4yMjAxMSAyLjc1IDkuNTAwMTFWMTkuNzgwMUMyLjc1IDIwLjU5MDEgMy40MSAyMS4yNTAxIDQuMjIgMjEuMjUwMUgxMS4yNVY5LjUwMDExQzExLjI1IDkuMjIwMTEgMTEuMDMgOS4wMDAxMSAxMC43NSA5LjAwMDExSDMuMjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTYuNUg1LjEyMDEyQzQuNzEwMTIgMTYuNSA0LjM3MDEyIDE2LjE2IDQuMzcwMTIgMTUuNzVDNC4zNzAxMiAxNS4zNCA0LjcxMDEyIDE1IDUuMTIwMTIgMTVIOC44NzAxMkM5LjI4MDEyIDE1IDkuNjIwMTIgMTUuMzQgOS42MjAxMiAxNS43NUM5LjYyMDEyIDE2LjE2IDkuMjgwMTIgMTYuNSA4Ljg3MDEyIDE2LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTYuNUg1LjEyMDEyQzQuNzEwMTIgMTYuNSA0LjM3MDEyIDE2LjE2IDQuMzcwMTIgMTUuNzVDNC4zNzAxMiAxNS4zNCA0LjcxMDEyIDE1IDUuMTIwMTIgMTVIOC44NzAxMkM5LjI4MDEyIDE1IDkuNjIwMTIgMTUuMzQgOS42MjAxMiAxNS43NUM5LjYyMDEyIDE2LjE2IDkuMjgwMTIgMTYuNSA4Ljg3MDEyIDE2LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTIuNzVINS4xMjAxMkM0LjcxMDEyIDEyLjc1IDQuMzcwMTIgMTIuNDEgNC4zNzAxMiAxMkM0LjM3MDEyIDExLjU5IDQuNzEwMTIgMTEuMjUgNS4xMjAxMiAxMS4yNUg4Ljg3MDEyQzkuMjgwMTIgMTEuMjUgOS42MjAxMiAxMS41OSA5LjYyMDEyIDEyQzkuNjIwMTIgMTIuNDEgOS4yODAxMiAxMi43NSA4Ljg3MDEyIDEyLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik03IDIyLjc0OTlDNi41OSAyMi43NDk5IDYuMjUgMjIuNDA5OSA2LjI1IDIxLjk5OTlWMjAuMTI5OUM2LjI1IDE5LjcxOTkgNi41OSAxOS4zNzk5IDcgMTkuMzc5OUM3LjQxIDE5LjM3OTkgNy43NSAxOS43MTk5IDcuNzUgMjAuMTI5OVYyMS45OTk5QzcuNzUgMjIuNDA5OSA3LjQxIDIyLjc0OTkgNyAyMi43NDk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNS4zMzAxIDE4LjMxQzE0LjkyMDEgMTguMzEgMTQuNTgwMSAxNy45NyAxNC41ODAxIDE3LjU2VjguNzI5OThDMTQuNTgwMSA4LjMxOTk4IDE0LjkyMDEgNy45Nzk5OCAxNS4zMzAxIDcuOTc5OThDMTUuNzQwMSA3Ljk3OTk4IDE2LjA4MDEgOC4zMTk5OCAxNi4wODAxIDguNzI5OThWMTcuNTZDMTYuMDgwMSAxNy45NyAxNS43NDAxIDE4LjMxIDE1LjMzMDEgMTguMzFaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE4LjY2OTkgMTguMzFDMTguMjU5OSAxOC4zMSAxNy45MTk5IDE3Ljk3IDE3LjkxOTkgMTcuNTZWOC43Mjk5OEMxNy45MTk5IDguMzE5OTggMTguMjU5OSA3Ljk3OTk4IDE4LjY2OTkgNy45Nzk5OEMxOS4wNzk5IDcuOTc5OTggMTkuNDE5OSA4LjMxOTk4IDE5LjQxOTkgOC43Mjk5OFYxNy41NkMxOS40MTk5IDE3Ljk3IDE5LjA3OTkgMTguMzEgMTguNjY5OSAxOC4zMVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K'); --vf-mega-menu-icon-active: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOC4yNSA0LjVINy43NVYyQzcuNzUgMS41OSA3LjQxIDEuMjUgNyAxLjI1QzYuNTkgMS4yNSA2LjI1IDEuNTkgNi4yNSAyVjQuNUg1Ljc1QzUuMDYgNC41IDQuNSA1LjA2IDQuNSA1Ljc1VjguMjVIOS41VjUuNzVDOS41IDUuMDYgOC45NCA0LjUgOC4yNSA0LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTIxLjM4IDIuMjU5OTlDMjEgMS45OTk5OSAyMC41MSAxLjkyOTk5IDIwLjA3IDIuMDk5OTlMMTIuOTMgNC43Njk5OUMxMi4zNyA0Ljk3OTk5IDEyIDUuNTE5OTkgMTIgNi4xMDk5OVY5LjQ5OTk5QzEyIDguODA5OTkgMTEuNDQgOC4yNDk5OSAxMC43NSA4LjI0OTk5SDMuMjVDMi41NiA4LjI0OTk5IDIgOC44MDk5OSAyIDkuNDk5OTlWMTkuNzhDMiAyMS4wMSAzIDIyIDQuMjIgMjJINi4yNVYyMC4xM0M2LjI1IDE5LjcxIDYuNTggMTkuMzggNyAxOS4zOEM3LjQyIDE5LjM4IDcuNzUgMTkuNzEgNy43NSAyMC4xM1YyMkgxOS43OEMyMS4wMSAyMiAyMiAyMS4wMSAyMiAxOS43OFYzLjQyOTk5QzIyIDIuOTU5OTkgMjEuNzcgMi41Mjk5OSAyMS4zOCAyLjI1OTk5Wk04Ljg3IDE2LjVINS4xMkM0LjcxIDE2LjUgNC4zNyAxNi4xNiA0LjM3IDE1Ljc1QzQuMzcgMTUuMzQgNC43MSAxNSA1LjEyIDE1SDguODdDOS4yOCAxNSA5LjYyIDE1LjM0IDkuNjIgMTUuNzVDOS42MiAxNi4xNiA5LjI4IDE2LjUgOC44NyAxNi41Wk04Ljg3IDEyLjc1SDUuMTJDNC43MSAxMi43NSA0LjM3IDEyLjQxIDQuMzcgMTJDNC4zNyAxMS41OSA0LjcxIDExLjI1IDUuMTIgMTEuMjVIOC44N0M5LjI4IDExLjI1IDkuNjIgMTEuNTkgOS42MiAxMkM5LjYyIDEyLjQxIDkuMjggMTIuNzUgOC44NyAxMi43NVpNMTYuMDggMTcuNTZDMTYuMDggMTcuOTcgMTUuNzQgMTguMzEgMTUuMzMgMTguMzFDMTQuOTIgMTguMzEgMTQuNTggMTcuOTcgMTQuNTggMTcuNTZWOC43Mjk5OUMxNC41OCA4LjMxOTk5IDE0LjkyIDcuOTc5OTkgMTUuMzMgNy45Nzk5OUMxNS43NCA3Ljk3OTk5IDE2LjA4IDguMzE5OTkgMTYuMDggOC43Mjk5OVYxNy41NlpNMTkuNDEgMTcuNTZDMTkuNDEgMTcuOTcgMTkuMDcgMTguMzEgMTguNjYgMTguMzFDMTguMjUgMTguMzEgMTcuOTEgMTcuOTcgMTcuOTEgMTcuNTZWOC43Mjk5OUMxNy45MSA4LjMxOTk5IDE4LjI1IDcuOTc5OTkgMTguNjYgNy45Nzk5OUMxOS4wNyA3Ljk3OTk5IDE5LjQxIDguMzE5OTkgMTkuNDEgOC43Mjk5OVYxNy41NloiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Business Complexes</span></span></a></div><div class="vf-mega-menu__promo"><img class="vf-mega-menu__promo-image" src="/documents/31803/15334376/top-navigation-mega-menu-promo.jpg/5cf6997b-50ed-5ed0-c78d-c94797da57bb" alt><div class="vf-mega-menu__promo-content"><p class="vf-mega-menu__promo-title">Celebrate this Eid with Business Roaming plans</p><p class="vf-mega-menu__promo-description">This Eid, elevate your travel experience! Our Business Roaming plans are designed not just for your work needs but also to create unforgettable moments with your family. Celebrate together, no matter where your business takes you.</p><button type="button" class="vf-button vf-button--primary vf-button--block">Upgrade your plan</button></div></div></div></nav></#noparse>
			<#noparse><nav class="vf-mega-menu" id="top-navigation-menu-1" aria-label="Digital Solutions" hidden><div class="vf-mega-menu__primary"><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-1-0" aria-expanded="false"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTkuNDk5OCAxMi43NUMxOC40OTk4IDEyLjc1IDE3LjU5OTggMTIuMjkgMTYuOTk5OCAxMS41N0MxNi4zOTk4IDEyLjI5IDE1LjQ5OTggMTIuNzUgMTQuNDk5OCAxMi43NUMxMy40OTk4IDEyLjc1IDEyLjU5OTggMTIuMjkgMTEuOTk5OCAxMS41N0MxMS4zOTk4IDEyLjI5IDEwLjQ5OTggMTIuNzUgOS40OTk3NSAxMi43NUM4LjQ5OTc1IDEyLjc1IDcuNTk5NzYgMTIuMjkgNi45OTk3NiAxMS41N0M2LjEzOTc2IDEyLjYgNC42Mjk3MiAxMy4wNyAzLjIwOTcyIDEyLjQ4QzMuMDM5NzIgMTIuNCAyLjg3OTczIDEyLjMxIDIuNzE5NzMgMTIuMjFDMi4zMzk3MyAxMS45NSAyLjA0OTcgMTEuNjUgMS44MTk3IDExLjMyQzEuNDQ5NyAxMC43NyAxLjI1OTc3IDEwLjE0IDEuMjU5NzcgOS40OTAwMVY2QzEuMjU5NzcgMy4zOCAzLjM4OTc3IDEuMjUgNi4wMDk3NyAxLjI1SDE4LjAwOThDMjAuNjI5OCAxLjI1IDIyLjc1OTggMy4zOCAyMi43NTk4IDZWOS41QzIyLjc1OTggMTAuMzUgMjIuNDA5OCAxMS4xOSAyMS44MDk4IDExLjc5QzIxLjY1OTggMTEuOTYgMjEuNDY5NyAxMi4xIDIxLjMzOTcgMTIuMTlDMjEuMTM5NyAxMi4zMSAyMC45Nzk4IDEyLjQxIDIwLjgwOTggMTIuNDhDMjAuMzU5OCAxMi42NiAxOS45Mzk4IDEyLjc1IDE5LjQ5OTggMTIuNzVaTTE3Ljc0OTggOS41QzE3Ljc0OTggMTAuNyAxOC45NDk3IDExLjYyIDIwLjIwOTcgMTEuMUMyMC4zMDk3IDExLjA2IDIwLjM5OTggMTEgMjAuNDk5OCAxMC45NEMyMC41Mzk4IDEwLjkxIDIwLjYzOTcgMTAuODQgMjAuNzA5NyAxMC43NkMyMS4wNTk3IDEwLjQxIDIxLjI0OTggOS45NTk5OSAyMS4yNDk4IDkuNTA5OTlWNkMyMS4yNDk4IDQuMjEgMTkuNzg5OCAyLjc1IDE3Ljk5OTggMi43NUg1Ljk5OTc2QzQuMjA5NzYgMi43NSAyLjc0OTc2IDQuMjEgMi43NDk3NiA2VjkuNUMyLjc0OTc2IDkuODUgMi44NDk4IDEwLjE5IDMuMDQ5OCAxMC40OEMzLjE2OTggMTAuNjYgMy4zMzk3OSAxMC44MiAzLjUyOTc5IDEwLjk1QzMuNTk5NzkgMTAuOTkgMy42ODk4IDExLjA1IDMuNzk5OCAxMS4xQzUuMDM5OCAxMS42MSA2LjI1OTc3IDEwLjcgNi4yNTk3NyA5LjVDNi4yNTk3NyA5LjA5IDYuNTk5NzcgOC43NSA3LjAwOTc3IDguNzVDNy40MTk3NyA4Ljc1IDcuNzU5NzcgOS4wOSA3Ljc1OTc3IDkuNUM3Ljc1OTc3IDEwLjQ2IDguNTQ5NzcgMTEuMjUgOS41MDk3NyAxMS4yNUMxMC40Njk4IDExLjI1IDExLjI1OTggMTAuNDYgMTEuMjU5OCA5LjVDMTEuMjU5OCA5LjA5IDExLjU5OTggOC43NSAxMi4wMDk4IDguNzVDMTIuNDE5OCA4Ljc1IDEyLjc1OTggOS4wOSAxMi43NTk4IDkuNUMxMi43NTk4IDEwLjQ2IDEzLjU0OTggMTEuMjUgMTQuNTA5OCAxMS4yNUMxNS40Njk4IDExLjI1IDE2LjI1OTggMTAuNDYgMTYuMjU5OCA5LjVDMTYuMjU5OCA5LjA5IDE2LjU5OTggOC43NSAxNy4wMDk4IDguNzVDMTcuNDE5OCA4Ljc1IDE3Ljc0OTggOS4wOSAxNy43NDk4IDkuNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTYuNSAyMi43NUg3LjVDNC44OCAyMi43NSAyLjc1IDIwLjYyIDIuNzUgMThWMTEuNzlDMi43NSAxMS41NCAyLjg3OTk2IDExLjMgMy4wNzk5NiAxMS4xN0MzLjI4OTk2IDExLjAzIDMuNTUwMDQgMTEuMDEgMy43OTAwNCAxMS4xQzUuMDUwMDQgMTEuNjMgNi4yNSAxMC43IDYuMjUgOS41QzYuMjUgOS4wOSA2LjU5IDguNzUgNyA4Ljc1QzcuNDEgOC43NSA3Ljc1IDkuMDkgNy43NSA5LjVDNy43NSAxMC40NiA4LjU0IDExLjI1IDkuNSAxMS4yNUMxMC40NiAxMS4yNSAxMS4yNSAxMC40NiAxMS4yNSA5LjVDMTEuMjUgOS4wOSAxMS41OSA4Ljc1IDEyIDguNzVDMTIuNDEgOC43NSAxMi43NSA5LjA5IDEyLjc1IDkuNUMxMi43NSAxMC40NiAxMy41NCAxMS4yNSAxNC41IDExLjI1QzE1LjQ2IDExLjI1IDE2LjI1IDEwLjQ2IDE2LjI1IDkuNUMxNi4yNSA5LjA5IDE2LjU5IDguNzUgMTcgOC43NUMxNy40MSA4Ljc1IDE3Ljc1IDkuMDkgMTcuNzUgOS41QzE3Ljc1IDEwLjcgMTguOTUgMTEuNjIgMjAuMjEgMTEuMUMyMC40NCAxMS4wMSAyMC43MSAxMS4wMyAyMC45MiAxMS4xN0MyMS4xMyAxMS4zMSAyMS4yNSAxMS41NCAyMS4yNSAxMS43OVYxOEMyMS4yNSAyMC42MiAxOS4xMiAyMi43NSAxNi41IDIyLjc1Wk00LjI1IDEyLjc0VjE4QzQuMjUgMTkuNzkgNS43MSAyMS4yNSA3LjUgMjEuMjVIMTYuNUMxOC4yOSAyMS4yNSAxOS43NSAxOS43OSAxOS43NSAxOFYxMi43NEMxOC42OCAxMi44MyAxNy42NSAxMi4zNSAxNyAxMS41N0MxNi40IDEyLjI5IDE1LjUgMTIuNzUgMTQuNSAxMi43NUMxMy41IDEyLjc1IDEyLjYgMTIuMjkgMTIgMTEuNTdDMTEuNCAxMi4yOSAxMC41IDEyLjc1IDkuNSAxMi43NUM4LjUgMTIuNzUgNy42IDEyLjI5IDcgMTEuNTdDNi4zNSAxMi4zNSA1LjMyIDEyLjgzIDQuMjUgMTIuNzRaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE0IDIyLjc1SDEwQzkuNTkgMjIuNzUgOS4yNSAyMi40MSA5LjI1IDIyVjE5QzkuMjUgMTcuNDggMTAuNDggMTYuMjUgMTIgMTYuMjVDMTMuNTIgMTYuMjUgMTQuNzUgMTcuNDggMTQuNzUgMTlWMjJDMTQuNzUgMjIuNDEgMTQuNDEgMjIuNzUgMTQgMjIuNzVaTTEwLjc1IDIxLjI1SDEzLjI1VjE5QzEzLjI1IDE4LjMxIDEyLjY5IDE3Ljc1IDEyIDE3Ljc1QzExLjMxIDE3Ljc1IDEwLjc1IDE4LjMxIDEwLjc1IDE5VjIxLjI1WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Marketplace</span><span class="vf-mega-menu__description">Check out our products and offerings loved & utilized by our industry partners.</span></span></button><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-1-1" aria-expanded="false"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuODkwMiAyMS42Mzk2SDE2LjQ1MDJDMTYuMDQwMiAyMS42Mzk2IDE1LjcwMDIgMjEuMjk5NiAxNS43MDAyIDIwLjg4OTZDMTUuNzAwMiAyMC40Nzk2IDE2LjA0MDIgMjAuMTM5NiAxNi40NTAyIDIwLjEzOTZIMjAuODkwMkMyMS4zMDAyIDIwLjEzOTYgMjEuNjQwMiAyMC40Nzk2IDIxLjY0MDIgMjAuODg5NkMyMS42NDAyIDIxLjI5OTYgMjEuMzAwMiAyMS42Mzk2IDIwLjg5MDIgMjEuNjM5NloiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNNy41NjAzNSAyMS42Mzk2SDMuMTEwMzVDMi43MDAzNSAyMS42Mzk2IDIuMzYwMzUgMjEuMjk5NiAyLjM2MDM1IDIwLjg4OTZDMi4zNjAzNSAyMC40Nzk2IDIuNzAwMzUgMjAuMTM5NiAzLjExMDM1IDIwLjEzOTZINy41NjAzNUM3Ljk3MDM1IDIwLjEzOTYgOC4zMTAzNSAyMC40Nzk2IDguMzEwMzUgMjAuODg5NkM4LjMxMDM1IDIxLjI5OTYgNy45NzAzNSAyMS42Mzk2IDcuNTYwMzUgMjEuNjM5NloiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTIgMTguMzI5NEMxMS41OSAxOC4zMjk0IDExLjI1IDE3Ljk4OTQgMTEuMjUgMTcuNTc5NFYxNS4zNTk0QzExLjI1IDE0Ljk0OTQgMTEuNTkgMTQuNjA5NCAxMiAxNC42MDk0QzEyLjQxIDE0LjYwOTQgMTIuNzUgMTQuOTQ5NCAxMi43NSAxNS4zNTk0VjE3LjU3OTRDMTIuNzUgMTcuOTg5NCAxMi40MSAxOC4zMjk0IDEyIDE4LjMyOTRaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTExLjg2MDcgMjIuNzQ5NUMxMS42NzA3IDIyLjc0OTUgMTEuNDgwNyAyMi42Nzk1IDExLjMzMDcgMjIuNTI5NUwxMC4wMDA3IDIxLjE5OTVDOS43MTA3IDIwLjkwOTUgOS43MTA3IDIwLjQyOTUgMTAuMDAwNyAyMC4xMzk1QzEwLjI5MDcgMTkuODQ5NSAxMC43NzA3IDE5Ljg0OTUgMTEuMDYwNyAyMC4xMzk1TDExLjg2MDcgMjAuOTM5NUwxMy4zMzA3IDE5LjQ2OTVDMTMuNjIwNyAxOS4xNzk1IDE0LjEwMDcgMTkuMTc5NSAxNC4zOTA3IDE5LjQ2OTVDMTQuNjgwNyAxOS43NTk1IDE0LjY4MDcgMjAuMjM5NSAxNC4zOTA3IDIwLjUyOTVMMTIuMzkwNyAyMi41Mjk1QzEyLjI0MDcgMjIuNjc5NSAxMi4wNTA3IDIyLjc0OTUgMTEuODYwNyAyMi43NDk1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik03LjI2MDQ3IDE2LjA3OThDNC4zODA0NyAxNi4wNzk4IDEuOTkwNDcgMTMuODI5OCAxLjgxMDQ3IDEwLjk0OThDMS42NDA0NyA4LjIyOTg0IDMuNTIwNDcgNS44MTk4NCA2LjE0MDQ3IDUuMjc5ODRDNy4xOTA0NyAyLjU2OTg0IDEwLjAzMDUgMC44ODk4NDQgMTIuOTMwNSAxLjMxOTg0QzE1Ljc3MDUgMS43Mzk4NCAxNy45NTA1IDQuMDU5ODQgMTguMjYwNSA2Ljg1OTg0QzE5LjYzMDUgNy4wNjk4NCAyMC44NjA1IDcuODk5ODQgMjEuNTYwNSA5LjExOTg0QzIyLjM5MDUgMTAuNTQ5OCAyMi4zOTA1IDEyLjMyOTggMjEuNTYwNSAxMy43NTk4QzIwLjczMDUgMTUuMTg5OCAxOS4yMDA1IDE2LjA3OTggMTcuNTQwNSAxNi4wNzk4SDcuMjYwNDdaTTEyLjAzMDUgMi43NDk4NEM5Ljk1MDQ3IDIuNzQ5ODQgOC4wNDA0NyA0LjExOTg0IDcuNDMwNDcgNi4xNTk4NEM3LjM0MDQ3IDYuNDQ5ODQgNy4xMDA0NyA2LjY0OTg0IDYuODAwNDcgNi42ODk4NEM0LjcyMDQ3IDYuOTM5ODQgMy4xOTA0NyA4Ljc2OTg0IDMuMzIwNDcgMTAuODU5OEMzLjQ1MDQ3IDEyLjk0OTggNS4xODA0NyAxNC41Nzk4IDcuMjcwNDcgMTQuNTc5OEgxNy41NjA1QzE4LjY4MDUgMTQuNTc5OCAxOS43MjA1IDEzLjk3OTggMjAuMjgwNSAxMy4wMDk4QzIwLjg0MDUgMTIuMDM5OCAyMC44NDA1IDEwLjgzOTggMjAuMjgwNSA5Ljg2OTg0QzE5LjcyMDUgOC44OTk4NCAxOC42ODA1IDguMjk5ODQgMTcuNTYwNSA4LjI5OTg0QzE3LjM2MDUgOC4yOTk4NCAxNy4xNzA1IDguMjE5ODQgMTcuMDMwNSA4LjA3OTg0QzE2Ljg5MDUgNy45Mzk4NCAxNi44MTA1IDcuNzQ5ODQgMTYuODEwNSA3LjU0OTg0QzE2LjgxMDUgNS4xODk4NCAxNS4wNjA1IDMuMTQ5ODQgMTIuNzIwNSAyLjc5OTg0QzEyLjQ5MDUgMi43Njk4NCAxMi4yNjA1IDIuNzQ5ODQgMTIuMDMwNSAyLjc0OTg0WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Cloud & Hosting</span><span class="vf-mega-menu__description">Vodafone brings you the best in class local cloud, with a variety of IT services.</span></span></button><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-1-2" aria-expanded="true"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMjIuODFDMTEuMzEgMjIuODEgMTAuNjYgMjIuNDYgMTAuMiAyMS44NUw4LjcgMTkuODVDOC42NyAxOS44MSA4LjU1IDE5Ljc2IDguNSAxOS43NUg4QzMuODMgMTkuNzUgMS4yNSAxOC42MiAxLjI1IDEzVjhDMS4yNSAzLjU4IDMuNTggMS4yNSA4IDEuMjVIMTZDMjAuNDIgMS4yNSAyMi43NSAzLjU4IDIyLjc1IDhWMTNDMjIuNzUgMTcuNDIgMjAuNDIgMTkuNzUgMTYgMTkuNzVIMTUuNUMxNS40MiAxOS43NSAxNS4zNSAxOS43OSAxNS4zIDE5Ljg1TDEzLjggMjEuODVDMTMuMzQgMjIuNDYgMTIuNjkgMjIuODEgMTIgMjIuODFaTTggMi43NUM0LjQyIDIuNzUgMi43NSA0LjQyIDIuNzUgOFYxM0MyLjc1IDE3LjUyIDQuMyAxOC4yNSA4IDE4LjI1SDguNUM5LjAxIDE4LjI1IDkuNTkgMTguNTQgOS45IDE4Ljk1TDExLjQgMjAuOTVDMTEuNzUgMjEuNDEgMTIuMjUgMjEuNDEgMTIuNiAyMC45NUwxNC4xIDE4Ljk1QzE0LjQzIDE4LjUxIDE0Ljk1IDE4LjI1IDE1LjUgMTguMjVIMTZDMTkuNTggMTguMjUgMjEuMjUgMTYuNTggMjEuMjUgMTNWOEMyMS4yNSA0LjQyIDE5LjU4IDIuNzUgMTYgMi43NUg4WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNyA4Ljc1SDdDNi41OSA4Ljc1IDYuMjUgOC40MSA2LjI1IDhDNi4yNSA3LjU5IDYuNTkgNy4yNSA3IDcuMjVIMTdDMTcuNDEgNy4yNSAxNy43NSA3LjU5IDE3Ljc1IDhDMTcuNzUgOC40MSAxNy40MSA4Ljc1IDE3IDguNzVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTEzIDEzLjc1SDdDNi41OSAxMy43NSA2LjI1IDEzLjQxIDYuMjUgMTNDNi4yNSAxMi41OSA2LjU5IDEyLjI1IDcgMTIuMjVIMTNDMTMuNDEgMTIuMjUgMTMuNzUgMTIuNTkgMTMuNzUgMTNDMTMuNzUgMTMuNDEgMTMuNDEgMTMuNzUgMTMgMTMuNzVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Business Communications</span></span></button><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-1-3" aria-expanded="false"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuNDU5NyA3LjY5MDE3TDE0LjQ1OTcgMy4wMjAxOEMxMy4wMTk3IDEuOTAwMTggMTAuOTg5OCAxLjkwMDE4IDkuNTQ5OCAzLjAyMDE4TDMuNTQ5OCA3LjY5MDE3QzIuNTc5OCA4LjQ1MDE3IDIuMDA5NzcgOS42MTAxOCAyLjAwOTc3IDEwLjg1MDJWMTguMDAwMkMyLjAwOTc3IDIwLjIxMDIgMy43OTk3NyAyMi4wMDAyIDYuMDA5NzcgMjIuMDAwMkgxOC4wMDk4QzIwLjIxOTggMjIuMDAwMiAyMi4wMDk4IDIwLjIxMDIgMjIuMDA5OCAxOC4wMDAyVjEwLjg1MDJDMjEuOTk5OCA5LjYxMDE4IDIxLjQyOTcgOC40NTAxNyAyMC40NTk3IDcuNjkwMTdaIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTE0LjgyMDEgMTUuMjA5OUMxMy4xMzAxIDEzLjU5OTkgMTAuODgwMiAxMy41OTk5IDkuMTgwMTggMTUuMjA5OSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTYuMzU5ODYgMTIuNjM5N0M3LjA3OTg2IDExLjkzOTcgNy44Njk4MiAxMS4zNzk3IDguNjg5ODIgMTAuOTk5N0MxMC44MDk4IDkuOTg5NjggMTMuMTY5OSA5Ljk4OTY4IDE1LjI4OTkgMTAuOTk5N0MxNi4xMTk5IDExLjM4OTcgMTYuOTA5OSAxMS45Mzk3IDE3LjYxOTkgMTIuNjM5NyIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTExLjkxMDIgMTcuNzIwMkwxMS45MzAyIDE3LjcwMDIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">IoT & Smart Solutions</span><span class="vf-mega-menu__description">Connect your devices seamlessly with our IoT connectivity and solutions.</span></span></button><button type="button" class="vf-mega-menu__item" aria-controls="top-navigation-menu-1-4" aria-expanded="false"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOC40NDAwMiAyMi43NTAyQzcuODkwMDIgMjIuNzUwMiA3LjQyMDAyIDIyLjM3MDIgNy4zMTAwMiAyMS44MzAyQzYuODMwMDIgMTkuNTAwMiA1LjAyMDAyIDE3LjY5MDIgMi42OTAwMiAxNy4yMTAyQzIuMTUwMDIgMTcuMTAwMiAxLjc3MDAyIDE2LjY0MDIgMS43NzAwMiAxNi4wODAyQzEuNzcwMDIgMTUuNTIwMiAyLjE1MDAyIDE1LjA2MDIgMi42OTAwMiAxNC45NTAyQzUuMDIwMDIgMTQuNDcwMiA2LjgzMDAyIDEyLjY2MDIgNy4zMTAwMiAxMC4zMzAyQzcuNDIwMDIgOS43OTAxNiA3Ljg4MDAyIDkuNDEwMTYgOC40MzAwMiA5LjQxMDE2QzguOTgwMDIgOS40MTAxNiA5LjQ1MDAyIDkuNzkwMTYgOS41NjAwMiAxMC4zMzAyQzEwLjA0IDEyLjY2MDIgMTEuODUgMTQuNDcwMiAxNC4xOCAxNC45NTAyQzE0LjcyIDE1LjA2MDIgMTUuMSAxNS41MjAyIDE1LjEgMTYuMDgwMkMxNS4xIDE2LjY0MDIgMTQuNzIgMTcuMTAwMiAxNC4xOCAxNy4yMTAyQzExLjg1IDE3LjY5MDIgMTAuMDQgMTkuNTAwMiA5LjU2MDAyIDIxLjgzMDJDOS40NTAwMiAyMi4zNzAyIDguOTkwMDIgMjIuNzUwMiA4LjQzMDAyIDIyLjc1MDJIOC40NDAwMlpNNC40MTMyMiAxNS45OTI2QzQuMzI4NjMgMTYuMDI4MyA0LjMyODUyIDE2LjE1MjMgNC40MTMwNyAxNi4xODgxQzYuMTc4NzMgMTYuOTM2MyA3LjU5MzgyIDE4LjM0MzUgOC4zNDI0MyAyMC4xMTdDOC4zNzgxNCAyMC4yMDE2IDguNTAyMTUgMjAuMjAxNyA4LjUzNzk4IDIwLjExNzFDOS4yODYxMiAxOC4zNTE1IDEwLjY5MzMgMTYuOTM2NCAxMi40NjY4IDE2LjE4NzdDMTIuNTUxNCAxNi4xNTIgMTIuNTUxNSAxNi4wMjggMTIuNDY3IDE1Ljk5MjJDMTAuNzAxMyAxNS4yNDQxIDkuMjg2MjIgMTMuODM2OCA4LjUzNzYxIDEyLjA2MzRDOC41MDE5IDExLjk3ODggOC4zNzc4OSAxMS45Nzg3IDguMzQyMDYgMTIuMDYzMkM3LjU5MzkyIDEzLjgyODkgNi4xODY3MSAxNS4yNDQgNC40MTMyMiAxNS45OTI2WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xOC4yOTk5IDE0LjM3OThDMTcuOTQ5OSAxNC4zNzk4IDE3LjYxOTkgMTQuMTE5OCAxNy41Mzk5IDEzLjc2OThDMTcuMjc5OSAxMi40Njk4IDE2LjI3OTkgMTEuNDc5OCAxNC45OTk5IDExLjIxOThDMTQuNjQ5OSAxMS4xNDk4IDE0LjM3OTkgMTAuODE5OCAxNC4zNzk5IDEwLjQ1OThDMTQuMzc5OSAxMC4xMDk4IDE0LjY0OTkgOS43Njk3OCAxNC45ODk5IDkuNjg5NzhDMTYuMjc5OSA5LjQyOTc4IDE3LjI3OTkgOC40Mjk3OSAxNy41Mzk5IDcuMTQ5NzlDMTcuNjE5OSA2Ljc4OTc5IDE3Ljk0OTkgNi41Mjk3OSAxOC4yOTk5IDYuNTI5NzlIMTguMzA5OUMxOC42Njk5IDYuNTI5NzkgMTguOTg5OSA2LjgwOTc4IDE5LjA1OTkgNy4xNTk3OEMxOS4zMTk5IDguNDI5NzggMjAuMzE5OSA5LjQyOTc4IDIxLjU5OTkgOS42ODk3OEMyMS45NDk5IDkuNzU5NzggMjIuMjE5OSAxMC4wOTk4IDIyLjIxOTkgMTAuNDU5OEMyMi4yMTk5IDEwLjgxOTggMjEuOTM5OSAxMS4xNDk4IDIxLjU4OTkgMTEuMjE5OEMyMC4zMTk5IDExLjQ3OTggMTkuMzE5OSAxMi40Nzk4IDE5LjA1OTkgMTMuNzU5OEMxOC45ODk5IDE0LjEwOTggMTguNjU5OSAxNC4zNzk4IDE4LjMwOTkgMTQuMzc5OEgxOC4yOTk5Wk0xNy4xMTE5IDEwLjM2NUMxNy4wNTQyIDEwLjQwNjQgMTcuMDU0MiAxMC40OTMyIDE3LjExMTkgMTAuNTM0NkMxNy41Mzg4IDEwLjg0MTEgMTcuOTA4NSAxMS4yMTA4IDE4LjIxNTEgMTEuNjM3OEMxOC4yNTY1IDExLjY5NTUgMTguMzQzMyAxMS42OTU1IDE4LjM4NDcgMTEuNjM3OEMxOC42OTExIDExLjIxMDkgMTkuMDYwMSAxMC44NDEzIDE5LjQ3OTggMTAuNTM0OEMxOS41MzY4IDEwLjQ5MzIgMTkuNTM2NCAxMC40MDcgMTkuNDc5MSAxMC4zNjU4QzE5LjA1MjIgMTAuMDU5NSAxOC42ODI1IDkuNjkwMTMgMTguMzc2IDkuMjYzNTNDMTguMzM0MiA5LjIwNTQzIDE4LjI0NjQgOS4yMDYwMSAxOC4yMDUzIDkuMjY0NTZDMTcuOTA2MyA5LjY5MDMzIDE3LjUzNzggMTAuMDU5MSAxNy4xMTE5IDEwLjM2NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTEuNzMwMiA4LjM5MDE3QzExLjM4MDIgOC4zOTAxNyAxMS4wNTAyIDguMTIwMTcgMTAuOTcwMiA3Ljc3MDE3QzEwLjc0MDIgNi42NjAxNyA5Ljg4MDE2IDUuODAwMTcgOC43ODAxNiA1LjU3MDE3QzguNDMwMTYgNS41MDAxNyA4LjE2MDE2IDUuMTcwMTcgOC4xNjAxNiA0LjgxMDE3QzguMTYwMTYgNC40NTAxNyA4LjQzMDE2IDQuMTIwMTcgOC43ODAxNiA0LjA1MDE3QzkuODgwMTYgMy44MjAxNyAxMC43NDAyIDIuOTcwMTcgMTAuOTcwMiAxLjg2MDE3QzExLjA1MDIgMS41MTAxNyAxMS40MDAyIDEuMjEwMTcgMTEuNzQwMiAxLjI1MDE3QzEyLjEwMDIgMS4yNTAxNyAxMi40MjAyIDEuNTMwMTcgMTIuNDkwMiAxLjg5MDE3QzEyLjcxMDIgMi45ODAxNyAxMy41NzAyIDMuODQwMTcgMTQuNjgwMiA0LjA2MDE3QzE1LjAzMDIgNC4xMzAxNyAxNS4zMDAyIDQuNDYwMTcgMTUuMzAwMiA0LjgyMDE3QzE1LjMwMDIgNS4xODAxNyAxNS4wMzAyIDUuNTEwMTcgMTQuNjgwMiA1LjU4MDE3QzEzLjU4MDIgNS44MTAxNyAxMi43MjAyIDYuNjYwMTcgMTIuNDkwMiA3Ljc3MDE3QzEyLjQyMDIgOC4xMTAxNyAxMi4wOTAyIDguMzgwMTcgMTEuNzMwMiA4LjM5MDE3Wk0xMC44MzIgNC43MzcxOEMxMC43Nzc3IDQuNzc4OCAxMC43Nzc3IDQuODYxNTUgMTAuODMyIDQuOTAzMTdDMTEuMTM4NiA1LjEzODI1IDExLjQxMjEgNS40MTE3MSAxMS42NDcyIDUuNzE4MzJDMTEuNjg4OCA1Ljc3MjYxIDExLjc3MTUgNS43NzI2MSAxMS44MTMyIDUuNzE4MzJDMTIuMDQ4MiA1LjQxMTcxIDEyLjMyMTcgNS4xMzgyNSAxMi42MjgzIDQuOTAzMTdDMTIuNjgyNiA0Ljg2MTU1IDEyLjY4MjYgNC43Nzg4IDEyLjYyODMgNC43MzcxOEMxMi4zMjE3IDQuNTAyMSAxMi4wNDgyIDQuMjI4NjMgMTEuODEzMiAzLjkyMjAyQzExLjc3MTUgMy44Njc3MyAxMS42ODg4IDMuODY3NzMgMTEuNjQ3MiAzLjkyMjAyQzExLjQxMjEgNC4yMjg2MyAxMS4xMzg2IDQuNTAyMSAxMC44MzIgNC43MzcxOFoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Artificial Intelligence</span></span></button></div><div class="vf-mega-menu__content"><div class="vf-mega-menu__secondary" id="top-navigation-menu-1-0" hidden><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTUuNSAyMi43NUg4LjVDNS42MSAyMi43NSAzLjI1IDIwLjM5IDMuMjUgMTcuNUMzLjI1IDE3LjA5IDMuNTkgMTYuNzUgNCAxNi43NUM0LjQxIDE2Ljc1IDQuNzUgMTcuMDkgNC43NSAxNy41QzQuNzUgMTkuNTcgNi40MyAyMS4yNSA4LjUgMjEuMjVIMTUuNUMxNy41NyAyMS4yNSAxOS4yNSAxOS41NyAxOS4yNSAxNy41QzE5LjI1IDE3LjA5IDE5LjU5IDE2Ljc1IDIwIDE2Ljc1QzIwLjQxIDE2Ljc1IDIwLjc1IDE3LjA5IDIwLjc1IDE3LjVDMjAuNzUgMjAuMzkgMTguMzkgMjIuNzUgMTUuNSAyMi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMjAgNy4yNUMxOS41OSA3LjI1IDE5LjI1IDYuOTEgMTkuMjUgNi41QzE5LjI1IDQuNDMgMTcuNTcgMi43NSAxNS41IDIuNzVIOC41QzYuNDMgMi43NSA0Ljc1IDQuNDMgNC43NSA2LjVDNC43NSA2LjkxIDQuNDEgNy4yNSA0IDcuMjVDMy41OSA3LjI1IDMuMjUgNi45MSAzLjI1IDYuNUMzLjI1IDMuNjEgNS42MSAxLjI1IDguNSAxLjI1SDE1LjVDMTguMzkgMS4yNSAyMC43NSAzLjYxIDIwLjc1IDYuNUMyMC43NSA2LjkxIDIwLjQxIDcuMjUgMjAgNy4yNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTQgNi43NUgxMEM5LjU5IDYuNzUgOS4yNSA2LjQxIDkuMjUgNkM5LjI1IDUuNTkgOS41OSA1LjI1IDEwIDUuMjVIMTRDMTQuNDEgNS4yNSAxNC43NSA1LjU5IDE0Ljc1IDZDMTQuNzUgNi40MSAxNC40MSA2Ljc1IDE0IDYuNzVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTMuNDk5OTcgMTUuNzQ5OUMzLjMwOTk3IDE1Ljc0OTkgMy4xMTk5NCAxNS42Nzk5IDIuOTY5OTQgMTUuNTI5OUMyLjY3OTk0IDE1LjIzOTkgMi42Nzk5NCAxNC43NTk5IDIuOTY5OTQgMTQuNDY5OUwzLjcxOTk0IDEzLjcxOTlDNC4wMDk5NCAxMy40Mjk5IDQuNDkgMTMuNDI5OSA0Ljc4IDEzLjcxOTlDNS4wNyAxNC4wMDk5IDUuMDcgMTQuNDg5OSA0Ljc4IDE0Ljc3OTlMNC4wMyAxNS41Mjk5QzMuODggMTUuNjc5OSAzLjY4OTk3IDE1Ljc0OTkgMy40OTk5NyAxNS43NDk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik00LjI0OTk3IDEwLjQ5OTlDNC4wNTk5NyAxMC40OTk5IDMuODY5OTQgMTAuNDI5OSAzLjcxOTk0IDEwLjI3OTlMMi45Njk5NCA5LjUyOTk0QzIuNjc5OTQgOS4yMzk5NCAyLjY3OTk0IDguNzU5OTQgMi45Njk5NCA4LjQ2OTk0QzMuMjU5OTQgOC4xNzk5NCAzLjc0IDguMTc5OTQgNC4wMyA4LjQ2OTk0TDQuNzggOS4yMTk5NEM1LjA3IDkuNTA5OTQgNS4wNyA5Ljk4OTk0IDQuNzggMTAuMjc5OUM0LjYzIDEwLjQyOTkgNC40Mzk5NyAxMC40OTk5IDQuMjQ5OTcgMTAuNDk5OVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMi43NSAxMi43NUgyQzEuNTkgMTIuNzUgMS4yNSAxMi40MSAxLjI1IDEyQzEuMjUgMTEuNTkgMS41OSAxMS4yNSAyIDExLjI1SDIuNzVDMy4xNiAxMS4yNSAzLjUgMTEuNTkgMy41IDEyQzMuNSAxMi40MSAzLjE2IDEyLjc1IDIuNzUgMTIuNzVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTIwLjUgMTUuNzQ5OUMyMC4zMSAxNS43NDk5IDIwLjExOTkgMTUuNjc5OSAxOS45Njk5IDE1LjUyOTlMMTkuMjE5OSAxNC43Nzk5QzE4LjkyOTkgMTQuNDg5OSAxOC45Mjk5IDE0LjAwOTkgMTkuMjE5OSAxMy43MTk5QzE5LjUwOTkgMTMuNDI5OSAxOS45OSAxMy40Mjk5IDIwLjI4IDEzLjcxOTlMMjEuMDMgMTQuNDY5OUMyMS4zMiAxNC43NTk5IDIxLjMyIDE1LjIzOTkgMjEuMDMgMTUuNTI5OUMyMC44OCAxNS42Nzk5IDIwLjY5IDE1Ljc0OTkgMjAuNSAxNS43NDk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xOS43NSAxMC40OTk5QzE5LjU2IDEwLjQ5OTkgMTkuMzY5OSAxMC40Mjk5IDE5LjIxOTkgMTAuMjc5OUMxOC45Mjk5IDkuOTg5OTQgMTguOTI5OSA5LjUwOTk0IDE5LjIxOTkgOS4yMTk5NEwxOS45Njk5IDguNDY5OTRDMjAuMjU5OSA4LjE3OTk0IDIwLjc0IDguMTc5OTQgMjEuMDMgOC40Njk5NEMyMS4zMiA4Ljc1OTk0IDIxLjMyIDkuMjM5OTQgMjEuMDMgOS41Mjk5NEwyMC4yOCAxMC4yNzk5QzIwLjEzIDEwLjQyOTkgMTkuOTQgMTAuNDk5OSAxOS43NSAxMC40OTk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0yMiAxMi43NUgyMS4yNUMyMC44NCAxMi43NSAyMC41IDEyLjQxIDIwLjUgMTJDMjAuNSAxMS41OSAyMC44NCAxMS4yNSAyMS4yNSAxMS4yNUgyMkMyMi40MSAxMS4yNSAyMi43NSAxMS41OSAyMi43NSAxMkMyMi43NSAxMi40MSAyMi40MSAxMi43NSAyMiAxMi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTIgMTkuMjVDMTEuMzEgMTkuMjUgMTAuNzUgMTguNjkgMTAuNzUgMThDMTAuNzUgMTcuMzEgMTEuMyAxNi43NSAxMiAxNi43NUMxMi42OSAxNi43NSAxMy4yNSAxNy4zMSAxMy4yNSAxOEMxMy4yNSAxOC42OSAxMi43IDE5LjI1IDEyIDE5LjI1WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">RED Business</span><span class="vf-mega-menu__description">Explore the latest insights and resources tailored by our skilled professionals.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQgMjEuNzVIOC41QzUuNjEgMjEuNzUgMy4yNSAxOS40IDMuMjUgMTYuNVY2LjVDMy4yNSAzLjYgNS42MSAxLjI1IDguNSAxLjI1SDE1LjVDMTguMzkgMS4yNSAyMC43NSAzLjYgMjAuNzUgNi41VjEzLjQxQzIwLjc1IDEzLjY2IDIwLjYyIDEzLjkgMjAuNDEgMTQuMDRDMjAuMiAxNC4xOCAxOS45MyAxNC4yIDE5LjcgMTQuMUMxOS4xNiAxMy44NyAxOC41OCAxMy43NSAxNy45OSAxMy43NUMxNS42NSAxMy43NSAxMy43NCAxNS42NiAxMy43NCAxOEMxMy43NCAxOC45NCAxNC4wMyAxOS44MiAxNC41OSAyMC41NUMxNC43NiAyMC43OCAxNC43OSAyMS4wOCAxNC42NiAyMS4zNEMxNC41NCAyMS41OSAxNC4yOSAyMS43NSAxNCAyMS43NVpNOC41IDIuNzVDNi40MyAyLjc1IDQuNzUgNC40MyA0Ljc1IDYuNVYxNi41QzQuNzUgMTguNTcgNi40MyAyMC4yNSA4LjUgMjAuMjVIMTIuN0MxMi40IDE5LjU1IDEyLjI1IDE4Ljc5IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4LjQyIDEyLjI1IDE4Ljg0IDEyLjMgMTkuMjUgMTIuMzlWNi41QzE5LjI1IDQuNDMgMTcuNTcgMi43NSAxNS41IDIuNzVIOC41WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNCA2Ljc1SDEwQzkuNTkgNi43NSA5LjI1IDYuNDEgOS4yNSA2QzkuMjUgNS41OSA5LjU5IDUuMjUgMTAgNS4yNUgxNEMxNC40MSA1LjI1IDE0Ljc1IDUuNTkgMTQuNzUgNkMxNC43NSA2LjQxIDE0LjQxIDYuNzUgMTQgNi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTggMjMuNzVDMTYuMiAyMy43NSAxNC40OCAyMi44OSAxMy40IDIxLjQ1QzEyLjY1IDIwLjQ2IDEyLjI1IDE5LjI2IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4Ljc5IDEyLjI1IDE5LjU2IDEyLjQxIDIwLjI5IDEyLjcyQzIyLjM5IDEzLjY1IDIzLjc1IDE1LjcyIDIzLjc1IDE4QzIzLjc1IDIxLjE3IDIxLjE3IDIzLjc1IDE4IDIzLjc1Wk0xOCAxMy43NUMxNS42NiAxMy43NSAxMy43NSAxNS42NiAxMy43NSAxOEMxMy43NSAxOC45NCAxNC4wNCAxOS44MiAxNC42IDIwLjU1QzE1LjQgMjEuNjIgMTYuNjcgMjIuMjUgMTggMjIuMjVDMjAuMzQgMjIuMjUgMjIuMjUgMjAuMzQgMjIuMjUgMThDMjIuMjUgMTYuMzIgMjEuMjUgMTQuNzggMTkuNyAxNC4xQzE5LjE2IDEzLjg3IDE4LjU5IDEzLjc1IDE4IDEzLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNy45OTk4IDIwLjc1QzE3LjY5OTggMjAuNzUgMTcuNDA5OCAyMC42MSAxNy4yMjk4IDIwLjM5TDE1LjI1OTggMTguMjNMMTUuMjQ5OCAxOC4yMkMxNC45NTk4IDE3Ljg5IDE0LjkwOTggMTcuNDIgMTUuMTE5OCAxNy4wNUwxNi4wMzk4IDE1LjdDMTYuMjM5OCAxNS40MiAxNi41Mzk4IDE1LjI2IDE2Ljg2OTggMTUuMjZIMTkuMDk5OEMxOS40Mjk4IDE1LjI2IDE5LjcyOTggMTUuNDEgMTkuOTE5OCAxNS42OEwyMC44MTk4IDE2Ljk5QzIxLjA3OTggMTcuMzIgMjEuMDU5OCAxNy44NiAyMC43Mzk4IDE4LjIyTDE4LjcyOTggMjAuNDNDMTguNTI5OCAyMC42NCAxOC4yNjk4IDIwLjc1IDE3Ljk5OTggMjAuNzVaTTE4LjMzOTggMTkuMzhMMTguMzY5OCAxOS40MkMxOC4zNTk4IDE5LjQgMTguMzQ5OCAxOS4zOSAxOC4zMzk4IDE5LjM4Wk0xNi42Mjk4IDE3LjVMMTguMDA5OCAxOS4wMUwxOS4zNjk4IDE3LjUxTDE4Ljg0OTggMTYuNzVIMTcuMTM5OEwxNi42Mjk4IDE3LjVaTTE5LjU3OTggMTcuODJDMTkuNTg5OCAxNy44NCAxOS41OTk4IDE3Ljg2IDE5LjYxOTggMTcuODhMMTkuNTc5OCAxNy44MloiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Business Flex</span><span class="vf-mega-menu__description">New Flex Business bundle got bigger and will meet all your telecom needs and more!</span></span></a></div><div class="vf-mega-menu__secondary" id="top-navigation-menu-1-1" hidden><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQgMjEuNzVIOC41QzUuNjEgMjEuNzUgMy4yNSAxOS40IDMuMjUgMTYuNVY2LjVDMy4yNSAzLjYgNS42MSAxLjI1IDguNSAxLjI1SDE1LjVDMTguMzkgMS4yNSAyMC43NSAzLjYgMjAuNzUgNi41VjEzLjQxQzIwLjc1IDEzLjY2IDIwLjYyIDEzLjkgMjAuNDEgMTQuMDRDMjAuMiAxNC4xOCAxOS45MyAxNC4yIDE5LjcgMTQuMUMxOS4xNiAxMy44NyAxOC41OCAxMy43NSAxNy45OSAxMy43NUMxNS42NSAxMy43NSAxMy43NCAxNS42NiAxMy43NCAxOEMxMy43NCAxOC45NCAxNC4wMyAxOS44MiAxNC41OSAyMC41NUMxNC43NiAyMC43OCAxNC43OSAyMS4wOCAxNC42NiAyMS4zNEMxNC41NCAyMS41OSAxNC4yOSAyMS43NSAxNCAyMS43NVpNOC41IDIuNzVDNi40MyAyLjc1IDQuNzUgNC40MyA0Ljc1IDYuNVYxNi41QzQuNzUgMTguNTcgNi40MyAyMC4yNSA4LjUgMjAuMjVIMTIuN0MxMi40IDE5LjU1IDEyLjI1IDE4Ljc5IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4LjQyIDEyLjI1IDE4Ljg0IDEyLjMgMTkuMjUgMTIuMzlWNi41QzE5LjI1IDQuNDMgMTcuNTcgMi43NSAxNS41IDIuNzVIOC41WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNCA2Ljc1SDEwQzkuNTkgNi43NSA5LjI1IDYuNDEgOS4yNSA2QzkuMjUgNS41OSA5LjU5IDUuMjUgMTAgNS4yNUgxNEMxNC40MSA1LjI1IDE0Ljc1IDUuNTkgMTQuNzUgNkMxNC43NSA2LjQxIDE0LjQxIDYuNzUgMTQgNi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTggMjMuNzVDMTYuMiAyMy43NSAxNC40OCAyMi44OSAxMy40IDIxLjQ1QzEyLjY1IDIwLjQ2IDEyLjI1IDE5LjI2IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4Ljc5IDEyLjI1IDE5LjU2IDEyLjQxIDIwLjI5IDEyLjcyQzIyLjM5IDEzLjY1IDIzLjc1IDE1LjcyIDIzLjc1IDE4QzIzLjc1IDIxLjE3IDIxLjE3IDIzLjc1IDE4IDIzLjc1Wk0xOCAxMy43NUMxNS42NiAxMy43NSAxMy43NSAxNS42NiAxMy43NSAxOEMxMy43NSAxOC45NCAxNC4wNCAxOS44MiAxNC42IDIwLjU1QzE1LjQgMjEuNjIgMTYuNjcgMjIuMjUgMTggMjIuMjVDMjAuMzQgMjIuMjUgMjIuMjUgMjAuMzQgMjIuMjUgMThDMjIuMjUgMTYuMzIgMjEuMjUgMTQuNzggMTkuNyAxNC4xQzE5LjE2IDEzLjg3IDE4LjU5IDEzLjc1IDE4IDEzLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNi44OSAyMC42NTAxQzE2LjY5IDIwLjY1MDEgMTYuNSAyMC41NzAxIDE2LjM2IDIwLjQzMDFMMTQuNzggMTguODUwMUMxNC40OSAxOC41NjAxIDE0LjQ5IDE4LjA4MDEgMTQuNzggMTcuNzkwMUMxNS4wNyAxNy41MDAxIDE1LjU1IDE3LjUwMDEgMTUuODQgMTcuNzkwMUwxNi4xNCAxOC4wOTAxVjE2LjEwMDFDMTYuMTQgMTUuNjkwMSAxNi40OCAxNS4zNTAxIDE2Ljg5IDE1LjM1MDFDMTcuMyAxNS4zNTAxIDE3LjY0IDE1LjY5MDEgMTcuNjQgMTYuMTAwMVYxOS45MDAxQzE3LjY0IDIwLjIwMDEgMTcuNDYgMjAuNDgwMSAxNy4xOCAyMC41OTAxQzE3LjA4IDIwLjYzMDEgMTYuOTkgMjAuNjUwMSAxNi44OSAyMC42NTAxWiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xOS4xMDk5IDIwLjY1QzE4LjY5OTkgMjAuNjUgMTguMzU5OSAyMC4zMSAxOC4zNTk5IDE5LjlWMTYuMUMxOC4zNTk5IDE1LjggMTguNTM5OSAxNS41MiAxOC44MTk5IDE1LjQxQzE5LjA5OTkgMTUuMyAxOS40MTk5IDE1LjM2IDE5LjYzOTkgMTUuNTdMMjEuMjE5OCAxNy4xNUMyMS41MDk4IDE3LjQ0IDIxLjUwOTggMTcuOTIgMjEuMjE5OCAxOC4yMUMyMC45Mjk4IDE4LjUgMjAuNDQ5OSAxOC41IDIwLjE1OTkgMTguMjFMMTkuODU5OSAxNy45MVYxOS45QzE5Ljg1OTkgMjAuMzEgMTkuNTE5OSAyMC42NSAxOS4xMDk5IDIwLjY1WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Plus Business</span><span class="vf-mega-menu__description">With Plus Business you will enjoy much more Internet with the best price in Egypt!</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTYuNDYwMyAyMS40M0wxNC40NjAzIDE1LjA1QzE0LjI1MDMgMTQuMzggMTQuOTQwMyAxMy43OCAxNS41ODAzIDE0LjA3TDIxLjUzMDMgMTYuODVDMjIuMjQwMyAxNy4xOCAyMi4xMjAzIDE4LjIyIDIxLjM2MDMgMTguMzhMMTguOTEwMyAxOC45TDE4LjAwMDMgMjEuNDZDMTcuNzQwMyAyMi4xOSAxNi42OTAzIDIyLjE3IDE2LjQ2MDMgMjEuNDNaIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48cGF0aCBkPSJNMjAgMTFIMTUuODNDMTQuMjcgMTEgMTMgOS43MyAxMyA4LjE3QzEzIDcuNDIgMTMuMyA2LjcgMTMuODMgNi4xN0wxNi4yOCAzLjcyIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48cGF0aCBkPSJNNC43MDk1MyAxNy40NEw2LjQ4OTUzIDE0Ljc4QzYuODA5NTMgMTQuMyA3LjM0OTUzIDE0LjAxIDcuOTI5NTMgMTQuMDFDOC41ODk1MyAxNC4wMSA5LjE4OTUzIDEzLjY0IDkuNDc5NTMgMTMuMDVMOS42MDk1MyAxMi43OEM5Ljg0OTUzIDEyLjI5IDkuODQ5NTMgMTEuNzIgOS42MDk1MyAxMS4yM0w4LjQ3OTUzIDguOTY5OTlDOC4xODk1MyA4LjM3OTk5IDcuNTg5NTMgOC4wMDk5OSA2LjkyOTUzIDguMDA5OTlIMi41MTk1MyIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTExIDJDNi4wMiAyIDIgNi4wMiAyIDExQzIgMTUuOTggNi4wMiAyMCAxMSAyMCIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTIwIDExQzIwIDYuMDIgMTUuOTggMiAxMSAyIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Roaming</span><span class="vf-mega-menu__description">Stay connected with your family and loved ones with calls, SMS and unlimited Internet with no worries and at the best rates.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQuNTkwMSAxOC4zMTA2SDkuNDAwMUM4LjI3MDEgMTguMzEwNiA3LjM1MDEgMTcuMzUwNiA3LjM1MDEgMTYuMTcwNlYxMi4yODA2QzcuMzUwMSAxMS4xMDA2IDguMjcwMSAxMC4xNDA2IDkuNDAwMSAxMC4xNDA2SDE0LjU5MDFDMTUuNzIwMSAxMC4xNDA2IDE2LjY0MDEgMTEuMTAwNiAxNi42NDAxIDEyLjI4MDZWMTYuMTcwNkMxNi42NDAxIDE3LjM1MDYgMTUuNzIwMSAxOC4zMTA2IDE0LjU5MDEgMTguMzEwNlpNOS40MTAxIDExLjY0MDZDOS4xMTAxIDExLjY0MDYgOC44NjAxIDExLjkzMDYgOC44NjAxIDEyLjI4MDZWMTYuMTcwNkM4Ljg2MDEgMTYuNTIwNiA5LjEwMDEgMTYuODEwNiA5LjQxMDEgMTYuODEwNkgxNC42MDAxQzE0LjkwMDEgMTYuODEwNiAxNS4xNTAxIDE2LjUyMDYgMTUuMTUwMSAxNi4xNzA2VjEyLjI4MDZDMTUuMTUwMSAxMS45MzA2IDE0LjkxMDEgMTEuNjQwNiAxNC42MDAxIDExLjY0MDZIOS40MTAxWiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNy4zMjk5IDIyLjc1SDYuNjY5OTJDNC41OTk5MiAyMi43NSAyLjkxOTkyIDIxLjA3IDIuOTE5OTIgMTlWNUMyLjkxOTkyIDIuOTMgNC41OTk5MiAxLjI1IDYuNjY5OTIgMS4yNUgxMy41MDk5QzE0LjUxOTkgMS4yNSAxNS40OTk5IDEuNjcgMTYuMTk5OSAyLjM5TDIwLjAyOTkgNi4zNEMyMC43MDk5IDcuMDQgMjEuMDg5OSA3Ljk3IDIxLjA4OTkgOC45NVYxOUMyMS4wODk5IDIxLjA3IDE5LjQwOTkgMjIuNzUgMTcuMzM5OSAyMi43NUgxNy4zMjk5Wk02LjY2OTkyIDIuNzVDNS40Mjk5MiAyLjc1IDQuNDE5OTIgMy43NiA0LjQxOTkyIDVWMTlDNC40MTk5MiAyMC4yNCA1LjQyOTkyIDIxLjI1IDYuNjY5OTIgMjEuMjVIMTcuMzM5OUMxOC41Nzk5IDIxLjI1IDE5LjU4OTkgMjAuMjQgMTkuNTg5OSAxOVY4Ljk1QzE5LjU4OTkgOC4zNiAxOS4zNTk5IDcuODEgMTguOTU5OSA3LjM4TDE1LjEyOTkgMy40M0MxNC43MDk5IDMgMTQuMTE5OSAyLjc1IDEzLjUwOTkgMi43NUg2LjY2OTkyWiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">International</span><span class="vf-mega-menu__description">Enjoy our services abroad!</span></span></a></div><div class="vf-mega-menu__secondary" id="top-navigation-menu-1-2"><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMjIuODFDMTEuMzEgMjIuODEgMTAuNjYgMjIuNDYgMTAuMiAyMS44NUw4LjcgMTkuODVDOC42NyAxOS44MSA4LjU1IDE5Ljc2IDguNSAxOS43NUg4QzMuODMgMTkuNzUgMS4yNSAxOC42MiAxLjI1IDEzVjhDMS4yNSAzLjU4IDMuNTggMS4yNSA4IDEuMjVIMTZDMjAuNDIgMS4yNSAyMi43NSAzLjU4IDIyLjc1IDhWMTNDMjIuNzUgMTcuNDIgMjAuNDIgMTkuNzUgMTYgMTkuNzVIMTUuNUMxNS40MiAxOS43NSAxNS4zNSAxOS43OSAxNS4zIDE5Ljg1TDEzLjggMjEuODVDMTMuMzQgMjIuNDYgMTIuNjkgMjIuODEgMTIgMjIuODFaTTggMi43NUM0LjQyIDIuNzUgMi43NSA0LjQyIDIuNzUgOFYxM0MyLjc1IDE3LjUyIDQuMyAxOC4yNSA4IDE4LjI1SDguNUM5LjAxIDE4LjI1IDkuNTkgMTguNTQgOS45IDE4Ljk1TDExLjQgMjAuOTVDMTEuNzUgMjEuNDEgMTIuMjUgMjEuNDEgMTIuNiAyMC45NUwxNC4xIDE4Ljk1QzE0LjQzIDE4LjUxIDE0Ljk1IDE4LjI1IDE1LjUgMTguMjVIMTZDMTkuNTggMTguMjUgMjEuMjUgMTYuNTggMjEuMjUgMTNWOEMyMS4yNSA0LjQyIDE5LjU4IDIuNzUgMTYgMi43NUg4WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNyA4Ljc1SDdDNi41OSA4Ljc1IDYuMjUgOC40MSA2LjI1IDhDNi4yNSA3LjU5IDYuNTkgNy4yNSA3IDcuMjVIMTdDMTcuNDEgNy4yNSAxNy43NSA3LjU5IDE3Ljc1IDhDMTcuNzUgOC40MSAxNy40MSA4Ljc1IDE3IDguNzVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTEzIDEzLjc1SDdDNi41OSAxMy43NSA2LjI1IDEzLjQxIDYuMjUgMTNDNi4yNSAxMi41OSA2LjU5IDEyLjI1IDcgMTIuMjVIMTNDMTMuNDEgMTIuMjUgMTMuNzUgMTIuNTkgMTMuNzUgMTNDMTMuNzUgMTMuNDEgMTMuNDEgMTMuNzUgMTMgMTMuNzVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Business SMS</span><span class="vf-mega-menu__description">Experience the power of an All-in-One communication solution.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQuNTkwMSAxOC4zMTA2SDkuNDAwMUM4LjI3MDEgMTguMzEwNiA3LjM1MDEgMTcuMzUwNiA3LjM1MDEgMTYuMTcwNlYxMi4yODA2QzcuMzUwMSAxMS4xMDA2IDguMjcwMSAxMC4xNDA2IDkuNDAwMSAxMC4xNDA2SDE0LjU5MDFDMTUuNzIwMSAxMC4xNDA2IDE2LjY0MDEgMTEuMTAwNiAxNi42NDAxIDEyLjI4MDZWMTYuMTcwNkMxNi42NDAxIDE3LjM1MDYgMTUuNzIwMSAxOC4zMTA2IDE0LjU5MDEgMTguMzEwNlpNOS40MTAxIDExLjY0MDZDOS4xMTAxIDExLjY0MDYgOC44NjAxIDExLjkzMDYgOC44NjAxIDEyLjI4MDZWMTYuMTcwNkM4Ljg2MDEgMTYuNTIwNiA5LjEwMDEgMTYuODEwNiA5LjQxMDEgMTYuODEwNkgxNC42MDAxQzE0LjkwMDEgMTYuODEwNiAxNS4xNTAxIDE2LjUyMDYgMTUuMTUwMSAxNi4xNzA2VjEyLjI4MDZDMTUuMTUwMSAxMS45MzA2IDE0LjkxMDEgMTEuNjQwNiAxNC42MDAxIDExLjY0MDZIOS40MTAxWiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNy4zMjk5IDIyLjc1SDYuNjY5OTJDNC41OTk5MiAyMi43NSAyLjkxOTkyIDIxLjA3IDIuOTE5OTIgMTlWNUMyLjkxOTkyIDIuOTMgNC41OTk5MiAxLjI1IDYuNjY5OTIgMS4yNUgxMy41MDk5QzE0LjUxOTkgMS4yNSAxNS40OTk5IDEuNjcgMTYuMTk5OSAyLjM5TDIwLjAyOTkgNi4zNEMyMC43MDk5IDcuMDQgMjEuMDg5OSA3Ljk3IDIxLjA4OTkgOC45NVYxOUMyMS4wODk5IDIxLjA3IDE5LjQwOTkgMjIuNzUgMTcuMzM5OSAyMi43NUgxNy4zMjk5Wk02LjY2OTkyIDIuNzVDNS40Mjk5MiAyLjc1IDQuNDE5OTIgMy43NiA0LjQxOTkyIDVWMTlDNC40MTk5MiAyMC4yNCA1LjQyOTkyIDIxLjI1IDYuNjY5OTIgMjEuMjVIMTcuMzM5OUMxOC41Nzk5IDIxLjI1IDE5LjU4OTkgMjAuMjQgMTkuNTg5OSAxOVY4Ljk1QzE5LjU4OTkgOC4zNiAxOS4zNTk5IDcuODEgMTguOTU5OSA3LjM4TDE1LjEyOTkgMy40M0MxNC43MDk5IDMgMTQuMTE5OSAyLjc1IDEzLjUwOTkgMi43NUg2LjY2OTkyWiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">010 Hotline</span><span class="vf-mega-menu__description">010Hotline allows you to design your company’s voice service.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuNDU5NyA3LjY5MDE3TDE0LjQ1OTcgMy4wMjAxOEMxMy4wMTk3IDEuOTAwMTggMTAuOTg5OCAxLjkwMDE4IDkuNTQ5OCAzLjAyMDE4TDMuNTQ5OCA3LjY5MDE3QzIuNTc5OCA4LjQ1MDE3IDIuMDA5NzcgOS42MTAxOCAyLjAwOTc3IDEwLjg1MDJWMTguMDAwMkMyLjAwOTc3IDIwLjIxMDIgMy43OTk3NyAyMi4wMDAyIDYuMDA5NzcgMjIuMDAwMkgxOC4wMDk4QzIwLjIxOTggMjIuMDAwMiAyMi4wMDk4IDIwLjIxMDIgMjIuMDA5OCAxOC4wMDAyVjEwLjg1MDJDMjEuOTk5OCA5LjYxMDE4IDIxLjQyOTcgOC40NTAxNyAyMC40NTk3IDcuNjkwMTdaIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTExLjk5MDEgMTIuOTAwMkMxMy4wMDAxIDEyLjkwMDIgMTMuODIwMSAxMi4wODAyIDEzLjgyMDEgMTEuMDcwMkMxMy44MjAxIDEwLjA2MDIgMTMuMDAwMSA5LjI0MDIzIDExLjk5MDEgOS4yNDAyM0MxMC45ODAxIDkuMjQwMjMgMTAuMTYwMiAxMC4wNjAyIDEwLjE2MDIgMTEuMDcwMkMxMC4xNjAyIDEyLjA4MDIgMTAuOTgwMSAxMi45MDAyIDExLjk5MDEgMTIuOTAwMloiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzFDMUQxRCIvPjxwYXRoIGQ9Ik0xNS4xMzk5IDE3LjM5OThDMTUuMTM5OSAxNS45Nzk4IDEzLjcyOTkgMTQuODM5OCAxMS45OTk5IDE0LjgzOThDMTAuMjY5OSAxNC44Mzk4IDguODU5ODYgMTUuOTg5OCA4Ljg1OTg2IDE3LjM5OTgiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZT0iIzFDMUQxRCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">C-NAM</span></span></a></div><div class="vf-mega-menu__secondary" id="top-navigation-menu-1-3" hidden><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTkgMjAuNUg1QzIuNzYgMjAuNSAxLjI1IDE4Ljk5IDEuMjUgMTYuNzVWMTEuNzVDMS4yNSA5LjUxIDIuNzYgOCA1IDhIMTlDMjEuMjQgOCAyMi43NSA5LjUxIDIyLjc1IDExLjc1VjE2Ljc1QzIyLjc1IDE4Ljk5IDIxLjI0IDIwLjUgMTkgMjAuNVpNNSA5LjVDMy41OSA5LjUgMi43NSAxMC4zNCAyLjc1IDExLjc1VjE2Ljc1QzIuNzUgMTguMTYgMy41OSAxOSA1IDE5SDE5QzIwLjQxIDE5IDIxLjI1IDE4LjE2IDIxLjI1IDE2Ljc1VjExLjc1QzIxLjI1IDEwLjM0IDIwLjQxIDkuNSAxOSA5LjVINVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTQgMTVINkM1LjU5IDE1IDUuMjUgMTQuNjYgNS4yNSAxNC4yNUM1LjI1IDEzLjg0IDUuNTkgMTMuNSA2IDEzLjVIMTRDMTQuNDEgMTMuNSAxNC43NSAxMy44NCAxNC43NSAxNC4yNUMxNC43NSAxNC42NiAxNC40MSAxNSAxNCAxNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTggMTVIMTdDMTYuNTkgMTUgMTYuMjUgMTQuNjYgMTYuMjUgMTQuMjVDMTYuMjUgMTMuODQgMTYuNTkgMTMuNSAxNyAxMy41SDE4QzE4LjQxIDEzLjUgMTguNzUgMTMuODQgMTguNzUgMTQuMjVDMTguNzUgMTQuNjYgMTguNDEgMTUgMTggMTVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE3IDkuNUMxNi41OSA5LjUgMTYuMjUgOS4xNiAxNi4yNSA4Ljc1VjQuMjVDMTYuMjUgMy44NCAxNi41OSAzLjUgMTcgMy41QzE3LjQxIDMuNSAxNy43NSAzLjg0IDE3Ljc1IDQuMjVWOC43NUMxNy43NSA5LjE2IDE3LjQxIDkuNSAxNyA5LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTcgOS41QzYuNTkgOS41IDYuMjUgOS4xNiA2LjI1IDguNzVWNC4yNUM2LjI1IDMuODQgNi41OSAzLjUgNyAzLjVDNy40MSAzLjUgNy43NSAzLjg0IDcuNzUgNC4yNVY4Ljc1QzcuNzUgOS4xNiA3LjQxIDkuNSA3IDkuNVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">DSL</span><span class="vf-mega-menu__description">Strong internet connection helps businesses share data quickly and access the internet with ease.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuNDU5NyA3LjY5MDE3TDE0LjQ1OTcgMy4wMjAxOEMxMy4wMTk3IDEuOTAwMTggMTAuOTg5OCAxLjkwMDE4IDkuNTQ5OCAzLjAyMDE4TDMuNTQ5OCA3LjY5MDE3QzIuNTc5OCA4LjQ1MDE3IDIuMDA5NzcgOS42MTAxOCAyLjAwOTc3IDEwLjg1MDJWMTguMDAwMkMyLjAwOTc3IDIwLjIxMDIgMy43OTk3NyAyMi4wMDAyIDYuMDA5NzcgMjIuMDAwMkgxOC4wMDk4QzIwLjIxOTggMjIuMDAwMiAyMi4wMDk4IDIwLjIxMDIgMjIuMDA5OCAxOC4wMDAyVjEwLjg1MDJDMjEuOTk5OCA5LjYxMDE4IDIxLjQyOTcgOC40NTAxNyAyMC40NTk3IDcuNjkwMTdaIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTE0LjgyMDEgMTUuMjA5OUMxMy4xMzAxIDEzLjU5OTkgMTAuODgwMiAxMy41OTk5IDkuMTgwMTggMTUuMjA5OSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTYuMzU5ODYgMTIuNjM5N0M3LjA3OTg2IDExLjkzOTcgNy44Njk4MiAxMS4zNzk3IDguNjg5ODIgMTAuOTk5N0MxMC44MDk4IDkuOTg5NjggMTMuMTY5OSA5Ljk4OTY4IDE1LjI4OTkgMTAuOTk5N0MxNi4xMTk5IDExLjM4OTcgMTYuOTA5OSAxMS45Mzk3IDE3LjYxOTkgMTIuNjM5NyIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlPSIjMUMxRDFEIi8+PHBhdGggZD0iTTExLjkxMDIgMTcuNzIwMkwxMS45MzAyIDE3LjcwMDIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2U9IiMxQzFEMUQiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Home Wireless</span><span class="vf-mega-menu__description">Your new office ready to go with our high speed plug and play Home Wireless internet with no landline required</span></span></a></div><div class="vf-mega-menu__secondary" id="top-navigation-menu-1-4" hidden><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuODkwMiAyMS42Mzk2SDE2LjQ1MDJDMTYuMDQwMiAyMS42Mzk2IDE1LjcwMDIgMjEuMjk5NiAxNS43MDAyIDIwLjg4OTZDMTUuNzAwMiAyMC40Nzk2IDE2LjA0MDIgMjAuMTM5NiAxNi40NTAyIDIwLjEzOTZIMjAuODkwMkMyMS4zMDAyIDIwLjEzOTYgMjEuNjQwMiAyMC40Nzk2IDIxLjY0MDIgMjAuODg5NkMyMS42NDAyIDIxLjI5OTYgMjEuMzAwMiAyMS42Mzk2IDIwLjg5MDIgMjEuNjM5NloiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNNy41NjAzNSAyMS42Mzk2SDMuMTEwMzVDMi43MDAzNSAyMS42Mzk2IDIuMzYwMzUgMjEuMjk5NiAyLjM2MDM1IDIwLjg4OTZDMi4zNjAzNSAyMC40Nzk2IDIuNzAwMzUgMjAuMTM5NiAzLjExMDM1IDIwLjEzOTZINy41NjAzNUM3Ljk3MDM1IDIwLjEzOTYgOC4zMTAzNSAyMC40Nzk2IDguMzEwMzUgMjAuODg5NkM4LjMxMDM1IDIxLjI5OTYgNy45NzAzNSAyMS42Mzk2IDcuNTYwMzUgMjEuNjM5NloiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTIgMTguMzI5NEMxMS41OSAxOC4zMjk0IDExLjI1IDE3Ljk4OTQgMTEuMjUgMTcuNTc5NFYxNS4zNTk0QzExLjI1IDE0Ljk0OTQgMTEuNTkgMTQuNjA5NCAxMiAxNC42MDk0QzEyLjQxIDE0LjYwOTQgMTIuNzUgMTQuOTQ5NCAxMi43NSAxNS4zNTk0VjE3LjU3OTRDMTIuNzUgMTcuOTg5NCAxMi40MSAxOC4zMjk0IDEyIDE4LjMyOTRaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTExLjg2MDcgMjIuNzQ5NUMxMS42NzA3IDIyLjc0OTUgMTEuNDgwNyAyMi42Nzk1IDExLjMzMDcgMjIuNTI5NUwxMC4wMDA3IDIxLjE5OTVDOS43MTA3IDIwLjkwOTUgOS43MTA3IDIwLjQyOTUgMTAuMDAwNyAyMC4xMzk1QzEwLjI5MDcgMTkuODQ5NSAxMC43NzA3IDE5Ljg0OTUgMTEuMDYwNyAyMC4xMzk1TDExLjg2MDcgMjAuOTM5NUwxMy4zMzA3IDE5LjQ2OTVDMTMuNjIwNyAxOS4xNzk1IDE0LjEwMDcgMTkuMTc5NSAxNC4zOTA3IDE5LjQ2OTVDMTQuNjgwNyAxOS43NTk1IDE0LjY4MDcgMjAuMjM5NSAxNC4zOTA3IDIwLjUyOTVMMTIuMzkwNyAyMi41Mjk1QzEyLjI0MDcgMjIuNjc5NSAxMi4wNTA3IDIyLjc0OTUgMTEuODYwNyAyMi43NDk1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik03LjI2MDQ3IDE2LjA3OThDNC4zODA0NyAxNi4wNzk4IDEuOTkwNDcgMTMuODI5OCAxLjgxMDQ3IDEwLjk0OThDMS42NDA0NyA4LjIyOTg0IDMuNTIwNDcgNS44MTk4NCA2LjE0MDQ3IDUuMjc5ODRDNy4xOTA0NyAyLjU2OTg0IDEwLjAzMDUgMC44ODk4NDQgMTIuOTMwNSAxLjMxOTg0QzE1Ljc3MDUgMS43Mzk4NCAxNy45NTA1IDQuMDU5ODQgMTguMjYwNSA2Ljg1OTg0QzE5LjYzMDUgNy4wNjk4NCAyMC44NjA1IDcuODk5ODQgMjEuNTYwNSA5LjExOTg0QzIyLjM5MDUgMTAuNTQ5OCAyMi4zOTA1IDEyLjMyOTggMjEuNTYwNSAxMy43NTk4QzIwLjczMDUgMTUuMTg5OCAxOS4yMDA1IDE2LjA3OTggMTcuNTQwNSAxNi4wNzk4SDcuMjYwNDdaTTEyLjAzMDUgMi43NDk4NEM5Ljk1MDQ3IDIuNzQ5ODQgOC4wNDA0NyA0LjExOTg0IDcuNDMwNDcgNi4xNTk4NEM3LjM0MDQ3IDYuNDQ5ODQgNy4xMDA0NyA2LjY0OTg0IDYuODAwNDcgNi42ODk4NEM0LjcyMDQ3IDYuOTM5ODQgMy4xOTA0NyA4Ljc2OTg0IDMuMzIwNDcgMTAuODU5OEMzLjQ1MDQ3IDEyLjk0OTggNS4xODA0NyAxNC41Nzk4IDcuMjcwNDcgMTQuNTc5OEgxNy41NjA1QzE4LjY4MDUgMTQuNTc5OCAxOS43MjA1IDEzLjk3OTggMjAuMjgwNSAxMy4wMDk4QzIwLjg0MDUgMTIuMDM5OCAyMC44NDA1IDEwLjgzOTggMjAuMjgwNSA5Ljg2OTg0QzE5LjcyMDUgOC44OTk4NCAxOC42ODA1IDguMjk5ODQgMTcuNTYwNSA4LjI5OTg0QzE3LjM2MDUgOC4yOTk4NCAxNy4xNzA1IDguMjE5ODQgMTcuMDMwNSA4LjA3OTg0QzE2Ljg5MDUgNy45Mzk4NCAxNi44MTA1IDcuNzQ5ODQgMTYuODEwNSA3LjU0OTg0QzE2LjgxMDUgNS4xODk4NCAxNS4wNjA1IDMuMTQ5ODQgMTIuNzIwNSAyLjc5OTg0QzEyLjQ5MDUgMi43Njk4NCAxMi4yNjA1IDIuNzQ5ODQgMTIuMDMwNSAyLjc0OTg0WiIgZmlsbD0iIzAwMCIvPjwvc3ZnPgo=');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">SD-WAN</span><span class="vf-mega-menu__description">SD-WAN connects your WAN components to manage your network more intelligently and efficiently.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS41IDlINC41QzQuMDkgOSAzLjc1IDguNjYgMy43NSA4LjI1VjUuNzVDMy43NSA0LjY1IDQuNjUgMy43NSA1Ljc1IDMuNzVIOC4yNUM5LjM1IDMuNzUgMTAuMjUgNC42NSAxMC4yNSA1Ljc1VjguMjVDMTAuMjUgOC42NiA5LjkxIDkgOS41IDlaTTUuMjUgNy41SDguNzVWNS43NUM4Ljc1IDUuNDcgOC41MyA1LjI1IDguMjUgNS4yNUg1Ljc1QzUuNDcgNS4yNSA1LjI1IDUuNDcgNS4yNSA1Ljc1VjcuNVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNNyA1LjI1QzYuNTkgNS4yNSA2LjI1IDQuOTEgNi4yNSA0LjVWMkM2LjI1IDEuNTkgNi41OSAxLjI1IDcgMS4yNUM3LjQxIDEuMjUgNy43NSAxLjU5IDcuNzUgMlY0LjVDNy43NSA0LjkxIDcuNDEgNS4yNSA3IDUuMjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE5Ljc4IDIyLjc1MDFINC4yMkMyLjU4IDIyLjc1MDEgMS4yNSAyMS40MjAxIDEuMjUgMTkuNzgwMVY5LjUwMDExQzEuMjUgOC40MDAxMSAyLjE1IDcuNTAwMTEgMy4yNSA3LjUwMDExSDEwLjc1QzEwLjkyIDcuNTAwMTEgMTEuMDkgNy41MjAxMSAxMS4yNSA3LjU2MDExVjYuMTEwMTFDMTEuMjUgNS4yMTAxMSAxMS44MiA0LjM5MDExIDEyLjY2IDQuMDcwMTFMMTkuOCAxLjQwMDExQzIwLjQ3IDEuMTUwMTEgMjEuMjEgMS4yNDAxMSAyMS44IDEuNjUwMTFDMjIuMzkgMi4wNjAxMSAyMi43NCAyLjcyMDExIDIyLjc0IDMuNDQwMTFWMTkuNzgwMUMyMi43NCAyMS40MjAxIDIxLjQxIDIyLjc1MDEgMTkuNzcgMjIuNzUwMUgxOS43OFpNMTIuNzUgMjEuMjUwMUgxOS43OEMyMC41OSAyMS4yNTAxIDIxLjI1IDIwLjU5MDEgMjEuMjUgMTkuNzgwMVYzLjQzMDExQzIxLjI1IDMuMjEwMTEgMjEuMTQgMy4wMDAxMSAyMC45NiAyLjg4MDExQzIwLjc4IDIuNzUwMTEgMjAuNTQgMi43MzAxMSAyMC4zNCAyLjgwMDExTDEzLjIgNS40NzAxMUMxMi45NCA1LjU3MDExIDEyLjc2IDUuODIwMTEgMTIuNzYgNi4xMTAxMVYyMS4yNTAxSDEyLjc1Wk0zLjI1IDkuMDAwMTFDMi45NyA5LjAwMDExIDIuNzUgOS4yMjAxMSAyLjc1IDkuNTAwMTFWMTkuNzgwMUMyLjc1IDIwLjU5MDEgMy40MSAyMS4yNTAxIDQuMjIgMjEuMjUwMUgxMS4yNVY5LjUwMDExQzExLjI1IDkuMjIwMTEgMTEuMDMgOS4wMDAxMSAxMC43NSA5LjAwMDExSDMuMjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTYuNUg1LjEyMDEyQzQuNzEwMTIgMTYuNSA0LjM3MDEyIDE2LjE2IDQuMzcwMTIgMTUuNzVDNC4zNzAxMiAxNS4zNCA0LjcxMDEyIDE1IDUuMTIwMTIgMTVIOC44NzAxMkM5LjI4MDEyIDE1IDkuNjIwMTIgMTUuMzQgOS42MjAxMiAxNS43NUM5LjYyMDEyIDE2LjE2IDkuMjgwMTIgMTYuNSA4Ljg3MDEyIDE2LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTYuNUg1LjEyMDEyQzQuNzEwMTIgMTYuNSA0LjM3MDEyIDE2LjE2IDQuMzcwMTIgMTUuNzVDNC4zNzAxMiAxNS4zNCA0LjcxMDEyIDE1IDUuMTIwMTIgMTVIOC44NzAxMkM5LjI4MDEyIDE1IDkuNjIwMTIgMTUuMzQgOS42MjAxMiAxNS43NUM5LjYyMDEyIDE2LjE2IDkuMjgwMTIgMTYuNSA4Ljg3MDEyIDE2LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTguODcwMTIgMTIuNzVINS4xMjAxMkM0LjcxMDEyIDEyLjc1IDQuMzcwMTIgMTIuNDEgNC4zNzAxMiAxMkM0LjM3MDEyIDExLjU5IDQuNzEwMTIgMTEuMjUgNS4xMjAxMiAxMS4yNUg4Ljg3MDEyQzkuMjgwMTIgMTEuMjUgOS42MjAxMiAxMS41OSA5LjYyMDEyIDEyQzkuNjIwMTIgMTIuNDEgOS4yODAxMiAxMi43NSA4Ljg3MDEyIDEyLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik03IDIyLjc0OTlDNi41OSAyMi43NDk5IDYuMjUgMjIuNDA5OSA2LjI1IDIxLjk5OTlWMjAuMTI5OUM2LjI1IDE5LjcxOTkgNi41OSAxOS4zNzk5IDcgMTkuMzc5OUM3LjQxIDE5LjM3OTkgNy43NSAxOS43MTk5IDcuNzUgMjAuMTI5OVYyMS45OTk5QzcuNzUgMjIuNDA5OSA3LjQxIDIyLjc0OTkgNyAyMi43NDk5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNS4zMzAxIDE4LjMxQzE0LjkyMDEgMTguMzEgMTQuNTgwMSAxNy45NyAxNC41ODAxIDE3LjU2VjguNzI5OThDMTQuNTgwMSA4LjMxOTk4IDE0LjkyMDEgNy45Nzk5OCAxNS4zMzAxIDcuOTc5OThDMTUuNzQwMSA3Ljk3OTk4IDE2LjA4MDEgOC4zMTk5OCAxNi4wODAxIDguNzI5OThWMTcuNTZDMTYuMDgwMSAxNy45NyAxNS43NDAxIDE4LjMxIDE1LjMzMDEgMTguMzFaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE4LjY2OTkgMTguMzFDMTguMjU5OSAxOC4zMSAxNy45MTk5IDE3Ljk3IDE3LjkxOTkgMTcuNTZWOC43Mjk5OEMxNy45MTk5IDguMzE5OTggMTguMjU5OSA3Ljk3OTk4IDE4LjY2OTkgNy45Nzk5OEMxOS4wNzk5IDcuOTc5OTggMTkuNDE5OSA4LjMxOTk4IDE5LjQxOTkgOC43Mjk5OFYxNy41NkMxOS40MTk5IDE3Ljk3IDE5LjA3OTkgMTguMzEgMTguNjY5OSAxOC4zMVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K'); --vf-mega-menu-icon-active: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOC4yNSA0LjVINy43NVYyQzcuNzUgMS41OSA3LjQxIDEuMjUgNyAxLjI1QzYuNTkgMS4yNSA2LjI1IDEuNTkgNi4yNSAyVjQuNUg1Ljc1QzUuMDYgNC41IDQuNSA1LjA2IDQuNSA1Ljc1VjguMjVIOS41VjUuNzVDOS41IDUuMDYgOC45NCA0LjUgOC4yNSA0LjVaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTIxLjM4IDIuMjU5OTlDMjEgMS45OTk5OSAyMC41MSAxLjkyOTk5IDIwLjA3IDIuMDk5OTlMMTIuOTMgNC43Njk5OUMxMi4zNyA0Ljk3OTk5IDEyIDUuNTE5OTkgMTIgNi4xMDk5OVY5LjQ5OTk5QzEyIDguODA5OTkgMTEuNDQgOC4yNDk5OSAxMC43NSA4LjI0OTk5SDMuMjVDMi41NiA4LjI0OTk5IDIgOC44MDk5OSAyIDkuNDk5OTlWMTkuNzhDMiAyMS4wMSAzIDIyIDQuMjIgMjJINi4yNVYyMC4xM0M2LjI1IDE5LjcxIDYuNTggMTkuMzggNyAxOS4zOEM3LjQyIDE5LjM4IDcuNzUgMTkuNzEgNy43NSAyMC4xM1YyMkgxOS43OEMyMS4wMSAyMiAyMiAyMS4wMSAyMiAxOS43OFYzLjQyOTk5QzIyIDIuOTU5OTkgMjEuNzcgMi41Mjk5OSAyMS4zOCAyLjI1OTk5Wk04Ljg3IDE2LjVINS4xMkM0LjcxIDE2LjUgNC4zNyAxNi4xNiA0LjM3IDE1Ljc1QzQuMzcgMTUuMzQgNC43MSAxNSA1LjEyIDE1SDguODdDOS4yOCAxNSA5LjYyIDE1LjM0IDkuNjIgMTUuNzVDOS42MiAxNi4xNiA5LjI4IDE2LjUgOC44NyAxNi41Wk04Ljg3IDEyLjc1SDUuMTJDNC43MSAxMi43NSA0LjM3IDEyLjQxIDQuMzcgMTJDNC4zNyAxMS41OSA0LjcxIDExLjI1IDUuMTIgMTEuMjVIOC44N0M5LjI4IDExLjI1IDkuNjIgMTEuNTkgOS42MiAxMkM5LjYyIDEyLjQxIDkuMjggMTIuNzUgOC44NyAxMi43NVpNMTYuMDggMTcuNTZDMTYuMDggMTcuOTcgMTUuNzQgMTguMzEgMTUuMzMgMTguMzFDMTQuOTIgMTguMzEgMTQuNTggMTcuOTcgMTQuNTggMTcuNTZWOC43Mjk5OUMxNC41OCA4LjMxOTk5IDE0LjkyIDcuOTc5OTkgMTUuMzMgNy45Nzk5OUMxNS43NCA3Ljk3OTk5IDE2LjA4IDguMzE5OTkgMTYuMDggOC43Mjk5OVYxNy41NlpNMTkuNDEgMTcuNTZDMTkuNDEgMTcuOTcgMTkuMDcgMTguMzEgMTguNjYgMTguMzFDMTguMjUgMTguMzEgMTcuOTEgMTcuOTcgMTcuOTEgMTcuNTZWOC43Mjk5OUMxNy45MSA4LjMxOTk5IDE4LjI1IDcuOTc5OTkgMTguNjYgNy45Nzk5OUMxOS4wNyA3Ljk3OTk5IDE5LjQxIDguMzE5OTkgMTkuNDEgOC43Mjk5OVYxNy41NloiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Business Complexes</span></span></a></div><div class="vf-mega-menu__promo"><img class="vf-mega-menu__promo-image" src="/documents/31803/15334376/top-navigation-mega-menu-promo.jpg/5cf6997b-50ed-5ed0-c78d-c94797da57bb" alt><div class="vf-mega-menu__promo-content"><p class="vf-mega-menu__promo-title">Celebrate this Eid with Business Roaming plans</p><p class="vf-mega-menu__promo-description">This Eid, elevate your travel experience! Our Business Roaming plans are designed not just for your work needs but also to create unforgettable moments with your family. Celebrate together, no matter where your business takes you.</p><button type="button" class="vf-button vf-button--primary vf-button--block">Upgrade your plan</button></div></div></div></nav></#noparse>
			<#noparse><nav class="vf-mega-menu" id="top-navigation-menu-2" aria-label="Business Benefits" hidden><div class="vf-mega-menu__content"><div class="vf-mega-menu__secondary"><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTQgMjEuNzVIOC41QzUuNjEgMjEuNzUgMy4yNSAxOS40IDMuMjUgMTYuNVY2LjVDMy4yNSAzLjYgNS42MSAxLjI1IDguNSAxLjI1SDE1LjVDMTguMzkgMS4yNSAyMC43NSAzLjYgMjAuNzUgNi41VjEzLjQxQzIwLjc1IDEzLjY2IDIwLjYyIDEzLjkgMjAuNDEgMTQuMDRDMjAuMiAxNC4xOCAxOS45MyAxNC4yIDE5LjcgMTQuMUMxOS4xNiAxMy44NyAxOC41OCAxMy43NSAxNy45OSAxMy43NUMxNS42NSAxMy43NSAxMy43NCAxNS42NiAxMy43NCAxOEMxMy43NCAxOC45NCAxNC4wMyAxOS44MiAxNC41OSAyMC41NUMxNC43NiAyMC43OCAxNC43OSAyMS4wOCAxNC42NiAyMS4zNEMxNC41NCAyMS41OSAxNC4yOSAyMS43NSAxNCAyMS43NVpNOC41IDIuNzVDNi40MyAyLjc1IDQuNzUgNC40MyA0Ljc1IDYuNVYxNi41QzQuNzUgMTguNTcgNi40MyAyMC4yNSA4LjUgMjAuMjVIMTIuN0MxMi40IDE5LjU1IDEyLjI1IDE4Ljc5IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4LjQyIDEyLjI1IDE4Ljg0IDEyLjMgMTkuMjUgMTIuMzlWNi41QzE5LjI1IDQuNDMgMTcuNTcgMi43NSAxNS41IDIuNzVIOC41WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNCA2Ljc1SDEwQzkuNTkgNi43NSA5LjI1IDYuNDEgOS4yNSA2QzkuMjUgNS41OSA5LjU5IDUuMjUgMTAgNS4yNUgxNEMxNC40MSA1LjI1IDE0Ljc1IDUuNTkgMTQuNzUgNkMxNC43NSA2LjQxIDE0LjQxIDYuNzUgMTQgNi43NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTggMjMuNzVDMTYuMiAyMy43NSAxNC40OCAyMi44OSAxMy40IDIxLjQ1QzEyLjY1IDIwLjQ2IDEyLjI1IDE5LjI2IDEyLjI1IDE4QzEyLjI1IDE0LjgzIDE0LjgzIDEyLjI1IDE4IDEyLjI1QzE4Ljc5IDEyLjI1IDE5LjU2IDEyLjQxIDIwLjI5IDEyLjcyQzIyLjM5IDEzLjY1IDIzLjc1IDE1LjcyIDIzLjc1IDE4QzIzLjc1IDIxLjE3IDIxLjE3IDIzLjc1IDE4IDIzLjc1Wk0xOCAxMy43NUMxNS42NiAxMy43NSAxMy43NSAxNS42NiAxMy43NSAxOEMxMy43NSAxOC45NCAxNC4wNCAxOS44MiAxNC42IDIwLjU1QzE1LjQgMjEuNjIgMTYuNjcgMjIuMjUgMTggMjIuMjVDMjAuMzQgMjIuMjUgMjIuMjUgMjAuMzQgMjIuMjUgMThDMjIuMjUgMTYuMzIgMjEuMjUgMTQuNzggMTkuNyAxNC4xQzE5LjE2IDEzLjg3IDE4LjU5IDEzLjc1IDE4IDEzLjc1WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xNy45OTk4IDIwLjc1QzE3LjY5OTggMjAuNzUgMTcuNDA5OCAyMC42MSAxNy4yMjk4IDIwLjM5TDE1LjI1OTggMTguMjNMMTUuMjQ5OCAxOC4yMkMxNC45NTk4IDE3Ljg5IDE0LjkwOTggMTcuNDIgMTUuMTE5OCAxNy4wNUwxNi4wMzk4IDE1LjdDMTYuMjM5OCAxNS40MiAxNi41Mzk4IDE1LjI2IDE2Ljg2OTggMTUuMjZIMTkuMDk5OEMxOS40Mjk4IDE1LjI2IDE5LjcyOTggMTUuNDEgMTkuOTE5OCAxNS42OEwyMC44MTk4IDE2Ljk5QzIxLjA3OTggMTcuMzIgMjEuMDU5OCAxNy44NiAyMC43Mzk4IDE4LjIyTDE4LjcyOTggMjAuNDNDMTguNTI5OCAyMC42NCAxOC4yNjk4IDIwLjc1IDE3Ljk5OTggMjAuNzVaTTE4LjMzOTggMTkuMzhMMTguMzY5OCAxOS40MkMxOC4zNTk4IDE5LjQgMTguMzQ5OCAxOS4zOSAxOC4zMzk4IDE5LjM4Wk0xNi42Mjk4IDE3LjVMMTguMDA5OCAxOS4wMUwxOS4zNjk4IDE3LjUxTDE4Ljg0OTggMTYuNzVIMTcuMTM5OEwxNi42Mjk4IDE3LjVaTTE5LjU3OTggMTcuODJDMTkuNTg5OCAxNy44NCAxOS41OTk4IDE3Ljg2IDE5LjYxOTggMTcuODhMMTkuNTc5OCAxNy44MloiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Sherkety</span><span class="vf-mega-menu__description">Earn points on every bill payment and redeem them for credit, devices, or partner perks.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTEuOTk5OCAxMy4zMDA4QzExLjg2OTggMTMuMzAwOCAxMS43Mzk4IDEzLjI3MDkgMTEuNjE5OCAxMy4yMDA5TDIuNzg5ODUgOC4wOTA4OEMyLjQyOTg1IDcuODgwODggMi4zMDk4MyA3LjQyMDg1IDIuNTE5ODMgNy4wNjA4NUMyLjcyOTgzIDYuNzAwODUgMy4xNzk4MyA2LjU4MDgzIDMuNTQ5ODMgNi43OTA4M0wxMS45OTk4IDExLjY4MDhMMjAuMzk5OCA2LjgyMDg2QzIwLjc1OTggNi42MTA4NiAyMS4yMTk4IDYuNzQwODggMjEuNDI5OCA3LjA5MDg4QzIxLjYzOTggNy40NTA4OCAyMS41MDk4IDcuOTEwODUgMjEuMTU5OCA4LjEyMDg1TDEyLjM4OTkgMTMuMjAwOUMxMi4yNTk5IDEzLjI2MDkgMTIuMTI5OCAxMy4zMDA4IDExLjk5OTggMTMuMzAwOFoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTIgMjIuMzU5MUMxMS41OSAyMi4zNTkxIDExLjI1IDIyLjAxOTEgMTEuMjUgMjEuNjA5MVYxMi41MzkxQzExLjI1IDEyLjEyOTEgMTEuNTkgMTEuNzg5MSAxMiAxMS43ODkxQzEyLjQxIDExLjc4OTEgMTIuNzUgMTIuMTI5MSAxMi43NSAxMi41MzkxVjIxLjYwOTFDMTIuNzUgMjIuMDE5MSAxMi40MSAyMi4zNTkxIDEyIDIyLjM1OTFaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTEyLjAwMDEgMjIuNzVDMTEuMTIwMSAyMi43NSAxMC4yNTAxIDIyLjU2IDkuNTYwMTIgMjIuMThMNC4yMjAxMiAxOS4yMUMyLjc3MDEyIDE4LjQxIDEuNjQwMTQgMTYuNDggMS42NDAxNCAxNC44MlY5LjE2OTk4QzEuNjQwMTQgNy41MDk5OCAyLjc3MDEyIDUuNTkwMDIgNC4yMjAxMiA0Ljc4MDAyTDkuNTYwMTIgMS44MkMxMC45MzAxIDEuMDYgMTMuMDcwMSAxLjA2IDE0LjQ0MDEgMS44MkwxOS43ODAxIDQuNzg5OTdDMjEuMjMwMSA1LjU4OTk3IDIyLjM2MDEgNy41MTk5OSAyMi4zNjAxIDkuMTc5OTlWMTQuODNDMjIuMzYwMSAxNi40OSAyMS4yMzAxIDE4LjQxIDE5Ljc4MDEgMTkuMjJMMTQuNDQwMSAyMi4xOEMxMy43NTAxIDIyLjU2IDEyLjg4MDEgMjIuNzUgMTIuMDAwMSAyMi43NVpNMTIuMDAwMSAyLjc0OTk5QzExLjM3MDEgMi43NDk5OSAxMC43NTAxIDIuODggMTAuMjkwMSAzLjEzTDQuOTUwMTMgNi4wOTk5N0MzLjk5MDEzIDYuNjM5OTcgMy4xNDAxNCA4LjA2OTk5IDMuMTQwMTQgOS4xNzk5OVYxNC44M0MzLjE0MDE0IDE1LjkzIDMuOTkwMTMgMTcuMzcgNC45NTAxMyAxNy45MUwxMC4yOTAxIDIwLjg4QzExLjIwMDEgMjEuMzkgMTIuODAwMSAyMS4zOSAxMy43MTAxIDIwLjg4TDE5LjA1MDEgMTcuOTFDMjAuMDEwMSAxNy4zNyAyMC44NjAxIDE1Ljk0IDIwLjg2MDEgMTQuODNWOS4xNzk5OUMyMC44NjAxIDguMDc5OTkgMjAuMDEwMSA2LjYzOTk3IDE5LjA1MDEgNi4wOTk5N0wxMy43MTAxIDMuMTNDMTMuMjUwMSAyLjg4IDEyLjYzMDEgMi43NDk5OSAxMi4wMDAxIDIuNzQ5OTlaIiBmaWxsPSIjMDAwIi8+PHBhdGggZD0iTTE3LjAwMDIgMTMuOTkwNUMxNi41OTAyIDEzLjk5MDUgMTYuMjUwMiAxMy42NTA1IDE2LjI1MDIgMTMuMjQwNVYxMC4wMjA2TDcuMTMwMTggNC43NjA1NUM2Ljc3MDE4IDQuNTUwNTUgNi42NTAxNiA0LjA5MDU0IDYuODYwMTYgMy43NDA1NEM3LjA3MDE2IDMuMzgwNTQgNy41MjAxOCAzLjI2MDUyIDcuODgwMTggMy40NzA1MkwxNy4zNzAyIDguOTUwNTZDMTcuNjAwMiA5LjA4MDU2IDE3Ljc1MDIgOS4zMzA1MiAxNy43NTAyIDkuNjAwNTJWMTMuMjYwNkMxNy43NTAyIDEzLjY1MDYgMTcuNDEwMiAxMy45OTA1IDE3LjAwMDIgMTMuOTkwNVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K'); --vf-mega-menu-icon-active: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAuMjEgNy44MTk0NUwxMi41MSAxMi4yNzk1QzEyLjIgMTIuNDU5NSAxMS44MSAxMi40NTk1IDExLjQ5IDEyLjI3OTVMMy43ODk5NyA3LjgxOTQ1QzMuMjM5OTcgNy40OTk0NSAzLjA5OTk3IDYuNzQ5NDUgMy41MTk5NyA2LjI3OTQ1QzMuODA5OTcgNS45NDk0NSA0LjEzOTk3IDUuNjc5NDUgNC40ODk5NyA1LjQ4OTQ1TDkuOTA5OTcgMi40ODk0NUMxMS4wNyAxLjgzOTQ1IDEyLjk1IDEuODM5NDUgMTQuMTEgMi40ODk0NUwxOS41MyA1LjQ4OTQ1QzE5Ljg4IDUuNjc5NDUgMjAuMjEgNS45NTk0NSAyMC41IDYuMjc5NDVDMjAuOSA2Ljc0OTQ1IDIwLjc2IDcuNDk5NDUgMjAuMjEgNy44MTk0NVoiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTEuNDMgMTQuMTQwOVYyMC45NjA5QzExLjQzIDIxLjcyMDkgMTAuNjYgMjIuMjIwOSA5Ljk3OTk4IDIxLjg5MDlDNy45MTk5OCAyMC44ODA5IDQuNDQ5OTggMTguOTkwOSA0LjQ0OTk4IDE4Ljk5MDlDMy4yMjk5OCAxOC4zMDA5IDIuMjI5OTggMTYuNTYwOSAyLjIyOTk4IDE1LjEzMDlWOS45NzA4NkMyLjIyOTk4IDkuMTgwODYgMy4wNTk5OCA4LjY4MDg2IDMuNzM5OTggOS4wNzA4NkwxMC45MyAxMy4yNDA5QzExLjIzIDEzLjQzMDkgMTEuNDMgMTMuNzcwOSAxMS40MyAxNC4xNDA5WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0xMi41NzAxIDE0LjE0MDlWMjAuOTYwOUMxMi41NzAxIDIxLjcyMDkgMTMuMzQwMSAyMi4yMjA5IDE0LjAyMDEgMjEuODkwOUMxNi4wODAxIDIwLjg4MDkgMTkuNTUwMSAxOC45OTA5IDE5LjU1MDEgMTguOTkwOUMyMC43NzAxIDE4LjMwMDkgMjEuNzcwMSAxNi41NjA5IDIxLjc3MDEgMTUuMTMwOVY5Ljk3MDg2QzIxLjc3MDEgOS4xODA4NiAyMC45NDAxIDguNjgwODYgMjAuMjYwMSA5LjA3MDg2TDEzLjA3MDEgMTMuMjQwOUMxMi43NzAxIDEzLjQzMDkgMTIuNTcwMSAxMy43NzA5IDEyLjU3MDEgMTQuMTQwOVoiIGZpbGw9IiMwMDAiLz48L3N2Zz4K');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Engez</span><span class="vf-mega-menu__description">Your all-in-one digital platform designed to provide exclusive benefits and services tailored to support and grow your business.</span></span></a><a class="vf-mega-menu__item" href="#"><span class="vf-mega-menu__icon" aria-hidden="true" style="--vf-mega-menu-icon: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNOS43Nzk3NyAyMi43NUg0LjIyOTc3QzIuNTg5NzcgMjIuNzUgMS4yNTk3NyAyMS40MiAxLjI1OTc3IDE5Ljc4VjYuNDRDMS4yNTk3NyA0LjggMi41ODk3NyAzLjQ3IDQuMjI5NzcgMy40N0g5Ljc3OTc3QzExLjQxOTggMy40NyAxMi43NDk4IDQuOCAxMi43NDk4IDYuNDRWMTkuNzdDMTIuNzQ5OCAyMS40MSAxMS40MTk4IDIyLjc0IDkuNzc5NzcgMjIuNzRWMjIuNzVaTTQuMjE5NzcgNC45N0MzLjQwOTc3IDQuOTcgMi43NDk3NyA1LjYzIDIuNzQ5NzcgNi40NFYxOS43N0MyLjc0OTc3IDIwLjU4IDMuNDA5NzcgMjEuMjQgNC4yMTk3NyAyMS4yNEg5Ljc2OTc2QzEwLjU3OTggMjEuMjQgMTEuMjM5OCAyMC41OCAxMS4yMzk4IDE5Ljc3VjYuNDRDMTEuMjM5OCA1LjYzIDEwLjU3OTggNC45NyA5Ljc2OTc2IDQuOTdINC4yMTk3N1oiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTkuNzc5OCAyMi43NUgxNC4yMjk4QzEyLjU4OTggMjIuNzUgMTEuMjU5OCAyMS40MiAxMS4yNTk4IDE5Ljc4VjE0LjIzQzExLjI1OTggMTIuNTkgMTIuNTg5OCAxMS4yNiAxNC4yMjk4IDExLjI2SDE5Ljc3OThDMjEuNDE5OCAxMS4yNiAyMi43NDk4IDEyLjU5IDIyLjc0OTggMTQuMjNWMTkuNzhDMjIuNzQ5OCAyMS40MiAyMS40MTk4IDIyLjc1IDE5Ljc3OTggMjIuNzVaTTE0LjIxOTggMTIuNzVDMTMuNDA5OCAxMi43NSAxMi43NDk4IDEzLjQxIDEyLjc0OTggMTQuMjJWMTkuNzdDMTIuNzQ5OCAyMC41OCAxMy40MDk4IDIxLjI0IDE0LjIxOTggMjEuMjRIMTkuNzY5OEMyMC41Nzk4IDIxLjI0IDIxLjIzOTggMjAuNTggMjEuMjM5OCAxOS43N1YxNC4yMkMyMS4yMzk4IDEzLjQxIDIwLjU3OTggMTIuNzUgMTkuNzY5OCAxMi43NUgxNC4yMTk4WiIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik03LjAwMDcgNC45N0M2LjgxMDcgNC45NyA2LjYyMDcgNC45IDYuNDcwNyA0Ljc1TDQuMjUwNyAyLjUzQzMuOTYwNyAyLjI0IDMuOTYwNyAxLjc2IDQuMjUwNyAxLjQ3QzQuNTQwNyAxLjE4IDUuMDIwNyAxLjE4IDUuMzEwNyAxLjQ3TDcuMDAwNyAzLjE2TDguNjkwNyAxLjQ3QzguOTgwNyAxLjE4IDkuNDYwNyAxLjE4IDkuNzUwNyAxLjQ3QzEwLjA0MDcgMS43NiAxMC4wNDA3IDIuMjQgOS43NTA3IDIuNTNMNy41MzA3IDQuNzVDNy4zODA3IDQuOSA3LjE5MDcgNC45NyA3LjAwMDcgNC45N1oiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMTcuMDAwNyAxMi43NUMxNi44MTA3IDEyLjc1IDE2LjYyMDcgMTIuNjggMTYuNDcwNyAxMi41M0wxNC4yNTA3IDEwLjMxQzEzLjk2MDcgMTAuMDIgMTMuOTYwNyA5LjU0IDE0LjI1MDcgOS4yNUMxNC41NDA3IDguOTYgMTUuMDIwNyA4Ljk2IDE1LjMxMDcgOS4yNUwxNy4wMDA3IDEwLjk0TDE4LjY5MDcgOS4yNUMxOC45ODA3IDguOTYgMTkuNDYwNyA4Ljk2IDE5Ljc1MDcgOS4yNUMyMC4wNDA3IDkuNTQgMjAuMDQwNyAxMC4wMiAxOS43NTA3IDEwLjMxTDE3LjUzMDcgMTIuNTNDMTcuMzgwNyAxMi42OCAxNy4xOTA3IDEyLjc1IDE3LjAwMDcgMTIuNzVaIiBmaWxsPSIjMDAwIi8+PC9zdmc+Cg==');"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">Red Points</span></span></a></div><div class="vf-mega-menu__promo"><img class="vf-mega-menu__promo-image" src="/documents/31803/15334376/top-navigation-mega-menu-promo.jpg/5cf6997b-50ed-5ed0-c78d-c94797da57bb" alt><div class="vf-mega-menu__promo-content"><p class="vf-mega-menu__promo-title">Celebrate this Eid with Business Roaming plans</p><p class="vf-mega-menu__promo-description">This Eid, elevate your travel experience! Our Business Roaming plans are designed not just for your work needs but also to create unforgettable moments with your family. Celebrate together, no matter where your business takes you.</p><button type="button" class="vf-button vf-button--primary vf-button--block">Upgrade your plan</button></div></div></div></nav></#noparse>
		</header>
	</div>
</div>
<script>
<#noparse>
(function () {
var script = document.currentScript;
var root = (script && script.previousElementSibling) || document;
/* packages/components/src/components/top-navigation/top-navigation.js */
(function () {
const INITIALIZED = 'vfTopNavigationInit';

/**
 * Enhances every `.vf-top-navigation` inside `root` (or `root` itself).
 * Each `.vf-top-navigation__link[aria-controls]` toggles its `.vf-mega-menu`; Escape or a click outside closes it.
 * Safe to call multiple times; already-initialized navigations are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
function initTopNavigation(root = document) {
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
initTopNavigation(root);
})();
/* packages/components/src/components/mega-menu/mega-menu.js */
(function () {
const INITIALIZED = 'vfMegaMenuInit';

/**
 * Enhances every `.vf-mega-menu` inside `root` (or `root` itself).
 * Selecting a `.vf-mega-menu__primary` item with `aria-controls` shows the matching `.vf-mega-menu__secondary` panel.
 * Safe to call multiple times; already-initialized menus are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
function initMegaMenu(root = document) {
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
initMegaMenu(root);
})();
/* packages/components/src/components/segmented-tabs/segmented-tabs.js */
(function () {
const INITIALIZED = 'vfSegmentedTabsInit';

/**
 * Enhances every `.vf-segmented-tabs` inside `root` (or `root` itself):
 * click / Arrow / Home / End select a tab (roving tabindex) and dispatch a
 * bubbling `vf-tabs-change` event with `detail: { index, tab }`.
 * Safe to call multiple times; already-initialized controls are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
function initSegmentedTabs(root = document) {
  const cleanups = [];
  const controls =
    root instanceof Element && root.matches('.vf-segmented-tabs')
      ? [root]
      : root.querySelectorAll('.vf-segmented-tabs');

  controls.forEach((control) => {
    if (control.dataset[INITIALIZED]) return;
    control.dataset[INITIALIZED] = 'true';

    const tabs = () => [...control.querySelectorAll('.vf-segmented-tabs__tab')];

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
      const tab = event.target.closest('.vf-segmented-tabs__tab');
      if (tab && tab.getAttribute('aria-selected') !== 'true') select(tab);
    };

    const onKeydown = (event) => {
      const tab = event.target.closest('.vf-segmented-tabs__tab');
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
initSegmentedTabs(root);
})();
})();
</#noparse>
</script>
