import './feature-card.css';
import '../button/button.css';
import background from './assets/background.png';
import brandLogo from './assets/brand-logo.svg';
import serviceImage from './assets/service-image.png';
import microsoft from './assets/microsoft.svg';
import smallServiceLogo from './assets/small-service-logo.png';

const transparentLg =
  'vf-feature-card__button box-border inline-flex min-h-12 w-[172px] items-center justify-center gap-1 rounded-[16px] border border-[color:var(--vf-button-transparent-border)] bg-[var(--vf-button-transparent-bg)] px-6 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] text-[color:var(--vf-color-on-primary)] whitespace-nowrap cursor-pointer overflow-clip backdrop-blur-[10px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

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
  render: (a) => {
    const top = a.contentPosition === 'above';
    return `
<article class="relative isolate box-border flex min-h-[500px] w-[292px] flex-col items-center overflow-clip rounded-[24px] text-center font-[family-name:var(--vf-font-family)] text-white ${
      top ? 'justify-start pt-8 pb-8' : 'justify-end pb-8'
    }">
  <img class="vf-feature-card__background absolute inset-0 -z-10 size-full object-cover" src="${background}" alt="" />${
    a.showMedia
      ? `
  <div class="vf-feature-card__media relative my-6 h-[196.34px] w-[247px] ${top ? 'mb-auto' : ''}" aria-hidden="true">
    <div class="vf-feature-card__tile vf-feature-card__tile--brand"><img src="${brandLogo}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--service"><img src="${serviceImage}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--microsoft"><img src="${microsoft}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--small"><img src="${smallServiceLogo}" alt="" /></div>
    <div class="vf-feature-card__tile vf-feature-card__tile--empty"></div>
  </div>`
      : ''
  }
  <div class="box-border flex w-full flex-col items-center justify-center gap-1 px-3 ${top ? 'order-first flex-none' : 'flex-1'}">
    <h3 class="m-0 w-[227px] text-2xl font-medium leading-[1.15]">${a.title}</h3>
    <p class="m-0 w-[227px] text-base font-normal leading-[1.15] opacity-80">${a.description}</p>
  </div>
  <button type="button" class="${transparentLg} mt-8" data-vf-button data-variant="transparent">${a.buttonLabel}</button>
</article>`;
  },
};

export const Default = {};
