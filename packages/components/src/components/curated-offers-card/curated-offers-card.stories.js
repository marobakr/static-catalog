import './curated-offers-card.css';
import '../button/button.css';
import rings from './assets/rings.png';

const secondaryDarkLg =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-[16px] border border-[color:var(--vf-button-secondary-dark-border)] bg-[var(--vf-button-secondary-dark-bg)] px-6 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] text-[color:var(--vf-color-text-on-dark)] whitespace-nowrap cursor-pointer overflow-clip hover:border-transparent focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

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
<article class="vf-curated-offers-card relative box-border flex w-full max-w-[394.67px] flex-col overflow-clip rounded-[24px] bg-[var(--vf-color-surface-dark)] font-[family-name:var(--vf-font-family)] text-white">
  <div class="vf-curated-offers-card__header relative flex min-h-[200px] flex-col justify-end overflow-clip">
    <img class="vf-curated-offers-card__image" src="${rings}" alt="" width="200" height="200" />${
      badges.length
        ? `
    <ul class="m-0 mb-auto flex list-none flex-wrap items-start gap-2 p-6">${badges
      .map(
        (badge) =>
          `\n      <li class="inline-flex h-8 items-center overflow-clip rounded-[8px] bg-[var(--vf-color-surface-transparent-dark)] px-4 text-sm font-medium leading-[1.15] text-white whitespace-nowrap">${badge}</li>`
      )
      .join('')}
    </ul>`
        : ''
    }
    <div class="flex flex-col p-6">
      <p class="m-0 text-sm font-normal leading-[1.15] opacity-80">${caption}</p>
      <h3 class="m-0 text-[1.75rem] font-semibold leading-[1.146]">${title}</h3>
    </div>
  </div>
  <div class="flex flex-col items-start gap-3 p-6">
    <p class="m-0 line-clamp-3 min-h-14 overflow-hidden text-base font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)]">${description}</p>
    <button type="button" class="${secondaryDarkLg}" data-vf-button data-variant="secondary" data-on-dark>${buttonLabel}</button>
  </div>
</article>`;
  },
};

export const Default = {};
