import './promo-banner.css';
import '../button/button.css';
import background from './assets/background.png';

const primaryLg =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-[16px] border border-transparent bg-[var(--vf-color-primary)] px-6 font-[family-name:var(--vf-font-family)] text-base font-medium leading-[1.15] text-[color:var(--vf-color-on-primary)] whitespace-nowrap cursor-pointer overflow-clip focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

export default {
  title: 'Components/Promo Banner',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    caption: { control: 'text' },
    heading: { control: 'text' },
    subheading: { control: 'text' },
    buttonLabel: { control: 'text' },
  },
  args: {
    caption: 'Seasonal offers',
    heading: 'Gift your employees a Samsung Galaxy S26 - save EGP 5,000',
    subheading: 'Save upto EGP 5,000 on bulk purchases of the Samsung Galaxy S26 with Red Business 980',
    buttonLabel: 'Start your gifting journey',
  },
  render: ({ caption, heading, subheading, buttonLabel }) => `
<section class="relative flex min-h-[832px] items-center overflow-clip bg-[var(--vf-color-surface-elevated-dark)] font-[family-name:var(--vf-font-family)]">
  <img class="absolute inset-0 size-full object-cover object-center" src="${background}" alt="" />
  <div class="relative box-border flex w-full max-w-[600px] flex-col justify-center self-stretch py-10 pl-8 max-[640px]:pr-8">
    <div class="flex w-full flex-col items-start gap-8 text-white [word-break:break-word]">
      <div class="flex w-full max-w-[600px] flex-col gap-3">
        <p class="m-0 text-base font-normal leading-[1.15]">${caption}</p>
        <h2 class="m-0 text-5xl font-normal leading-none">${heading}</h2>
        <p class="m-0 text-2xl font-semibold leading-[1.15]">${subheading}</p>
      </div>
      <div class="flex w-full max-w-[600px] items-center gap-4">
        <button type="button" class="${primaryLg}" data-vf-button data-variant="primary">${buttonLabel}</button>
      </div>
    </div>
  </div>
</section>`,
};

export const Default = {};
