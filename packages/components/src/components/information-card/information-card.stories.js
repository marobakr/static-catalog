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
 * data-lfr-field names keep existing Liferay structure ids when the markup is re-exported.
 */
const titleClass =
  'm-0 font-[family-name:var(--vf-font-family)] text-[18px] font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] [overflow-wrap:anywhere]';
const descriptionClass =
  'm-0 font-[family-name:var(--vf-font-family)] text-sm font-normal leading-[1.15] text-[color:var(--vf-color-text-on-dark)] opacity-80 [overflow-wrap:anywhere]';

const linkHtml = (href, label) => `
<a class="inline-flex items-center gap-1 self-start font-[family-name:var(--vf-font-family)] text-base font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] no-underline cursor-pointer focus-visible:rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)] vf-information-card__cta" href="${href}">
  <span class="underline [text-underline-position:from-font] vf-information-card__cta-label" data-lfr-field="Vf Information Card Cta Label">${label}</span>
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
<article class="flex w-full max-w-[496px] min-h-[247px] flex-col items-start justify-between gap-4 overflow-clip rounded-[24px] bg-[var(--vf-color-surface-elevated-dark)] p-6 text-[color:var(--vf-color-text-on-dark)]">
  <div class="flex w-full items-center justify-between gap-4">
    <span class="flex size-12 shrink-0 items-center justify-center overflow-clip rounded-[12px] bg-white"><span class="vf-information-card__avatar-logo relative h-[49.83px] w-12 shrink-0 overflow-hidden"><img src="${image}" alt="${imageAlt}" /></span></span>
  </div>
  <div class="flex w-full flex-col items-start gap-4">
    <div class="flex w-full flex-col gap-1">
      <h3 class="m-0 font-[family-name:var(--vf-font-family)] text-xl font-semibold leading-[1.15] text-[color:var(--vf-color-text-on-dark)] [overflow-wrap:anywhere]">${title}</h3>
      <p class="${descriptionClass}">${description}</p>
    </div>
    ${showLink ? linkHtml(linkHref, linkLabel) : ''}
  </div>
</article>`;
    if (type === 'full bleed image')
      return `
<article class="relative flex aspect-[394.67/379] w-full max-w-[394px] flex-col items-start justify-end overflow-clip rounded-[24px] text-[color:var(--vf-color-text-on-dark)]">
  <div class="absolute inset-y-0 left-1/2 h-full w-auto -translate-x-1/2 aspect-[3/2]" aria-hidden="true">
    <img class="block h-full w-full object-cover" src="${image}" alt="${imageAlt}" data-lfr-field="Vf Information Card Image" />
  </div>
  <div class="vf-information-card__scrim"></div>
  ${showTag ? `<span class="absolute top-8 left-6 z-[1] inline-flex h-8 items-center overflow-clip rounded-[8px] bg-[var(--vf-color-black-alpha-48)] px-4 font-[family-name:var(--vf-font-family)] text-sm font-medium leading-[1.15] text-white whitespace-nowrap">${tagLabel}</span>` : ''}
  <div class="relative z-[1] flex w-full flex-col items-start gap-4 px-6 py-8">
    <div class="flex w-full flex-col gap-2">
      <h3 class="${titleClass}" data-lfr-field="Vf Information Card Title">${title}</h3>
      <p class="${descriptionClass}" data-lfr-field="Vf Information Card Description">${description}</p>
    </div>
    ${linkHtml(linkHref, linkLabel)}
  </div>
</article>`;
    return `
<article class="flex w-full max-w-[394px] flex-col items-start justify-end gap-4 overflow-clip rounded-[24px] bg-[var(--vf-color-surface-transparent-dark)] p-6 text-[color:var(--vf-color-text-on-dark)]">
  <div class="aspect-[346/235] w-full overflow-hidden rounded-[16px]">
    <img class="block h-full w-full object-cover" src="${image}" alt="${imageAlt}" data-lfr-field="Vf Information Card Image" />
  </div>
  <div class="flex w-full flex-col gap-2">
    <h3 class="${titleClass}" data-lfr-field="Vf Information Card Title">${title}</h3>
    <p class="${descriptionClass}" data-lfr-field="Vf Information Card Description">${description}</p>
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
