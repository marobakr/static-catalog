import './small-news-card.css';
import '../button/button.css';
import defaultImage from './assets/small-news-card.png';

const transparentBtn =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-[16px] border border-[color:var(--vf-button-transparent-border)] bg-[var(--vf-button-transparent-bg)] px-6 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] text-[color:var(--vf-color-on-primary)] whitespace-nowrap cursor-pointer overflow-clip backdrop-blur-[10px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

/* Mirrors the Figma "small news card" (type=default): tag slot + footer slot (caption, title, button). */
export default {
  title: 'Components/Cards/Small News Card',
  tags: ['autodocs'],
  argTypes: { image: { control: 'text' } },
  args: {
    image: defaultImage,
    tagLabel: 'Must read',
    caption: 'Video',
    titleStart: 'How to ',
    titleHighlight: 'improve',
    titleEnd: ' billing and invoicing efficiency',
    buttonLabel: 'Read now',
  },
  render: ({ image, tagLabel, caption, titleStart, titleHighlight, titleEnd, buttonLabel }) => `
<article class="relative flex aspect-[394.67/504] w-full max-w-[394.67px] flex-col justify-between overflow-clip rounded-[24px] bg-[var(--vf-color-surface-dark)] font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-on-primary)]">
  <div class="vf-small-news-card__media" aria-hidden="true">
    <img class="vf-small-news-card__image" src="${image}" alt="" />
  </div>
  <div class="relative z-[1] flex items-start gap-2 p-6">
    <span class="inline-flex h-8 items-center overflow-clip rounded-[8px] bg-[var(--vf-color-black-alpha-48)] px-4 font-[family-name:var(--vf-font-family)] text-sm font-medium leading-[1.15] text-[color:var(--vf-color-on-primary)] whitespace-nowrap">${tagLabel}</span>
  </div>
  <div class="relative z-[1] flex flex-col items-start gap-4 p-6">
    <div class="flex w-full flex-col">
      <p class="m-0 text-sm font-normal leading-[1.15]">${caption}</p>
      <h3 class="m-0 line-clamp-2 text-2xl font-semibold leading-[1.15]">${titleStart}<span class="text-[color:var(--vf-color-highlight-on-dark)]">${titleHighlight}</span>${titleEnd}</h3>
    </div>
    <button type="button" class="${transparentBtn}" data-vf-button data-variant="transparent">${buttonLabel}</button>
  </div>
</article>`,
};

export const Default = {};
