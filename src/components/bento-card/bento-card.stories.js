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

function cardHtml({ layout, title, description, buttonLabel, image, showIllustration }) {
  const mod = layouts[layout];
  const text = `
    <div class="vf-bento-card__text">
      <h3 class="vf-bento-card__title">${title}</h3>
      <p class="vf-bento-card__description">${description}</p>
    </div>
    <div class="vf-bento-card__actions">
      <button type="button" class="vf-button vf-button--transparent vf-button--lg">${buttonLabel}</button>
    </div>`;
  const figure = `
    <div class="vf-bento-card__figure">
      <div class="vf-bento-card__media" aria-hidden="true"><img class="vf-bento-card__image" src="${image}" alt="" /></div>
    </div>`;
  const content = `<div class="vf-bento-card__content">${text}</div>`;
  const body =
    mod === 'image-end'
      ? content + figure
      : mod === 'image-start'
        ? figure + content
        : content +
          (showIllustration
            ? `<img class="vf-bento-card__illustration" src="${illustration}" alt="" />`
            : '');
  return `<article class="vf-bento-card vf-bento-card--${mod}">${body}</article>`;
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
  render: () => `<div class="vf-bento-grid">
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
