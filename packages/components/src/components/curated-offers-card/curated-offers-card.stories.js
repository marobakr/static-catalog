import './curated-offers-card.css';
import '../button/button.css';
import rings from './assets/rings.png';

/* Mirrors the Figma "web / curatedOffersCard". The tagsSlot holds up to two tags and can be left out. */
export default {
  title: 'Components/Cards/Curated Offers Card',
  tags: ['autodocs'],
  argTypes: {
    showBadges: { name: 'show badges', control: 'boolean', description: 'Fills the tagsSlot (up to two tags)' },
    firstBadge: { name: 'badge 1', control: 'text' },
    secondBadge: { name: 'badge 2', control: 'text' },
    caption: { control: 'text' },
    title: { control: 'text' },
    description: { control: 'text' },
    buttonLabel: { name: 'button label', control: 'text' },
  },
  args: {
    showBadges: true,
    firstBadge: 'Frequently bought',
    secondBadge: 'Healthcare',
    caption: 'Plans',
    title: 'Red Business',
    description: 'We have the perfect plans for your needs. Read more about our Red Business plan and let us help you get the best plan.',
    buttonLabel: 'Know more',
  },
  render: ({ showBadges, firstBadge, secondBadge, caption, title, description, buttonLabel }) => {
    const badges = showBadges ? [firstBadge, secondBadge].filter(Boolean) : [];
    return `
<article class="vf-curated-offers-card">
  <div class="vf-curated-offers-card__header">
    <img class="vf-curated-offers-card__image" src="${rings}" alt="" width="200" height="200" />${
      badges.length
        ? `
    <ul class="vf-curated-offers-card__tags">${badges.map((badge) => `\n      <li class="vf-curated-offers-card__tag">${badge}</li>`).join('')}
    </ul>`
        : ''
    }
    <div class="vf-curated-offers-card__heading">
      <p class="vf-curated-offers-card__caption">${caption}</p>
      <h3 class="vf-curated-offers-card__title">${title}</h3>
    </div>
  </div>
  <div class="vf-curated-offers-card__footer">
    <p class="vf-curated-offers-card__description">${description}</p>
    <button type="button" class="vf-button vf-button--secondary vf-button--on-dark vf-button--lg">${buttonLabel}</button>
  </div>
</article>`;
  },
};

export const Default = {};
