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
      <li class="vf-pricing-card__feature"><span class="vf-pricing-card__tick" aria-hidden="true"></span>${line}</li>`
      )
      .join('');

    const buttonClass = a.recommended ? 'vf-button--primary' : 'vf-button--secondary vf-button--on-dark';

    return `
<article class="vf-pricing-card${a.recommended ? ' vf-pricing-card--recommended' : ''}">${
      a.recommended
        ? `
  <div class="vf-pricing-card__callout" aria-hidden="true">
    <img class="vf-pricing-card__callout-arrow" src="${calloutArrow}" alt="" width="59" height="46" />
    <span class="vf-pricing-card__callout-label">${a.calloutLabel}</span>
  </div>`
        : ''
    }
  <header class="vf-pricing-card__header">
    <p class="vf-pricing-card__caption">${a.caption}</p>
    <p class="vf-pricing-card__price">${a.price}</p>
    <p class="vf-pricing-card__note">${a.note}</p>
    <p class="vf-pricing-card__plan">${a.plan}</p>
  </header>
  <div class="vf-pricing-card__body">
    <ul class="vf-pricing-card__features">${features}
    </ul>${
      a.showOttList
        ? `
    <ul class="vf-pricing-card__ott-list">${OTT_SETS[a.ottSet].map((key) => ottHtml(OTT[key])).join('')}
    </ul>`
        : ''
    }
  </div>
  <footer class="vf-pricing-card__footer">
    <button type="button" class="vf-button ${buttonClass} vf-button--block">${a.buttonLabel}</button>
    <button type="button" class="vf-button vf-button--tertiary vf-button--on-dark vf-button--block vf-pricing-card__demo">${a.secondaryButtonLabel}</button>
  </footer>
</article>`;
  },
};

export const Default = { args: { showOttList: false } };
