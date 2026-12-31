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

const radioHtml = (industry, selected) => `
    <span class="relative inline-flex w-full items-center gap-2 font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)] cursor-pointer" data-vf-radio data-on-dark>
      <input class="vf-radio__input" type="radio" name="industry-story"${selected ? ' checked' : ''} />
      <span class="vf-radio__control flex size-6 shrink-0 items-center justify-center box-border rounded-full border border-[color:var(--vf-color-border-strong-dark)] bg-[var(--vf-color-surface-elevated-dark)]"></span>
      <span class="whitespace-nowrap text-sm font-medium leading-[1.15]">${industry}</span>
    </span>`;

export default {
  title: 'Components/Cards/Industry Card',
  tags: ['autodocs'],
  argTypes: {
    industry: { control: 'select', options: Object.keys(industries) },
    selected: { control: 'boolean', description: 'Radio selected' },
  },
  args: { industry: 'Healthcare', selected: false },
  render: ({ industry, selected }) => `
<label class="box-border flex cursor-pointer flex-col items-center justify-center gap-2 overflow-clip rounded-[16px] bg-[var(--vf-color-surface-dark)] p-4" style="width: 195px">
  ${radioHtml(industry, selected)}
  <img class="pointer-events-none block size-[114px] shrink-0 object-cover" src="${industries[industry]}" alt="" width="114" height="114" />
</label>`,
};

export const Default = {};
export const Selected = { args: { selected: true } };
