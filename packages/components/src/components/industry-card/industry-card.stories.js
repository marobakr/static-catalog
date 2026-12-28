import './industry-card.css';
import '../radio-button/radio-button.css';
import allIndustries from './assets/all-industries.png';
import healthcare from './assets/healthcare.png';
import banking from './assets/banking.png';
import aerospace from './assets/aerospace.png';
import agriculture from './assets/agriculture.png';
import it from './assets/it.png';
import oilGas from './assets/oil-gas.png';
import retail from './assets/retail.png';

const industries = {
  'All Industries': allIndustries,
  Healthcare: healthcare,
  Banking: banking,
  Aerospace: aerospace,
  Agriculture: agriculture,
  IT: it,
  'Oil & Gas': oilGas,
  Retail: retail,
};

export default {
  title: 'Components/Cards/Industry Card',
  tags: ['autodocs'],
  argTypes: {
    industry: { control: 'select', options: Object.keys(industries) },
    selected: { control: 'boolean', description: 'Radio selected' },
  },
  args: { industry: 'Healthcare', selected: false },
  render: ({ industry, selected }) => `
<label class="vf-industry-card" style="width: 195px">
  <span class="vf-radio vf-radio--on-dark">
    <input class="vf-radio__input" type="radio" name="industry-story"${selected ? ' checked' : ''} />
    <span class="vf-radio__control"></span>
    <span class="vf-radio__label">${industry}</span>
  </span>
  <img class="vf-industry-card__image" src="${industries[industry]}" alt="" width="114" height="114" />
</label>`,
};

export const Default = {};
export const Selected = { args: { selected: true } };
