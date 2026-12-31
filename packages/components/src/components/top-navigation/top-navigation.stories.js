import './top-navigation.css';
import '../button/button.css';
import '../icon-button/icon-button.css';
import '../segmented-tabs/segmented-tabs.css';
import '../mega-menu/mega-menu.css';
import { initTopNavigation } from './top-navigation.js';
import { initMegaMenu } from '../mega-menu/mega-menu.js';
import { initSegmentedTabs } from '../segmented-tabs/segmented-tabs.js';
import { MENUS, megaMenuHtml } from '../mega-menu/mega-menu.examples.js';
import logo from './assets/logo.svg';
import avatar from './assets/avatar.png';
import moon from './icons/moon.svg';
import search from './icons/search.svg';
import cart from './icons/cart.svg';

const SECONDARY = ['Personal', 'Business', 'Network Coverage Map', 'Vodafone Egypt Foundation', 'About Us'];
const ABOUT_US = ['About Vodafone', 'Executive Leadership', 'Latest News', 'Careers'];
const WITHOUT_ARROW = 'Business Benefits';

const focusClass =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[-3px] focus-visible:outline-[color:var(--vf-color-focus)]';
const secondaryLinkClass = `shrink-0 py-1 text-inherit no-underline whitespace-nowrap opacity-50 transition-opacity duration-150 hover:opacity-100 aria-[current=page]:opacity-100 ${focusClass} vf-top-navigation__secondary-link`;
const mainLinkClass = `inline-flex shrink-0 cursor-pointer items-center gap-1 border-0 bg-transparent px-2 py-1 text-inherit no-underline whitespace-nowrap [font:inherit] ${focusClass}`;

const toolHtml = (label, icon, extra = '') =>
  `<button type="button" class="relative inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-transparent bg-transparent p-0 text-[color:var(--vf-color-text-on-dark)] cursor-pointer hover:bg-[var(--vf-color-white-alpha-8)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]" data-vf-icon-button data-style="ghost" aria-label="${label}"><span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('${icon.replace(/'/g, '%27')}')"></span>${extra}</button>`;

const menuId = (i) => `top-navigation-menu-${i}`;

const linksHtml = (navigation) =>
  navigation === 'about us'
    ? ABOUT_US.map((label) => `\n      <a class="${mainLinkClass}" href="#">${label}</a>`).join('')
    : Object.keys(MENUS)
        .map(
          (label, i) =>
            `\n      <button type="button" class="${mainLinkClass}" data-vf-top-navigation-link aria-controls="${menuId(i)}" aria-expanded="false">${label.replace('&', '&amp;')}${
              label === WITHOUT_ARROW ? '' : '<span class="vf-top-navigation__arrow" aria-hidden="true"></span>'
            }</button>`
        )
        .join('');

const actionsHtml = (variant, showCartNotification) => {
  if (variant === 'no navlinks')
    return `
      <div class="vf-top-navigation__language inline-flex items-center gap-1 rounded-full bg-[var(--vf-color-neutral-700)] p-1" data-vf-segmented-tabs role="tablist" aria-label="Language">
        <button type="button" class="inline-flex h-8 shrink-0 items-center justify-center rounded-full border-0 bg-transparent px-3 font-[family-name:var(--vf-font-family)] text-sm font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] cursor-pointer aria-selected:bg-[var(--vf-color-neutral-600)]" data-vf-segmented-tab role="tab" aria-selected="true">En</button>
        <button type="button" class="inline-flex h-8 shrink-0 items-center justify-center rounded-full border-0 bg-transparent px-3 font-[family-name:var(--vf-font-family)] text-sm font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] cursor-pointer aria-selected:bg-[var(--vf-color-neutral-600)]" data-vf-segmented-tab role="tab" aria-selected="false">Ar</button>
      </div>`;
  const account =
    variant === 'logged in'
      ? `<button type="button" class="block size-10 cursor-pointer overflow-clip rounded-[12px] border-0 bg-[var(--vf-color-neutral-700)] p-0 ${focusClass}" aria-label="Account"><img class="block size-full object-cover" src="${avatar}" alt="" width="40" height="40" /></button>`
      : '<button type="button" class="inline-flex min-h-10 items-center justify-center gap-1 rounded-[12px] border border-transparent bg-[var(--vf-color-primary)] px-4 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] text-[color:var(--vf-color-on-primary)] whitespace-nowrap cursor-pointer overflow-clip focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]" data-vf-button data-variant="primary" data-lfr-field="Vf Button Primary">Login</button>';
  const notification = showCartNotification ? '<span class="vf-top-navigation__notification"></span>' : '';
  return `
      <div class="flex items-center gap-1">
        ${toolHtml('Toggle theme', moon)}
        ${toolHtml('Search', search)}
        ${toolHtml(showCartNotification ? 'Cart, has items' : 'Cart', cart, notification)}
      </div>
      ${account}`;
};

