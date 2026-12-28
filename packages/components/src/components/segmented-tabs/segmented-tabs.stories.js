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
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
<div class="vf-segmented-tabs${onDark ? ' vf-segmented-tabs--on-dark' : ''}" role="tablist" aria-label="Segmented tabs">${sampleLabels
      .slice(0, tabs)
      .map(
        (label, i) =>
          `<button type="button" role="tab" class="vf-segmented-tabs__tab" aria-selected="${i === selected - 1}">${showIcon ? iconHtml(icons[i % icons.length]) : ''}${label}</button>`
      )
      .join('')}</div>`;
    initSegmentedTabs(wrapper);
    return wrapper;
  },
};

export const Default = {};
