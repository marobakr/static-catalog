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

/* packages/components/src/components/information-card/information-card.css */
.vf-information-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  gap: var(--vf-space-4);
  width: 100%;
  max-width: 394px;
  padding: var(--vf-space-5);
  overflow: clip;
  border-radius: var(--vf-radius-2xl);
  background: var(--vf-color-surface-transparent-dark);
  color: var(--vf-color-text-on-dark);
}

.vf-information-card__media {
  width: 100%;
  aspect-ratio: 346 / 235;
  overflow: hidden;
  border-radius: var(--vf-radius-xl);
}

.vf-information-card__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.vf-information-card__text {
  display: flex;
  flex-direction: column;
  gap: var(--vf-space-2);
  width: 100%;
}

.vf-information-card__title {
  margin: 0;
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-heading-sm);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-heading-sm);
  color: var(--vf-color-text-on-dark);
  overflow-wrap: anywhere;
}

.vf-information-card__description {
  margin: 0;
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-regular);
  line-height: var(--vf-line-height-body-sm);
  color: var(--vf-color-text-on-dark);
  opacity: var(--vf-opacity-80);
  overflow-wrap: anywhere;
}

/* Text link with trailing arrow */
.vf-information-card__cta {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: var(--vf-space-1);
  color: var(--vf-color-text-on-dark);
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-md);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-link);
  text-decoration: none;
  cursor: pointer;
}
.vf-information-card__cta-label {
  text-decoration: underline;
  text-decoration-skip-ink: auto;
  text-underline-position: from-font;
}
.vf-information-card__cta:hover .vf-information-card__cta-label {
  text-decoration-thickness: 2px;
}
.vf-information-card__cta:focus-visible {
  outline: 3px solid var(--vf-color-focus);
  outline-offset: 2px;
  border-radius: var(--vf-radius-sm);
}
.vf-information-card__cta-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiB2aWV3Qm94PSIwIDAgMjAgMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJhcnJvdy1yaWdodCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik03LjQyNDk4IDE3LjIyNUM3LjI2NjY1IDE3LjIyNSA3LjEwODMxIDE3LjE2NjcgNi45ODMzMSAxNy4wNDE3QzYuNzQxNjUgMTYuOCA2Ljc0MTY1IDE2LjQgNi45ODMzMSAxNi4xNTgzTDEyLjQxNjYgMTAuNzI1QzEyLjgxNjYgMTAuMzI1IDEyLjgxNjYgOS42NzUwMiAxMi40MTY2IDkuMjc1MDJMNi45ODMzMSAzLjg0MTY4QzYuNzQxNjUgMy42MDAwMiA2Ljc0MTY1IDMuMjAwMDIgNi45ODMzMSAyLjk1ODM1QzcuMjI0OTggMi43MTY2OCA3LjYyNDk4IDIuNzE2NjggNy44NjY2NSAyLjk1ODM1TDEzLjMgOC4zOTE2OEMxMy43MjUgOC44MTY2OCAxMy45NjY2IDkuMzkxNjggMTMuOTY2NiAxMEMxMy45NjY2IDEwLjYwODMgMTMuNzMzMyAxMS4xODMzIDEzLjMgMTEuNjA4M0w3Ljg2NjY1IDE3LjA0MTdDNy43NDE2NSAxNy4xNTgzIDcuNTgzMzEgMTcuMjI1IDcuNDI0OTggMTcuMjI1WiIgZmlsbD0iI0ZERkVGRSIvPgo8ZyBpZD0iVmVjdG9yXzIiIG9wYWNpdHk9IjAiPgo8L2c+CjwvZz4KPC9zdmc+Cg==") center / contain no-repeat;
  mask: url("data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiB2aWV3Qm94PSIwIDAgMjAgMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJhcnJvdy1yaWdodCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik03LjQyNDk4IDE3LjIyNUM3LjI2NjY1IDE3LjIyNSA3LjEwODMxIDE3LjE2NjcgNi45ODMzMSAxNy4wNDE3QzYuNzQxNjUgMTYuOCA2Ljc0MTY1IDE2LjQgNi45ODMzMSAxNi4xNTgzTDEyLjQxNjYgMTAuNzI1QzEyLjgxNjYgMTAuMzI1IDEyLjgxNjYgOS42NzUwMiAxMi40MTY2IDkuMjc1MDJMNi45ODMzMSAzLjg0MTY4QzYuNzQxNjUgMy42MDAwMiA2Ljc0MTY1IDMuMjAwMDIgNi45ODMzMSAyLjk1ODM1QzcuMjI0OTggMi43MTY2OCA3LjYyNDk4IDIuNzE2NjggNy44NjY2NSAyLjk1ODM1TDEzLjMgOC4zOTE2OEMxMy43MjUgOC44MTY2OCAxMy45NjY2IDkuMzkxNjggMTMuOTY2NiAxMEMxMy45NjY2IDEwLjYwODMgMTMuNzMzMyAxMS4xODMzIDEzLjMgMTEuNjA4M0w3Ljg2NjY1IDE3LjA0MTdDNy43NDE2NSAxNy4xNTgzIDcuNTgzMzEgMTcuMjI1IDcuNDI0OTggMTcuMjI1WiIgZmlsbD0iI0ZERkVGRSIvPgo8ZyBpZD0iVmVjdG9yXzIiIG9wYWNpdHk9IjAiPgo8L2c+CjwvZz4KPC9zdmc+Cg==") center / contain no-repeat;
}

