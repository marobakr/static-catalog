import './carousel.css';
import '../selection-card/selection-card.css';
import '../information-card/information-card.css';
import '../icon-button/icon-button.css';
import { initCarousel } from './carousel.js';
import banner from './assets/banner.png';
import tv1 from './assets/tv-1.png';
import tv2 from './assets/tv-2.png';
import tv3 from './assets/tv-3.png';
import tv4 from './assets/tv-4.png';
import tv5 from './assets/tv-5.png';
import cloudInfrastructure from '../selection-card/assets/cloud-infrastructure.png';
import securityServices from '../selection-card/assets/security-services.png';
import managedServices from '../selection-card/assets/managed-services.png';
import privateCloud from '../selection-card/assets/private-cloud.png';
import hyperscalers from '../selection-card/assets/hyperscalers.png';
import coLocation from '../selection-card/assets/co-location.png';
import virtualCloudInfrastructure from '../selection-card/assets/virtual-cloud-infrastructure.png';
import disasterRecovery from '../selection-card/assets/disaster-recovery.png';
import storageDiscs from '../selection-card/assets/storage-discs.png';
import banqueMisr from '../information-card/assets/banque-misr.png';
import maqr from '../information-card/assets/maqr.png';

const SLIDES = 5;

const CARDS = [
  { title: 'Cloud\nInfrastructure (IaaS)', description: 'Modernize your operations with agile, cost-effective infrastructure', image: cloudInfrastructure, crop: [1.6, 3.75, 96.8, 92.5] },
  { title: 'Security Services', description: 'Secure your data, systems, and users with enterprise-grade protection.', image: securityServices, crop: [6.83, 8.75, 86.34, 82.5] },
  { title: 'Professional &amp; Managed Services', description: 'Our experts are here to support every step of your cloud transformation journey.', image: managedServices, crop: [-4.67, 6.25, 109.34, 87.5] },
  { title: 'Private Cloud', description: 'Best-in-class software tools to streamline your business.', image: privateCloud, crop: [-3.1, 7.15, 105.71, 84.6] },
  { title: 'Hyperscalers', description: 'Best-in-class software tools to streamline your business.', image: hyperscalers, crop: [10.97, 10.98, 77.81, 77.81] },
  { title: 'Co-location', description: 'Best-in-class software tools to streamline your business.', image: coLocation, crop: [10.97, 10.98, 77.81, 77.81] },
];

const RECOVERY = {
  title: 'Rapid recovery of critical systems to ensure business continuity.',
  description: 'By having Disaster Recovery as a Service (DRaaS)',
};

const WIDE_CARDS = [
  { title: 'Scalable computing, storage &amp; networking on demand.', description: 'With Virtual Cloud Infrastructure', image: virtualCloudInfrastructure, crop: [18.55, -3.31, 62.94, 111.93] },
  { ...RECOVERY, image: disasterRecovery, crop: [0, -18.76, 100, 99.63] },
  { ...RECOVERY, image: storageDiscs, crop: [27.45, -13.47, 45.07, 120.18] },
];

const TRACKS = {
  'selection cards': { cards: CARDS, isWide: false },
  'wide selection cards': { cards: WIDE_CARDS, isWide: true },
};

const cardHtml = ({ title, description, image, crop: [x, y, w, h] }, isWide) => `
      <article class="box-border flex h-full w-full flex-col justify-end overflow-clip rounded-[20px] bg-[var(--vf-color-surface-dark)] p-6 font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)]">
        <div class="flex min-h-0 w-full flex-1 flex-col gap-4">
          <div class="flex min-h-0 flex-col gap-2 ${isWide ? 'flex-none' : 'flex-1'}">
            <div class="flex items-center justify-between">
              <h3 class="m-0 min-w-0 flex-1 text-xl font-semibold leading-[1.15] whitespace-pre-line">${title}</h3>${
                isWide
                  ? ''
                  : `
              <button type="button" class="vf-selection-card__action inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-[color:var(--vf-button-secondary-dark-border)] bg-transparent p-0 text-[color:var(--vf-color-text-on-dark)] cursor-pointer hover:border-transparent hover:bg-[var(--vf-color-white-alpha-8)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]" data-vf-icon-button data-style="outlined" aria-label="Open ${title.replace('\n', ' ')}"><span class="vf-icon-button__icon size-4" aria-hidden="true"></span></button>`
              }
            </div>
            <p class="m-0 text-base font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)]">${description}</p>
          </div>
          <div class="vf-selection-card__media relative w-full shrink-0 overflow-hidden ${isWide ? 'aspect-video' : 'aspect-square'}" style="--_x: ${x}%; --_y: ${y}%; --_w: ${w}%; --_h: ${h}%"><img src="${image}" alt="" /></div>
        </div>
      </article>`;

const BANQUE_MISR = {
  title: 'Banque Misr',
  description: 'Open an Express Account for your business online from anywhere with Banque Misr and enjoy your first year for free',
  logo: banqueMisr,
  crop: ' style="--_x: 0.12%; --_y: 23.91%; --_w: 99.76%; --_h: 52.18%"',
};
const MAQR = { title: 'Maqr', description: 'Up to 20% off daily and long-term rentals.', logo: maqr, crop: '' };
const INFO_CARDS = [BANQUE_MISR, MAQR, BANQUE_MISR, MAQR, MAQR];

