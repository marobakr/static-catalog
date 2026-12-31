import './segmented-tabs.css';
import { initSegmentedTabs } from './segmented-tabs.js';
import router from './icons/router.svg';
import cloud from './icons/cloud.svg';
import wifiHome from './icons/wifi-home.svg';
import messageText from './icons/message-text.svg';
import generate from './icons/generate.svg';
import simcard from './icons/simcard.svg';

/*
 * Mirrors the Figma "web / segmentedTabs" set: `no of tabs` 2–10, `show icon`, first tab selected by default.
 * The six icons from Figma are reused for tabs 7–10.
 * JS keys off `data-vf-segmented-tabs` and `data-vf-segmented-tab`.
 */
const sampleLabels = [
  'Connectivity',
  'Cloud',
  'IoT',
  'Business SMS',
  'Artificial Intelligence',
  'Hotline',
  'Security',
  'Devices',
  'Roaming',
  'Offers',
];
const icons = [router, cloud, wifiHome, messageText, generate, simcard];

const iconHtml = (icon) =>
  `<span class="vf-segmented-tabs__icon" aria-hidden="true" style="--vf-segmented-tabs-icon: url('${icon.replace(/'/g, '%27')}')"></span>`;

export default {
  title: 'Components/Segmented Tabs',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Requires JS for keyboard support: `import { initSegmentedTabs } from "@vf/static-catalog-components/components/segmented-tabs"` then call `initSegmentedTabs()`.',
      },
    },
  },
  argTypes: {
    tabs: { name: 'no of tabs', control: 'select', options: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
    selected: { control: { type: 'number', min: 1, max: 10 }, description: 'Selected tab (1-based)' },
    showIcon: { name: 'show icon', control: 'boolean' },
    onDark: { control: 'boolean', description: 'Dark surface mode' },
  },
  args: { tabs: 6, selected: 1, showIcon: true, onDark: true },
  render: ({ tabs, selected, showIcon, onDark }) => {
    const tabClass = onDark
      ? 'inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-[8px] border-0 bg-transparent px-3 font-[family-name:var(--vf-font-family)] text-sm font-medium leading-[1.15] whitespace-nowrap cursor-pointer text-[color:var(--vf-color-neutral-400)] transition-[background-color,color] duration-150 ease-in-out aria-selected:bg-[var(--vf-color-surface-dark)] aria-selected:text-[color:var(--vf-color-text-on-dark)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]'
      : 'inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-[8px] border-0 bg-transparent px-3 font-[family-name:var(--vf-font-family)] text-sm font-medium leading-[1.15] whitespace-nowrap cursor-pointer text-[color:var(--vf-color-neutral-600)] transition-[background-color,color] duration-150 ease-in-out aria-selected:bg-[var(--vf-color-neutral-25)] aria-selected:text-[color:var(--vf-color-neutral-900)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
<div class="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-[12px] p-1 font-[family-name:var(--vf-font-family)] ${
      onDark ? 'bg-[var(--vf-color-neutral-700)]' : 'bg-[var(--vf-color-neutral-200)]'
    }" data-vf-segmented-tabs role="tablist" aria-label="Segmented tabs">${sampleLabels
      .slice(0, tabs)
      .map(
        (label, i) =>
          `<button type="button" role="tab" class="${tabClass}" data-vf-segmented-tab aria-selected="${i === selected - 1}">${showIcon ? iconHtml(icons[i % icons.length]) : ''}${label}</button>`
      )
      .join('')}</div>`;
    initSegmentedTabs(wrapper);
    return wrapper;
  },
};

export const Default = {};
