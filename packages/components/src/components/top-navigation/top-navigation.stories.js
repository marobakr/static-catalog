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

const toolHtml = (label, icon, extra = '') =>
  `<button type="button" class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" aria-label="${label}"><span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('${icon.replace(/'/g, '%27')}')"></span>${extra}</button>`;

const menuId = (i) => `top-navigation-menu-${i}`;

const linksHtml = (navigation) =>
  navigation === 'about us'
    ? ABOUT_US.map((label) => `\n      <a class="vf-top-navigation__link" href="#">${label}</a>`).join('')
    : Object.keys(MENUS)
        .map(
          (label, i) =>
            `\n      <button type="button" class="vf-top-navigation__link" aria-controls="${menuId(i)}" aria-expanded="false">${label.replace('&', '&amp;')}${
              label === WITHOUT_ARROW ? '' : '<span class="vf-top-navigation__arrow" aria-hidden="true"></span>'
            }</button>`
        )
        .join('');

const actionsHtml = (variant, showCartNotification) => {
  if (variant === 'no navlinks')
    return `
      <div class="vf-segmented-tabs vf-segmented-tabs--on-dark vf-top-navigation__language" role="tablist" aria-label="Language">
        <button type="button" class="vf-segmented-tabs__tab" role="tab" aria-selected="true">En</button>
        <button type="button" class="vf-segmented-tabs__tab" role="tab" aria-selected="false">Ar</button>
      </div>`;
  const account =
    variant === 'logged in'
      ? `<button type="button" class="vf-top-navigation__avatar" aria-label="Account"><img src="${avatar}" alt="" width="40" height="40" /></button>`
      : '<button type="button" class="vf-button vf-button--primary">Login</button>';
  const notification = showCartNotification ? '<span class="vf-top-navigation__notification"></span>' : '';
  return `
      <div class="vf-top-navigation__tools">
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
<header class="vf-top-navigation">
  <nav class="vf-top-navigation__secondary" aria-label="Secondary">${SECONDARY.map(
    (label) => `\n    <a class="vf-top-navigation__secondary-link" href="#"${label === active ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('')}
  </nav>
  <div class="vf-top-navigation__bar">
    <a class="vf-top-navigation__logo" href="#"><img src="${logo}" alt="Vodafone" width="32" height="32" /></a>${
      hasLinks ? `\n    <nav class="vf-top-navigation__links" aria-label="Main">${linksHtml(navigation)}\n    </nav>` : ''
    }
    <div class="vf-top-navigation__actions">${actionsHtml(mode, showCartNotification)}
    </div>
  </div>${
    showBreadcrumbs
      ? `
  <nav class="vf-top-navigation__breadcrumbs" aria-label="Breadcrumb">
    <a class="vf-top-navigation__breadcrumb" href="#">Breadcrumb item</a>
    <span class="vf-top-navigation__breadcrumb" aria-current="page">Breadcrumb item</span>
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
