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

const closeBtn =
  'inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[color:var(--vf-button-transparent-border)] bg-[var(--vf-color-white-alpha-8)] p-0 text-[color:var(--vf-color-text-on-dark)] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';
const btnBase =
  'inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-[12px] border px-4 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] whitespace-nowrap cursor-pointer overflow-clip focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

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
<div class="flex w-full max-w-[890px] flex-col overflow-clip rounded-t-[28px] bg-[var(--vf-color-surface-elevated-dark)] font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)]" role="dialog" aria-labelledby="vf-drawer-title" aria-describedby="vf-drawer-desc">
  <div class="flex items-start gap-4 px-8 pt-8 pb-4">
    <div class="flex min-w-0 flex-1 flex-col gap-1 self-center">
      <h2 class="m-0 text-base font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)]" id="vf-drawer-title">${title}</h2>
      <p class="m-0 max-w-[312px] text-xs font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)]" id="vf-drawer-desc">${description}</p>
    </div>
    <button type="button" class="${closeBtn}" data-vf-icon-button data-style="transparent" aria-label="Close"><span class="vf-icon-button__icon" aria-hidden="true"></span></button>
  </div>
  <div class="mt-2 px-8 py-4">
    <div class="grid grid-cols-2 gap-4 min-[640px]:grid-cols-4" role="radiogroup" aria-label="${title}">${industries
      .map(
        ([name, image]) => `
      <label class="box-border flex cursor-pointer flex-col items-center justify-center gap-2 overflow-clip rounded-[16px] bg-[var(--vf-color-surface-dark)] p-4">
        <span class="relative inline-flex w-full items-center gap-2 font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)] cursor-pointer" data-vf-radio data-on-dark>
          <input class="vf-radio__input" type="radio" name="drawer-industry" value="${name}"${name === selected ? ' checked' : ''} />
          <span class="vf-radio__control flex size-6 shrink-0 items-center justify-center box-border rounded-full border border-[color:var(--vf-color-border-strong-dark)] bg-[var(--vf-color-surface-elevated-dark)]"></span>
          <span class="whitespace-nowrap text-sm font-medium leading-[1.15]">${name}</span>
        </span>
        <img class="pointer-events-none block size-[114px] shrink-0 object-cover" src="${image}" alt="" width="114" height="114" />
      </label>`
      )
      .join('')}
    </div>
  </div>
  <div class="flex justify-end border-t border-[color:var(--vf-color-border-subtle-dark)] px-6 py-4">
    <div class="flex max-w-[400px] flex-1 basis-[400px] gap-3">
      <button type="button" class="${btnBase} border-[color:var(--vf-button-secondary-dark-border)] bg-transparent font-medium text-[color:var(--vf-color-text-on-dark)]" data-vf-button data-variant="tertiary" data-on-dark>Cancel</button>
      <button type="button" class="${btnBase} border-transparent bg-[var(--vf-color-primary)] text-[color:var(--vf-color-on-primary)]" data-vf-button data-variant="primary">Apply</button>
    </div>
  </div>
</div>`,
};

export const Default = {};
