import './selection-card.css';
import '../icon-button/icon-button.css';
import illustration from './assets/email-vodafone.png';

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
<article class="vf-selection-card${imageDirection === 'top' ? ' vf-selection-card--image-top' : ''}" style="max-width: 292px">
  <div class="vf-selection-card__content">
    <div class="vf-selection-card__title">
      <div class="vf-selection-card__header">
        <h3 class="vf-selection-card__heading">${heading}</h3>${
          showAction
            ? `
        <button type="button" class="vf-icon-button vf-icon-button--outlined vf-icon-button--sm vf-selection-card__action" aria-label="Open ${heading}"><span class="vf-icon-button__icon" aria-hidden="true"></span></button>`
            : ''
        }
      </div>
      <p class="vf-selection-card__description">${description}</p>
    </div>
    <img class="vf-selection-card__image" src="${illustration}" alt="" width="244" height="244" />
  </div>
</article>`,
};

export const Default = {};
