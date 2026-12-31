import './pricing-card.css';
import '../button/button.css';
import calloutArrow from './callout-arrow.svg';
import watchIt from './assets/watch-it.png';
import osn from './assets/osn.png';
import anghami from './assets/anghami.png';
import primeVideo from './assets/prime-video.png';
import tod from './assets/tod.png';
import yangoPlay from './assets/yango-play.png';
import netflix from './assets/netflix.svg';
import spotify from './assets/spotify.png';
import disneyPlus from './assets/disney-plus.png';
import mubi from './assets/mubi.png';
import hboMax from './assets/hbo-max.png';
import zara from './assets/zara.jpg';

const BLACK = '--_bg: var(--vf-color-black);';
const OTT = {
  watchIt: { src: watchIt, alt: 'WATCH IT' },
  osn: { src: osn, alt: 'OSN+' },
  anghami: { src: anghami, alt: 'Anghami' },
  primeVideo: { src: primeVideo, alt: 'Prime Video', mod: 'bordered', style: '--_bg: var(--vf-color-white); --_x: -0.63px; --_y: 6.25px; --_w: 41.25px; --_h: 27.5px;' },
  tod: { src: tod, alt: 'TOD' },
  yangoPlay: { src: yangoPlay, alt: 'Yango Play', style: '--_x: -50.67%; --_y: -0.34%; --_w: 201.34%; --_h: 100.67%;' },
  netflix: { src: netflix, alt: 'Netflix' },
  spotify: { src: spotify, alt: 'Spotify', style: `${BLACK} --_x: 11px; --_y: 11px; --_w: 18px; --_h: 18px;` },
  disneyPlus: { src: disneyPlus, alt: 'Disney+', style: `${BLACK} --_x: 4px; --_y: 4px; --_w: 32px; --_h: 32px; --_fit: contain;` },
  mubi: { src: mubi, alt: 'MUBI', mod: 'sm-radius' },
  hboMax: { src: hboMax, alt: 'HBO Max', mod: 'sm-radius', style: `${BLACK} --_x: -5px; --_y: -5px; --_w: 50px; --_h: 50px;` },
  zara: { src: zara, alt: 'Zara', mod: 'sm-radius bordered' },
};

const OTT_SETS = {
  '3 images': ['watchIt', 'osn', 'anghami'],
  '5 images': ['watchIt', 'osn', 'anghami', 'yangoPlay', 'netflix'],
  '12 images': Object.keys(OTT),
};

const ottHtml = ({ src, alt, mod = '', style }) => {
  const classes = ['vf-pricing-card__ott', ...mod.split(' ').filter(Boolean).map((m) => `vf-pricing-card__ott--${m}`)].join(' ');
  return `
      <li class="${classes}"${style ? ` style="${style}"` : ''}><img src="${src}" alt="${alt}" /></li>`;
};

const FEATURES = [
  'Access files anywhere',
  'Advanced Data Loss Prevention (DLP)',
  'Advanced Security',
  'e-Discovery',
];

const btnBase =
  'flex min-h-10 w-full items-center justify-center gap-1 rounded-[12px] border px-4 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] whitespace-nowrap cursor-pointer overflow-clip focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

/*
 * One "pricing card" for both Figma instances:
 * 11036:132349 (default) and 11036:132350 (recommended: primary button + "Most popular!").
 * The customise button label is a control. `recommended` turns on the callout and the primary button.
 * `show ottList` adds the overlapping logos under the features (11012:27453 and its neighbours).
 */
export default {
  title: 'Components/Cards/Pricing Card',
  tags: ['autodocs'],
  argTypes: {
    recommended: { control: 'boolean', description: 'Recommended card: primary button and "Most popular!" callout' },
    showOttList: { name: 'show ottList', control: 'boolean', description: 'Images under the feature list' },
    ottSet: { name: 'ottListSlot', control: 'inline-radio', options: Object.keys(OTT_SETS), if: { arg: 'showOttList' } },
    caption: { control: 'text' },
    price: { control: 'text' },
    note: { control: 'text' },
    plan: { control: 'text' },
    features: { control: 'text', description: 'One feature per line' },
    buttonLabel: { name: 'Select and customize', control: 'text' },
    secondaryButtonLabel: { control: 'text' },
    calloutLabel: { control: 'text' },
  },
  args: {
    recommended: false,
    showOttList: true,
    ottSet: '3 images',
    caption: 'Starting From',
    price: 'EGP 200',
    note: 'This tool will be $11/ month in USD',
    plan: 'One Drive Plan 1',
    features: FEATURES.join('\n'),
    buttonLabel: 'Select and customize',
    secondaryButtonLabel: 'Request a demo',
    calloutLabel: 'Most popular!',
  },
  render: (a) => {
    const features = a.features
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map(
        (line) => `
      <li class="box-border flex min-h-[33px] items-center gap-2 py-2 text-sm font-normal leading-[1.15]"><span class="vf-pricing-card__tick" aria-hidden="true"></span>${line}</li>`
      )
      .join('');

    const primary = `${btnBase} border-transparent bg-[var(--vf-color-primary)] text-[color:var(--vf-color-on-primary)]`;
    const secondary = `${btnBase} border-[color:var(--vf-button-secondary-dark-border)] bg-[var(--vf-button-secondary-dark-bg)] text-[color:var(--vf-color-text-on-dark)] hover:border-transparent`;
    const tertiary = `${btnBase} border-[color:var(--vf-button-secondary-dark-bg)] bg-transparent text-[color:var(--vf-color-text-on-dark)] font-medium`;

    return `
<article class="relative box-border flex w-full max-w-[394.67px] flex-col overflow-visible rounded-[20px] border border-[color:var(--vf-color-border-subtle-dark)] bg-[var(--vf-color-surface-dark)] font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)] ${
      a.recommended ? 'mt-12' : ''
    }">${
      a.recommended
        ? `
  <div class="vf-pricing-card__callout" aria-hidden="true">
    <img class="vf-pricing-card__callout-arrow" src="${calloutArrow}" alt="" width="59" height="46" />
    <span class="vf-pricing-card__callout-label">${a.calloutLabel}</span>
  </div>`
        : ''
    }
  <header class="flex flex-col items-center justify-center rounded-t-[20px] py-12 text-center">
    <p class="m-0 text-sm font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)]">${a.caption}</p>
    <p class="m-0 text-[2.25rem] font-bold leading-[1.147]">${a.price}</p>
    <p class="m-0 text-sm font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)]">${a.note}</p>
    <p class="mt-3 mb-0 text-xl font-semibold leading-[1.15]">${a.plan}</p>
  </header>
  <div class="flex flex-1 flex-col gap-6 px-8 py-6">
    <ul class="m-0 flex list-none flex-col gap-1 p-0">${features}
    </ul>${
      a.showOttList
        ? `
    <ul class="vf-pricing-card__ott-list">${OTT_SETS[a.ottSet].map((key) => ottHtml(OTT[key])).join('')}
    </ul>`
        : ''
    }
  </div>
  <footer class="flex flex-col gap-3 rounded-b-[20px] p-8">
    <button type="button" class="${a.recommended ? primary : secondary}" data-vf-button data-variant="${a.recommended ? 'primary' : 'secondary'}"${
      a.recommended ? '' : ' data-on-dark'
    }>${a.buttonLabel}</button>
    <button type="button" class="${tertiary}" data-vf-button data-variant="tertiary" data-on-dark>${a.secondaryButtonLabel}</button>
  </footer>
</article>`;
  },
};

export const Default = { args: { showOttList: false } };
