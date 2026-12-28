import './information-card.css';
import containedImage from './assets/information-card.png';
import fullBleedImage from './assets/full-bleed-image.jpg';
import maqrLogo from './assets/maqr.png';

/*
 * Mirrors the Figma "web / informationCard" set.
 *   type: "contained image"  — image inset at the top, text below it
 *   type: "full bleed image" — image fills the card, text sits over it
 *   type: "with avatar"      — brand avatar at the top, text at the bottom
 * ("roaming details" and the avatar card's commerce badge are not implemented yet.)
 */
const linkHtml = (href, label) => `
<a class="vf-information-card__cta" href="${href}">
  <span class="vf-information-card__cta-label">${label}</span>
  <span class="vf-information-card__cta-icon" aria-hidden="true"></span>
</a>`;

export default {
  title: 'Components/Cards/Information Card',
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['contained image', 'full bleed image', 'with avatar'] },
    showTag: { control: 'boolean', description: 'Full bleed image only' },
    showLink: { control: 'boolean', description: 'With avatar only' },
    image: { control: 'text' },
  },
  args: {
    type: 'contained image',
    showTag: false,
    showLink: false,
    tagLabel: 'Must read',
    image: containedImage,
    imageAlt: '',
    title: 'Simple mobile and internet plans tailored for small teams',
    description:
      'Give your employees the minutes, data, and extras they need while keeping everything on one simplified business account, with clear billing and built-in benefits.',
    linkLabel: 'Manage business plans',
    linkHref: '#',
  },
  render: ({ type, showTag, showLink, tagLabel, image, imageAlt, title, description, linkLabel, linkHref }) => {
    if (type === 'with avatar')
      return `
<article class="vf-information-card vf-information-card--avatar">
  <div class="vf-information-card__header">
    <span class="vf-information-card__avatar"><span class="vf-information-card__avatar-logo"><img src="${image}" alt="${imageAlt}" /></span></span>
  </div>
  <div class="vf-information-card__bottom">
    <div class="vf-information-card__text">
      <h3 class="vf-information-card__title">${title}</h3>
      <p class="vf-information-card__description">${description}</p>
    </div>
    ${showLink ? linkHtml(linkHref, linkLabel) : ''}
  </div>
</article>`;
    if (type === 'full bleed image')
      return `
<article class="vf-information-card vf-information-card--full-bleed">
  <div class="vf-information-card__media" aria-hidden="true">
    <img class="vf-information-card__image" src="${image}" alt="${imageAlt}" />
  </div>
  <div class="vf-information-card__scrim"></div>
  ${showTag ? `<span class="vf-information-card__tag">${tagLabel}</span>` : ''}
  <div class="vf-information-card__content">
    <div class="vf-information-card__text">
      <h3 class="vf-information-card__title">${title}</h3>
      <p class="vf-information-card__description">${description}</p>
    </div>
    ${linkHtml(linkHref, linkLabel)}
  </div>
</article>`;
    return `
<article class="vf-information-card">
  <div class="vf-information-card__media">
    <img class="vf-information-card__image" src="${image}" alt="${imageAlt}" />
  </div>
  <div class="vf-information-card__text">
    <h3 class="vf-information-card__title">${title}</h3>
    <p class="vf-information-card__description">${description}</p>
  </div>
  ${linkHtml(linkHref, linkLabel)}
</article>`;
  },
};

export const ContainedImage = {};

export const FullBleedImage = {
  args: {
    type: 'full bleed image',
    image: fullBleedImage,
    title: 'Plans for every team',
    description: 'Choose from flexible business plans like Business Flex and RED Business to match how your teams work.',
    linkLabel: 'View Mobile Plans',
  },
};

export const WithAvatar = {
  args: {
    type: 'with avatar',
    image: maqrLogo,
    title: 'Maqr',
    description: 'Up to 20% off daily and long-term rentals.',
    linkLabel: 'Discover more',
  },
};
