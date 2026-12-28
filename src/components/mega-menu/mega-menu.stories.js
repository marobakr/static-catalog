import './mega-menu.css';
import '../button/button.css';
import { initMegaMenu } from './mega-menu.js';
import { MENUS, PROMO, megaMenuHtml } from './mega-menu.examples.js';

/*
 * Mirrors the Figma "web / megaMenu". The three menus come from the "Navigation Menu" flow.
 * Business Benefits has no level-1-menu. In Digital Solutions only Business Communications has a level-2-menu in Figma.
 */
export default {
  title: 'Components/Navigation/Mega Menu',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Requires JS: `import { initMegaMenu } from "@vf/static-catalog-components/components/mega-menu"` then call `initMegaMenu()`.',
      },
    },
  },
  argTypes: {
    menu: { control: 'inline-radio', options: Object.keys(MENUS) },
    promoTitle: { name: 'promo title', control: 'text' },
    promoDescription: { name: 'promo desc', control: 'text' },
    promoButtonLabel: { name: 'promo button label', control: 'text' },
  },
  args: {
    menu: 'Mobile & Connectivity',
    promoTitle: PROMO.title,
    promoDescription: PROMO.description,
    promoButtonLabel: PROMO.buttonLabel,
  },
  render: ({ menu, promoTitle, promoDescription, promoButtonLabel }) => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = megaMenuHtml(menu, {
      promoContent: { title: promoTitle, description: promoDescription, buttonLabel: promoButtonLabel },
    });
    initMegaMenu(wrapper);
    return wrapper;
  },
};

export const Default = {};
