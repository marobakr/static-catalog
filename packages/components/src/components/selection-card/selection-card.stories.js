import './selection-card.css';
import '../icon-button/icon-button.css';
import illustration from './assets/email-vodafone.png';

const actionBtn =
  'vf-selection-card__action inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-[color:var(--vf-button-secondary-dark-border)] bg-transparent p-0 text-[color:var(--vf-color-text-on-dark)] cursor-pointer hover:border-transparent hover:bg-[var(--vf-color-white-alpha-8)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

/* Mirrors the Figma "web / selectionCard" set: image direction (bottom | top) and show action. */
export default {
  title: 'Components/Cards/Selection Card',
  tags: ['autodocs'],
  argTypes: {
    imageDirection: { name: 'image direction', control: 'inline-radio', options: ['bottom', 'top'] },
    showAction: { name: 'show action', control: 'boolean' },
    heading: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    imageDirection: 'bottom',
    showAction: false,
    heading: 'Reach out to us',
    description: 'Available 24*7. Reach out to support@vodafone.com',
  },
  render: ({ imageDirection, showAction, heading, description }) => `
<article class="box-border flex w-full flex-col justify-end overflow-clip rounded-[20px] bg-[var(--vf-color-surface-elevated-dark)] p-6 font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)]" style="max-width: 292px">
  <div class="flex min-h-0 w-full flex-1 flex-col gap-4 ${imageDirection === 'top' ? 'flex-col-reverse' : ''}">
    <div class="flex min-h-0 flex-1 flex-col gap-2">
      <div class="flex items-center justify-between">
        <h3 class="m-0 min-w-0 flex-1 text-xl font-semibold leading-[1.15] whitespace-pre-line">${heading}</h3>${
          showAction
            ? `
        <button type="button" class="${actionBtn}" data-vf-icon-button data-style="outlined" aria-label="Open ${heading}"><span class="vf-icon-button__icon size-4" aria-hidden="true"></span></button>`
            : ''
        }
      </div>
      <p class="m-0 text-base font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)]">${description}</p>
    </div>
    <img class="block aspect-square w-full shrink-0 object-contain" src="${illustration}" alt="" width="244" height="244" />
  </div>
</article>`,
};

export const Default = {};
