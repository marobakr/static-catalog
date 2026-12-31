import './bento-card.css';
import '../button/button.css';
import imageEnd from './assets/image-right.png';
import imageStart from './assets/image-left.png';
import illustration from './assets/illustration-rewards.png';

/*
 * Mirrors the Figma bento cards:
 *   image end   = bento-card-with-image    (image right, 1009 x 450)
 *   image start = bento-card-with-image-01 (image left,  598 x 400)
 *   centered    = bento-card-with-image-02 (centered text + corner illustration, 395 x 400)
 *                 with the illustration off it is the plain "content" frame.
 */
const layouts = {
  'image end': 'image-end',
  'image start': 'image-start',
  centered: 'centered',
};

const transparentLg =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-[16px] border border-[color:var(--vf-button-transparent-border)] bg-[var(--vf-button-transparent-bg)] px-6 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] text-[color:var(--vf-color-on-primary)] whitespace-nowrap cursor-pointer overflow-clip backdrop-blur-[10px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

function cardHtml({ layout, title, description, buttonLabel, image, showIllustration }) {
  const mod = layouts[layout];
  const text = `
    <div class="flex max-w-[600px] flex-col gap-2">
      <h3 class="m-0 text-[2rem] font-bold leading-[1.15]">${title}</h3>
      <p class="m-0 text-base font-normal leading-[1.15]">${description}</p>
    </div>
    <div class="flex items-center gap-4 ${mod === 'centered' ? 'justify-center' : ''}">
      <button type="button" class="${transparentLg}" data-vf-button data-variant="transparent">${buttonLabel}</button>
    </div>`;
  const figure =
    mod === 'image-end'
      ? `<div class="flex h-full shrink-0 basis-[48.56%] items-center justify-center max-md:h-[320px] max-md:basis-auto"><div class="vf-bento-card__media relative aspect-square w-full shrink-0 overflow-hidden" aria-hidden="true"><img class="vf-bento-card__image absolute max-w-none" src="${image}" alt="" /></div></div>`
      : `<div class="flex shrink-0 basis-[49.67%] flex-col justify-center max-md:h-[320px] max-md:basis-auto"><div class="vf-bento-card__media relative min-h-0 flex-1 overflow-visible" aria-hidden="true"><img class="vf-bento-card__image absolute max-w-none" src="${image}" alt="" /></div></div>`;
  const contentClass =
    mod === 'image-end'
      ? 'flex min-w-0 flex-1 flex-col justify-center gap-6 px-8 max-md:px-6 max-md:py-8'
      : mod === 'image-start'
        ? 'flex min-w-0 flex-1 flex-col gap-6 pt-10 pr-6 max-md:px-6 max-md:py-8'
        : 'flex w-full flex-col items-center gap-6 px-6 pt-10 pb-8 text-center';
  const content = `<div class="${contentClass}">${text}</div>`;
  const body =
    mod === 'image-end'
      ? content + figure
      : mod === 'image-start'
        ? figure + content
        : content + (showIllustration ? `<img class="vf-bento-card__illustration pointer-events-none absolute right-[-0.5px] bottom-0 size-[200px] object-cover" src="${illustration}" alt="" />` : '');
  const root =
    mod === 'centered'
      ? 'relative flex min-h-[400px] w-full overflow-clip rounded-[24px] bg-[var(--vf-color-surface-transparent-dark)] font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-on-primary)] backdrop-blur-[5px]'
      : `relative flex w-full overflow-clip rounded-[24px] bg-[var(--vf-color-surface-transparent-dark)] font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-on-primary)] backdrop-blur-[5px] max-md:flex-col ${
          mod === 'image-end' ? 'h-[450px] max-md:h-auto' : 'h-[400px] gap-4 max-md:h-auto'
        }`;
  return `<article class="${root}" data-vf-bento="${mod}">${body}</article>`;
}

const imageFor = { 'image end': imageEnd, 'image start': imageStart, centered: '' };

export default {
  title: 'Components/Cards/Bento Card',
  tags: ['autodocs'],
  argTypes: {
    layout: { control: 'select', options: Object.keys(layouts) },
    showIllustration: { control: 'boolean', description: 'Centered layout only' },
  },
  args: {
    layout: 'image end',
    title: 'Discover Red Business',
    description: 'Reward your whole team with streaming, lifestyle perks, and family sharing.',
    buttonLabel: 'Click here for more assistance',
    image: imageEnd,
    showIllustration: true,
  },
  render: (args) => cardHtml({ ...args, image: args.image || imageFor[args.layout] }),
};

export const ImageEnd = {};

export const ImageStart = {
  args: {
    layout: 'image start',
    title: 'Offer for you!',
    description: 'We have an offer personalized just for you. Redeem now and get a chance to get more discounts & perks.',
    buttonLabel: 'Claim the offer',
    image: imageStart,
  },
};

export const Centered = {
  args: {
    layout: 'centered',
    title: 'Redeem your points',
    description: "Stream, order, and travel - without a second bill. Everything's covered from EGP 980.",
    buttonLabel: 'Redeem now',
    image: '',
  },
};

/** The three cards as laid out on the page: one wide row, then two cards. */
export const BentoGrid = {
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: () => `<div class="mx-auto grid w-full max-w-[1009px] grid-cols-[598fr_395fr] gap-4 max-md:grid-cols-1 [&>*:first-child]:col-span-full">
${cardHtml({
  layout: 'image end',
  title: 'Discover Red Business',
  description: 'Reward your whole team with streaming, lifestyle perks, and family sharing.',
  buttonLabel: 'Click here for more assistance',
  image: imageEnd,
})}
${cardHtml({
  layout: 'image start',
  title: 'Offer for you!',
  description: 'We have an offer personalized just for you. Redeem now and get a chance to get more discounts & perks.',
  buttonLabel: 'Claim the offer',
  image: imageStart,
})}
${cardHtml({
  layout: 'centered',
  title: 'Redeem your points',
  description: "Stream, order, and travel - without a second bill. Everything's covered from EGP 980.",
  buttonLabel: 'Redeem now',
  showIllustration: true,
})}
</div>`,
};
