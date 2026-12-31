import './support-section.css';
import '../button/button.css';

const transparentLg =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-[16px] border border-[color:var(--vf-button-transparent-border)] bg-[var(--vf-button-transparent-bg)] px-6 font-[family-name:var(--vf-font-family)] text-base font-medium leading-[1.15] text-[color:var(--vf-color-on-primary)] whitespace-nowrap cursor-pointer overflow-clip backdrop-blur-[10px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

export default {
  title: 'Components/Support Section',
  tags: ['autodocs'],
  argTypes: {
    heading: { control: 'text', description: 'Use a line break (Enter) for a second line' },
    subheading: { control: 'text' },
    buttonLabel: { control: 'text' },
  },
  args: {
    heading: 'Need assistance?\nWe’re here.',
    subheading: 'Access added business value through\nVodafone’s partner network.',
    buttonLabel: 'Request a call',
  },
  render: ({ heading, subheading, buttonLabel }) => `
<section class="box-border w-full px-8 py-6">
  <div class="box-border flex min-h-[400px] items-center justify-center overflow-clip rounded-[24px] bg-[linear-gradient(90deg,var(--vf-color-red-775)_-18.9%,var(--vf-color-primary)_128.7%)] px-4 py-10">
    <div class="flex w-full max-w-[1010px] flex-col items-center gap-8 text-center font-[family-name:var(--vf-font-family)] text-white [word-break:break-word]">
      <div class="flex w-full max-w-[1010px] flex-col gap-3">
        <h2 class="m-0 text-5xl font-normal leading-none">${heading.replace(/\n/g, '<br />')}</h2>
        <p class="m-0 text-2xl font-semibold leading-[1.15]">${subheading.replace(/\n/g, '<br />')}</p>
      </div>
      <div class="flex w-full max-w-[600px] items-center justify-center gap-4">
        <button type="button" class="${transparentLg}" data-vf-button data-variant="transparent"><span class="vf-button__icon vf-button__icon--microphone" aria-hidden="true"></span>${buttonLabel}</button>
      </div>
    </div>
  </div>
</section>`,
};

export const Default = {};