/* Mirrors the Figma "web / primaryTopNavigation". "no navlinks" exists only for the home navigation. */
export default {
  title: 'Components/Navigation/Top Navigation',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Requires JS for the mega menus: `import { initTopNavigation } from "@vf/static-catalog-components/components/top-navigation"` then call `initTopNavigation()`.',
      },
    },
    // Exported to Liferay as static markup: the menus are wired by id, which repeatable CMS fields cannot keep unique.
    liferay: { ignore: ['.vf-top-navigation__links', '.vf-mega-menu'] },
  },
  argTypes: {
    navigation: { control: 'inline-radio', options: ['home', 'about us'] },
    variant: { control: 'inline-radio', options: ['default', 'logged in', 'no navlinks'] },
    showBreadcrumbs: { name: 'show breadcrumbs', control: 'boolean' },
    showCartNotification: { name: 'show cart notification', control: 'boolean' },
  },
  args: { navigation: 'home', variant: 'default', showBreadcrumbs: false, showCartNotification: false },
  render: ({ navigation, variant, showBreadcrumbs, showCartNotification }) => {
    const mode = navigation === 'about us' && variant === 'no navlinks' ? 'default' : variant;
    const hasLinks = mode !== 'no navlinks';
    const active = navigation === 'about us' ? 'About Us' : 'Business';
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
<header class="relative box-border flex w-full flex-col border-b border-[color:var(--vf-color-border-subtle-dark)] font-[family-name:var(--vf-font-family)] text-sm font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)]" data-vf-top-navigation>
  <nav class="flex min-h-[25px] items-center gap-4 overflow-x-auto bg-[var(--vf-color-surface-elevated-dark)] px-8 [scrollbar-width:none] max-[820px]:px-4" aria-label="Secondary">${SECONDARY.map(
    (label) => `\n    <a class="${secondaryLinkClass}" href="#" data-lfr-field="Vf Top Navigation Secondary Link"${label === active ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('')}
  </nav>
  <div class="flex items-center gap-6 bg-[var(--vf-color-surface-dark)] px-8 py-3 max-[820px]:flex-wrap max-[820px]:gap-3 max-[820px]:px-4">
    <a class="block size-8 shrink-0 overflow-clip rounded-full ${focusClass} vf-top-navigation__logo" href="#"><img class="block size-full" src="${logo}" alt="Vodafone" width="32" height="32" data-lfr-field="Img" /></a>${
      hasLinks ? `\n    <nav class="flex min-w-0 flex-1 items-center gap-2 max-[820px]:order-1 max-[820px]:basis-full max-[820px]:overflow-x-auto max-[820px]:[scrollbar-width:none] vf-top-navigation__links" aria-label="Main">${linksHtml(navigation)}\n    </nav>` : ''
    }
    <div class="ml-auto flex shrink-0 items-center gap-4">${actionsHtml(mode, showCartNotification)}
    </div>
  </div>${
    showBreadcrumbs
      ? `
  <nav class="box-border flex min-h-[33px] flex-wrap items-center gap-1 bg-[var(--vf-color-surface-elevated-dark)] px-8 py-2 max-[820px]:px-4" aria-label="Breadcrumb">
    <a class="vf-top-navigation__breadcrumb inline-flex items-center gap-1 whitespace-nowrap text-[color:var(--vf-color-neutral-400)] no-underline hover:text-[color:var(--vf-color-text-on-dark)] ${focusClass}" href="#">Breadcrumb item</a>
    <span class="vf-top-navigation__breadcrumb inline-flex items-center gap-1 whitespace-nowrap text-[color:var(--vf-color-text-on-dark)]" aria-current="page">Breadcrumb item</span>
  </nav>`
      : ''
  }${hasLinks && navigation === 'home' ? Object.keys(MENUS).map((name, i) => megaMenuHtml(name, { id: menuId(i), hidden: true })).join('') : ''}
</header>`;
    initTopNavigation(wrapper);
    initMegaMenu(wrapper);
    initSegmentedTabs(wrapper);
    return wrapper;
  },
};

export const Default = {};
