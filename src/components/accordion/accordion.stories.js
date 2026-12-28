import './accordion.css';
import '../badge/badge.css';
import { initAccordion } from './accordion.js';

let uid = 0;

/*
 * Mirrors the Figma "web / faqAccordion": a stack of "web / accordionItemWithSlot" items (the first one expanded).
 * The item properties (variant, show caption / description / badge) apply to every item. The leading slot is not built yet.
 */
const ITEMS = [
  {
    title: 'Are mobile devices and masts safe?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    expanded: true,
  },
  {
    title: 'Why do we need masts?',
    content:
      'Mobile masts connect your device to the network. The more people use data, the more masts are needed to keep the signal strong and fast.',
  },
  {
    title: 'If the scientific evidence says devices and masts are safe, why are there still high levels of public concern?',
    content:
      'Public concern often comes from a lack of clear information. Independent health bodies regularly review the research and publish their findings.',
  },
  {
    title: 'What if I am still concerned?',
    content: 'You can read the independent guidance, or contact our support team and we will be happy to help.',
  },
  {
    title: 'What exactly are the emissions from mobile device masts?',
    content: 'Masts emit low-level radio waves, well below the limits set by international safety guidelines.',
  },
];

export default {
  title: 'Components/Accordion',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Requires JS: `import { initAccordion } from "@vf/static-catalog-components/components/accordion"` then call `initAccordion()`. Each item opens and closes independently.',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['with divider', 'without divider'] },
    showCaption: { name: 'show caption', control: 'boolean' },
    showDescription: { name: 'show description', control: 'boolean' },
    showBadge: { name: 'show badge', control: 'boolean' },
    onDark: { control: 'boolean', description: 'Dark surface (landing-page FAQ)' },
    caption: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    variant: 'without divider',
    showCaption: false,
    showDescription: false,
    showBadge: false,
    onDark: true,
    caption: 'Caption',
    description: 'Description',
  },
  render: (args) => {
    const group = ++uid;
    const itemClass = ['vf-accordion__item', args.variant === 'with divider' && 'vf-accordion__item--divider']
      .filter(Boolean)
      .join(' ');

    const items = ITEMS.map((item, i) => {
      const id = `vf-acc-${group}-${i}`;
      return `
  <div class="${itemClass}">
    <h3 class="vf-accordion__heading">
      <button type="button" class="vf-accordion__trigger" id="${id}-t" aria-expanded="${!!item.expanded}" aria-controls="${id}-p">
        <span class="vf-accordion__label-group">${args.showCaption ? `
          <span class="vf-accordion__caption">${args.caption}</span>` : ''}
          <span class="vf-accordion__text">
            <span class="vf-accordion__title">${item.title}</span>${args.showBadge ? '<span class="vf-badge vf-badge--neutral">Badge</span>' : ''}
          </span>${args.showDescription ? `
          <span class="vf-accordion__description">${args.description}</span>` : ''}
        </span>
        <span class="vf-accordion__chevron" aria-hidden="true"></span>
      </button>
    </h3>
    <div class="vf-accordion__panel" id="${id}-p" role="region" aria-labelledby="${id}-t"${item.expanded ? '' : ' hidden'}>${item.content}</div>
  </div>`;
    }).join('');

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<div class="vf-accordion${args.onDark ? ' vf-accordion--on-dark' : ''}">${items}
</div>`;
    initAccordion(wrapper);
    return wrapper;
  },
};

export const Default = {};
