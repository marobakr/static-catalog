import './accordion.css';
import '../badge/badge.css';
import { initAccordion } from './accordion.js';

let uid = 0;

/*
 * Mirrors the Figma "web / faqAccordion": a stack of "web / accordionItemWithSlot" items (the first one expanded).
 * The item properties (variant, show caption / description / badge) apply to every item. The leading slot is not built yet.
 * JS hooks are data attributes; class names that Liferay field extraction depends on stay last.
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
    const onDark = !!args.onDark;
    const titleColor = onDark ? 'text-[color:var(--vf-color-text-on-dark)]' : 'text-[color:var(--vf-color-neutral-900)]';
    const descColor = onDark ? 'text-[color:var(--vf-color-neutral-400)]' : 'text-[color:var(--vf-color-neutral-600)]';
    const itemClass = [
      'box-border overflow-clip px-6 py-4 rounded-[24px]',
      onDark ? 'bg-transparent' : 'bg-[var(--vf-color-neutral-25)]',
      titleColor,
      args.variant === 'with divider' &&
        (onDark ? 'border-b border-[color:var(--vf-color-border-subtle-dark)]' : 'border-b border-[color:var(--vf-color-neutral-200)]'),
    ]
      .filter(Boolean)
      .join(' ');

    const items = ITEMS.map((item, i) => {
      const id = `vf-acc-${group}-${i}`;
      return `
  <div class="${itemClass}" data-vf-accordion-item>
    <h3 class="m-0">
      <button type="button" class="m-0 flex w-full cursor-pointer items-center gap-4 border-0 bg-transparent p-0 text-start [font:inherit] text-inherit focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--vf-color-focus)] vf-accordion__trigger" data-vf-accordion-trigger id="${id}-t" aria-expanded="${!!item.expanded}" aria-controls="${id}-p">
        <span class="flex min-w-0 flex-1 flex-col gap-0.5">${args.showCaption ? `
          <span class="text-sm font-medium leading-[1.15] text-[color:var(--vf-color-primary)]">${args.caption}</span>` : ''}
          <span class="flex items-center gap-2">
            <span class="text-base font-medium leading-[1.15] ${titleColor}" data-lfr-field="Vf Accordion Title">${item.title}</span>${args.showBadge ? '<span class="vf-badge vf-badge--neutral">Badge</span>' : ''}
          </span>${args.showDescription ? `
          <span class="text-sm font-normal leading-[1.15] ${descColor}">${args.description}</span>` : ''}
        </span>
        <span class="vf-accordion__chevron" aria-hidden="true"></span>
      </button>
    </h3>
    <div class="pt-4 text-sm font-normal leading-[1.15] ${descColor} [&[hidden]]:hidden" id="${id}-p" role="region" aria-labelledby="${id}-t" data-lfr-field="Vf Accordion Panel" data-lfr-type="text"${item.expanded ? '' : ' hidden'}>${item.content}</div>
  </div>`;
    }).join('');

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<div class="flex flex-col gap-1 overflow-clip font-[family-name:var(--vf-font-family)]${
      onDark ? ' rounded-[24px] bg-[var(--vf-color-surface-elevated-dark)] vf-accordion--on-dark' : ''
    }">${items}
</div>`;
    initAccordion(wrapper);
    return wrapper;
  },
};

export const Default = {};