const infoCardHtml = ({ title, description, logo, crop }) => `
      <article class="flex w-full max-w-[496px] min-h-[247px] flex-col items-start justify-between gap-4 overflow-clip rounded-[24px] bg-[var(--vf-color-surface-elevated-dark)] p-6 text-[color:var(--vf-color-text-on-dark)]">
        <div class="flex w-full items-center justify-between gap-4">
          <span class="flex size-12 shrink-0 items-center justify-center overflow-clip rounded-[12px] bg-white"><span class="vf-information-card__avatar-logo relative h-[49.83px] w-12 shrink-0 overflow-hidden"${crop}><img src="${logo}" alt="" /></span></span>
        </div>
        <div class="flex w-full flex-col items-start gap-4">
          <div class="flex w-full flex-col gap-1">
            <h3 class="m-0 font-[family-name:var(--vf-font-family)] text-xl font-semibold leading-[1.15] text-[color:var(--vf-color-text-on-dark)] [overflow-wrap:anywhere]">${title}</h3>
            <p class="m-0 font-[family-name:var(--vf-font-family)] text-sm font-normal leading-[1.15] text-[color:var(--vf-color-text-on-dark)] opacity-80 [overflow-wrap:anywhere]">${description}</p>
          </div>
        </div>
      </article>`;

const mediaClass = 'block w-full aspect-video rounded-[24px] object-cover';
const bannerSlide = () => `<img class="${mediaClass}" src="${banner}" alt="" width="1216" height="684" />`;

const showcaseSlide = () => `
<div class="vf-carousel__showcase flex items-center justify-center gap-4 py-6">
  <div class="vf-carousel__showcase-side w-[276px] flex-col gap-4 opacity-45">
    <img class="${mediaClass}" src="${tv1}" alt="" />
    <img class="${mediaClass}" src="${tv2}" alt="" />
  </div>
  <div class="vf-carousel__showcase-feature flex min-w-0 max-w-[598px] flex-1 flex-col items-center gap-4">
    <img class="${mediaClass}" src="${tv3}" alt="" />
    <h3 class="m-0 text-[1.5rem] font-semibold leading-[1.15]">Vodafone powering the Egypt team</h3>
    <p class="m-0 text-center text-[1.125rem] font-medium leading-[1.15] opacity-70">An enterprise mobility solution that unifies corporate voice, data, and device management under a globally available plan.</p>
  </div>
  <div class="vf-carousel__showcase-side w-[276px] flex-col gap-4 opacity-45">
    <img class="${mediaClass}" src="${tv4}" alt="" />
    <img class="${mediaClass}" src="${tv5}" alt="" />
  </div>
</div>`;

/*
 * Mirrors the Figma "webPattern / carouselContainer": a content slot (five examples from the landing page)
 * and the bottom action bar ("show indicator & actions", variant indicator | count).
 * "arrows only" is the indicator variant with its dots removed, as used with the wide selection cards.
 */
export default {
  title: 'Components/Carousel',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Requires JS: `import { initCarousel } from "@vf/static-catalog-components/components/carousel"` then call `initCarousel()`.',
      },
    },
  },
  argTypes: {
    content: { name: 'carouselContentSlot', control: 'inline-radio', options: ['image banner', 'tv commercials', ...Object.keys(TRACKS), 'information cards'] },
    showActions: { name: 'show indicator & actions', control: 'boolean' },
    actionBar: { name: 'action bar variant', control: 'inline-radio', options: ['indicator', 'count', 'arrows only'] },
  },
  args: { content: 'information cards', showActions: true, actionBar: 'indicator' },
  render: ({ content, showActions, actionBar }) => {
    const track = TRACKS[content];
    const isCentered = content === 'information cards';
    const slide = content === 'image banner' ? bannerSlide : showcaseSlide;
    const pages = isCentered ? INFO_CARDS.length : track ? track.cards.length : SLIDES;
    const body = isCentered
      ? `<div class="vf-carousel__content vf-carousel__content--centered w-full">
    <div class="vf-carousel__track vf-carousel__track--centered">${INFO_CARDS.map(infoCardHtml).join('')}
    </div>
  </div>`
      : track
      ? `<div class="vf-carousel__content vf-carousel__content--track w-full">
    <div class="vf-carousel__track${track.isWide ? ' vf-carousel__track--wide' : ''}">${track.cards.map((card) => cardHtml(card, track.isWide)).join('')}
    </div>
  </div>`
      : `<div class="vf-carousel__content w-full">${Array.from(
          { length: SLIDES },
          (_, i) => `
    <div class="vf-carousel__slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES}"${i ? ' hidden' : ''}>${slide()}</div>`
        ).join('')}
  </div>`;
    const arrowClass =
      'vf-carousel__arrow inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-[color:var(--vf-button-secondary-dark-border)] bg-transparent p-0 text-[color:var(--vf-color-text-on-dark)] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';
    const status = {
      count: '\n    <span class="vf-carousel__count text-sm font-medium leading-[1.15] whitespace-nowrap" aria-live="polite"></span>',
      indicator: `\n    <div class="vf-carousel__indicators flex items-center gap-2">${Array.from(
        { length: pages },
        (_, i) => `<button type="button" class="vf-carousel__indicator size-3 rounded-full border-0 bg-[var(--vf-color-neutral-200)] p-0 opacity-20 cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]" aria-label="Go to slide ${i + 1}" aria-current="${i === 0}"></button>`
      ).join('')}</div>`,
      'arrows only': '',
    }[actionBar];

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
<div class="vf-carousel flex w-full flex-col items-center justify-center gap-2 font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)]" role="group" aria-roledescription="carousel" aria-label="Carousel">
  ${body}${
    showActions
      ? `
  <div class="vf-carousel__actions flex items-center justify-center gap-3">
    <button type="button" class="${arrowClass} vf-carousel__arrow--prev" aria-label="Previous slide"></button>${status}
    <button type="button" class="${arrowClass} vf-carousel__arrow--next" aria-label="Next slide"></button>
  </div>`
      : ''
  }
</div>`;
    initCarousel(wrapper);
    return wrapper;
  },
};

export const Default = {};
