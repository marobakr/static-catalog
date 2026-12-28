import './bottom-drawer.css';
import '../button/button.css';
import '../icon-button/icon-button.css';
import '../radio-button/radio-button.css';
import '../industry-card/industry-card.css';
import allIndustries from '../industry-card/assets/all-industries.png';
import healthcare from '../industry-card/assets/healthcare.png';
import banking from '../industry-card/assets/banking.png';
import aerospace from '../industry-card/assets/aerospace.png';
import agriculture from '../industry-card/assets/agriculture.png';
import it from '../industry-card/assets/it.png';
import oilGas from '../industry-card/assets/oil-gas.png';
import retail from '../industry-card/assets/retail.png';

const industries = [
  ['All Industries', allIndustries],
  ['Healthcare', healthcare],
  ['Banking', banking],
  ['Aerospace', aerospace],
  ['Agriculture', agriculture],
  ['IT', it],
  ['Oil & Gas', oilGas],
  ['Retail', retail],
];

export default {
  title: 'Components/Bottom Drawer',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The drawer sheet only (header, body slot, footer). Fixed positioning, backdrop and focus handling belong to the host page. The story fills the body slot with industry cards.',
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    selected: { control: 'select', options: ['None', ...industries.map(([name]) => name)] },
  },
  args: {
    title: 'Choose your industry',
    description: 'Choose the industry to personalize and tailor your website experience',
    selected: 'Healthcare',
  },
  render: ({ title, description, selected }) => `
<div class="vf-bottom-drawer" role="dialog" aria-labelledby="vf-drawer-title" aria-describedby="vf-drawer-desc">
  <div class="vf-bottom-drawer__header">
    <div class="vf-bottom-drawer__heading">
      <h2 class="vf-bottom-drawer__title" id="vf-drawer-title">${title}</h2>
      <p class="vf-bottom-drawer__description" id="vf-drawer-desc">${description}</p>
    </div>
    <button type="button" class="vf-icon-button vf-icon-button--neutral vf-icon-button--transparent" aria-label="Close"><span class="vf-icon-button__icon" aria-hidden="true"></span></button>
  </div>
  <div class="vf-bottom-drawer__body">
    <div class="vf-bottom-drawer__grid" role="radiogroup" aria-label="${title}">${industries
      .map(
        ([name, image]) => `
      <label class="vf-industry-card">
        <span class="vf-radio vf-radio--on-dark">
          <input class="vf-radio__input" type="radio" name="drawer-industry" value="${name}"${name === selected ? ' checked' : ''} />
          <span class="vf-radio__control"></span>
          <span class="vf-radio__label">${name}</span>
        </span>
        <img class="vf-industry-card__image" src="${image}" alt="" width="114" height="114" />
      </label>`
      )
      .join('')}
    </div>
  </div>
  <div class="vf-bottom-drawer__footer">
    <div class="vf-bottom-drawer__actions">
      <button type="button" class="vf-button vf-button--tertiary vf-button--on-dark">Cancel</button>
      <button type="button" class="vf-button vf-button--primary">Apply</button>
    </div>
  </div>
</div>`,
};

export const Default = {};
