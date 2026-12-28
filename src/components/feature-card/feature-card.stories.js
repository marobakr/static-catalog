import './feature-card.css';
import '../button/button.css';
import background from './assets/background.png';
import brandLogo from './assets/brand-logo.svg';
import serviceImage from './assets/service-image.png';
import microsoft from './assets/microsoft.svg';
import smallServiceLogo from './assets/small-service-logo.png';

/*
 * Mirrors the Figma "webPattern / featureCard": mediaPlaceholderSlot + contentSlot.
 * `content position` moves the title and description below or above the image. The Figma layout is `below`.
 */
export default {
  title: 'Components/Cards/Feature Card',
  tags: ['autodocs'],
  argTypes: {
    contentPosition: { name: 'content position', control: 'inline-radio', options: ['below', 'above'] },
    showMedia: { name: 'mediaPlaceholderSlot', control: 'boolean' },
    title: { control: 'text' },
    description: { control: 'text' },
    buttonLabel: { control: 'text' },
  },
  args: {
    contentPosition: 'below',
    showMedia: true,
    title: 'Looking for a complete solution?',
    description: 'Check out our pre-configured bundles and save up to 30%',
    buttonLabel: 'View bundles',
  },
  render: (a) => `
<article class="vf-feature-card${a.contentPosition === 'above' ? ' vf-feature-card--content-top' : ''}">
  <img class="vf-feature-card__background" src="${background}" alt="" />${
    a.showMedia
      ? `
  <div class="vf-feature-card__media" aria-hidden="true">
    <div class="vf-feature-card__tile vf-feature-card__tile--brand"><img src="${brandLogo}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--service"><img src="${serviceImage}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--microsoft"><img src="${microsoft}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--small"><img src="${smallServiceLogo}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--empty"></div>
  </div>`
      : ''
  }
  <div class="vf-feature-card__content">
    <h3 class="vf-feature-card__title">${a.title}</h3>
    <p class="vf-feature-card__description">${a.description}</p>
  </div>
  <button type="button" class="vf-button vf-button--transparent vf-button--lg vf-feature-card__button">${a.buttonLabel}</button>
</article>`,
};

export const Default = {};