/* Label over the image */
.vf-information-card__tag {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 var(--vf-space-4);
  overflow: clip;
  border-radius: var(--vf-radius-button-sm);
  background: var(--vf-color-black-alpha-48);
  color: var(--vf-color-on-primary);
  font-family: var(--vf-font-family);
  font-size: var(--vf-font-size-sm);
  font-weight: var(--vf-font-weight-medium);
  line-height: var(--vf-line-height-tight);
  white-space: nowrap;
}

/* type = "full bleed image": image fills the card, text sits over it on a blurred scrim. */
.vf-information-card--full-bleed {
  position: relative;
  gap: 0;
  padding: 0;
  aspect-ratio: 394.67 / 379;
  background: transparent;
}

.vf-information-card--full-bleed .vf-information-card__media {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: auto;
  height: 100%;
  aspect-ratio: 3 / 2;
  transform: translateX(-50%);
  border-radius: 0;
}

.vf-information-card__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 34.7%, var(--vf-color-black) 99.989%);
  pointer-events: none;
}
.vf-information-card__scrim::before {
  content: "";
  position: absolute;
  inset: 0;
  -webkit-backdrop-filter: blur(var(--vf-blur-scrim));
  backdrop-filter: blur(var(--vf-blur-scrim));
  -webkit-mask-image: linear-gradient(to bottom, transparent 34.7%, #000 99.989%);
  mask-image: linear-gradient(to bottom, transparent 34.7%, #000 99.989%);
}

.vf-information-card--full-bleed .vf-information-card__tag {
  position: absolute;
  top: var(--vf-space-6);
  left: var(--vf-space-5);
  z-index: 1;
}

.vf-information-card--full-bleed .vf-information-card__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--vf-space-4);
  width: 100%;
  padding: var(--vf-space-6) var(--vf-space-5);
}

/* type = "with avatar": brand avatar on top, text at the bottom.
 * Markup: __header > __avatar > __avatar-logo > img, then __bottom > (__text, __cta).
 * The logo image box can be cropped with --_x, --_y, --_w, --_h. */
.vf-information-card--avatar {
  justify-content: space-between;
  max-width: 496px;
  min-height: 247px;
  background: var(--vf-color-surface-elevated-dark);
}
.vf-information-card__header {
  display: flex;
  gap: var(--vf-space-4);
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.vf-information-card__avatar {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  overflow: clip;
  border-radius: var(--vf-radius-lg);
  background: var(--vf-color-white);
}
.vf-information-card__avatar-logo {
  position: relative;
  flex-shrink: 0;
  width: 48px;
  height: 49.83px;
  overflow: hidden;
}
.vf-information-card__avatar-logo img {
  position: absolute;
  top: var(--_y, 0);
  left: var(--_x, 0);
  width: var(--_w, 100%);
  height: var(--_h, 100%);
  max-width: none;
  object-fit: cover;
}
.vf-information-card__bottom {
  display: flex;
  flex-direction: column;
  gap: var(--vf-space-4);
  align-items: flex-start;
  width: 100%;
}
.vf-information-card--avatar .vf-information-card__text {
  gap: var(--vf-space-1);
}
.vf-information-card--avatar .vf-information-card__title {
  font-size: var(--vf-font-size-heading-md);
  font-weight: var(--vf-font-weight-semibold);
  line-height: var(--vf-line-height-heading-md);
}
</style>

<div class="vf-root">
	<article class="vf-information-card vf-information-card--full-bleed">
		<div class="vf-information-card__media" aria-hidden="true">
			<img class="vf-information-card__image" src="${VfInformationCardImage.getData()}" alt="Vf Information Card Image">
		</div>
		<div class="vf-information-card__scrim"></div>
		<div class="vf-information-card__content">
			<div class="vf-information-card__text">
				<h3 class="vf-information-card__title">${VfInformationCardTitle.getData()}</h3>
				<p class="vf-information-card__description">${VfInformationCardDescription.getData()}</p>
			</div>
			<a class="vf-information-card__cta" href="${VfInformationCardCtaUrl.getData()}">
				<span class="vf-information-card__cta-label">${VfInformationCardCtaLabel.getData()}</span>
				<span class="vf-information-card__cta-icon" aria-hidden="true"></span>
			</a>
		</div>
	</article>
</div>
