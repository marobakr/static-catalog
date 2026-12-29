/* Story-only markup for the mega menus in the Figma "Navigation Menu" flow. */
import promo from './assets/promo.png';

const ICONS = Object.fromEntries(
  Object.entries(import.meta.glob('./icons/*.svg', { eager: true, import: 'default' })).map(([path, url]) => [
    path.slice(8, -4),
    `url('${url.replace(/'/g, '%27')}')`,
  ])
);

const BUSINESS_COMMUNICATIONS = [
  { icon: 'message', title: 'Business SMS', description: 'Experience the power of an All-in-One communication solution.' },
  { icon: 'simcard', title: '010 Hotline', description: '010Hotline allows you to design your company’s voice service.' },
  { icon: 'personal', title: 'C-NAM' },
];

const MOBILE_PLANS = [
  { icon: 'vibrate', title: 'RED Business', description: 'Explore the latest insights and resources tailored by our skilled professionals.' },
  { icon: 'vip', title: 'Business Flex', description: 'New Flex Business bundle got bigger and will meet all your telecom needs and more!' },
];

const MOBILE_SERVICES = [
  { icon: 'data', title: 'Plus Business', description: 'With Plus Business you will enjoy much more Internet with the best price in Egypt!' },
  { icon: 'globe', title: 'Roaming', description: 'Stay connected with your family and loved ones with calls, SMS and unlimited Internet with no worries and at the best rates.' },
  { icon: 'simcard', title: 'International', description: 'Enjoy our services abroad!' },
];

const BROADBAND_SERVICES = [
  { icon: 'router', title: 'DSL', description: 'Strong internet connection helps businesses share data quickly and access the internet with ease.' },
  { icon: 'wifi-home', title: 'Home Wireless', description: 'Your new office ready to go with our high speed plug and play Home Wireless internet with no landline required' },
];

const ENTERPRISE_NETWORKS = [
  { icon: 'cloud', title: 'SD-WAN', description: 'SD-WAN connects your WAN components to manage your network more intelligently and efficiently.' },
  { icon: 'town', title: 'Business Complexes' },
];

export const MENUS = {
  'Mobile & Connectivity': {
    selected: 0,
    primary: [
      { icon: 'mobile', title: 'Mobile Plans', description: 'Check out our mobile plans optimised for businesses', items: MOBILE_PLANS },
      { icon: 'box', title: 'Mobile Services', items: MOBILE_SERVICES },
      { icon: 'wifi', title: 'Broadband Services', description: 'Explore our internet offerings that suit your business', items: BROADBAND_SERVICES },
      { icon: 'town', title: 'Enterprise Networks', items: ENTERPRISE_NETWORKS },
    ],
  },
  // Only Business Communications has Figma content; the other panels reuse the Mobile & Connectivity lists as placeholders.
  'Digital Solutions': {
    selected: 2,
    primary: [
      { icon: 'shop', title: 'Marketplace', description: 'Check out our products and offerings loved &amp; utilized by our industry partners.', items: MOBILE_PLANS },
      { icon: 'cloud', title: 'Cloud &amp; Hosting', description: 'Vodafone brings you the best in class local cloud, with a variety of IT services.', items: MOBILE_SERVICES },
      { icon: 'message', title: 'Business Communications', items: BUSINESS_COMMUNICATIONS },
      {
        icon: 'wifi-home',
        title: 'IoT &amp; Smart Solutions',
        description: 'Connect your devices seamlessly with our IoT connectivity and solutions.',
        items: BROADBAND_SERVICES,
      },
      { icon: 'generate', title: 'Artificial Intelligence', items: ENTERPRISE_NETWORKS },
    ],
  },
  'Business Benefits': {
    items: [
      { icon: 'vip', title: 'Sherkety', description: 'Earn points on every bill payment and redeem them for credit, devices, or partner perks.' },
      { icon: 'box', title: 'Engez', description: 'Your all-in-one digital platform designed to provide exclusive benefits and services tailored to support and grow your business.' },
      { icon: 'gift', title: 'Red Points' },
    ],
  },
};

export const PROMO = {
  title: 'Celebrate this Eid with Business Roaming plans',
  description:
    'This Eid, elevate your travel experience! Our Business Roaming plans are designed not just for your work needs but also to create unforgettable moments with your family. Celebrate together, no matter where your business takes you.',
  buttonLabel: 'Upgrade your plan',
};

const itemBody = ({ icon, title, description }) => {
  const active = ICONS[`${icon}-bold`];
  const style = `--vf-mega-menu-icon: ${ICONS[icon]};${active ? ` --vf-mega-menu-icon-active: ${active};` : ''}`;
  return `<span class="vf-mega-menu__icon" aria-hidden="true" style="${style}"></span><span class="vf-mega-menu__text"><span class="vf-mega-menu__title">${title}</span>${
    description ? `<span class="vf-mega-menu__description">${description}</span>` : ''
  }</span>`;
};

const linkHtml = (item) => `<a class="vf-mega-menu__item" href="#">${itemBody(item)}</a>`;

export function megaMenuHtml(name, { id = 'vf-mega-menu', hidden = false, promoContent = PROMO } = {}) {
  const menu = MENUS[name];
  const current = menu.selected ?? 0;
  const primary = menu.primary
    ? `
  <div class="vf-mega-menu__primary">${menu.primary
    .map((item, i) =>
      item.items
        ? `\n    <button type="button" class="vf-mega-menu__item" aria-controls="${id}-${i}" aria-expanded="${i === current}">${itemBody(item)}</button>`
        : `\n    ${linkHtml(item)}`
    )
    .join('')}
  </div>`
    : '';
  const panels = menu.primary
    ? menu.primary
        .map((item, i) =>
          item.items
            ? `\n    <div class="vf-mega-menu__secondary" id="${id}-${i}"${i === current ? '' : ' hidden'}>${item.items.map((link) => `\n      ${linkHtml(link)}`).join('')}\n    </div>`
            : ''
        )
        .join('')
    : `\n    <div class="vf-mega-menu__secondary">${menu.items.map((link) => `\n      ${linkHtml(link)}`).join('')}\n    </div>`;

  return `
<nav class="vf-mega-menu" id="${id}" aria-label="${name.replace('&', '&amp;')}"${hidden ? ' hidden' : ''}>${primary}
  <div class="vf-mega-menu__content">${panels}
    <div class="vf-mega-menu__promo">
      <img class="vf-mega-menu__promo-image" src="${promo}" alt="" />
      <div class="vf-mega-menu__promo-content">
        <p class="vf-mega-menu__promo-title">${promoContent.title}</p>
        <p class="vf-mega-menu__promo-description">${promoContent.description}</p>
        <button type="button" class="vf-button vf-button--primary vf-button--block">${promoContent.buttonLabel}</button>
      </div>
    </div>
  </div>
</nav>`;
}
