import './hero-section.css';
import '../section-intro/section-intro.css';
import '../button/button.css';
import background from './assets/background.png';
import valu from './assets/valu.png';
import buducloudIcon from './assets/buducloud-icon.png';
import buducloudText from './assets/buducloud-text.png';
import microsoft from './assets/microsoft.svg';
import cloudsoft from './assets/cloudsoft.png';
import opus from '../feature-card/assets/service-image.png';
import smartlyIcon from './assets/smartly-icon.png';
import smartlyText from './assets/smartly-text.png';

const logo = (name, src, alt) =>
  `<span class="vf-hero-section__logo vf-hero-section__logo--${name}"><img src="${src}" alt="${alt}" /></span>`;

const buducloud = `<span class="vf-hero-section__logo vf-hero-section__logo--buducloud">${logo('buducloud-icon', buducloudIcon, '')}${logo('buducloud-text', buducloudText, 'BuduCloud')}</span>`;

const LOGOS = [
  logo('valu', valu, 'ValU'),
  buducloud,
  logo('microsoft', microsoft, 'Microsoft'),
  logo('cloudsoft', cloudsoft, 'CloudSoft5'),
  logo('opus', opus, 'Opus'),
  `<span class="vf-hero-section__logo vf-hero-section__logo--smartly"><img src="${smartlyIcon}" alt="" /><img src="${smartlyText}" alt="Smartly" /></span>`,
  logo('valu', valu, ''),
  buducloud.replace('alt="BuduCloud"', 'alt=""'),
].join('');

const ALIGNMENTS = {
  'left centred': '',
  'left bottom': 'vf-hero-section--left-bottom',
  'top centred': 'vf-hero-section--top-centred',
  centred: 'vf-hero-section--centred',
};

/*
 * Mirrors the Figma "web / heroSection". The content is the Section Intro component.
 * Figma only has "with partner" for the left centred alignment, so the other alignments show the heading only.
 */
export default {
  title: 'Components/Hero Section',
  tags: ['autodocs'],
  argTypes: {
    align: { name: 'vertical align', control: 'inline-radio', options: Object.keys(ALIGNMENTS) },
    content: { control: 'inline-radio', options: ['with partner', 'heading'], description: '"with partner" applies to left centred' },
    showLeftGradient: { name: 'show left gradient', control: 'boolean' },
    showRightGradient: { name: 'show right gradient', control: 'boolean' },
    showCaption: { name: 'show caption?', control: 'boolean' },
    showSubheading: { name: 'show subheading?', control: 'boolean' },
    showSecondaryAction: { name: 'show secondary action?', control: 'boolean' },
    caption: { control: 'text' },
    heading: { control: 'text' },
    subheading: { control: 'text' },
    primaryLabel: { control: 'text' },
    secondaryLabel: { control: 'text' },
  },
  args: {
    align: 'left centred',
    content: 'with partner',
    showLeftGradient: false,
    showRightGradient: false,
    showCaption: true,
    showSubheading: true,
    showSecondaryAction: true,
    caption: 'Seasonal offers',
    heading: 'Transform Your Business with Vodafone Business’ Cloud & Security Services',
    subheading: 'Seamless connectivity, scalable cloud infrastructure, and end-to-end security,\nall in one place',
    primaryLabel: 'Explore cloud products',
    secondaryLabel: 'Request a demo',
  },
  render: (a) => {
    const isCentred = a.align === 'centred' || a.align === 'top centred';
    const hasPartners = a.content === 'with partner' && a.align === 'left centred';
    return `
<section class="vf-hero-section ${ALIGNMENTS[a.align]}">
  <img class="vf-hero-section__background" src="${background}" alt="" />${a.showLeftGradient ? '\n  <div class="vf-hero-section__scrim vf-hero-section__scrim--left"></div>' : ''}${a.showRightGradient ? '\n  <div class="vf-hero-section__scrim vf-hero-section__scrim--right"></div>' : ''}
  <div class="vf-hero-section__column">
    <div class="vf-section-intro vf-section-intro--on-dark${isCentred ? ' vf-section-intro--full' : ''}">
      <div class="vf-section-intro__text">${a.showCaption ? `\n        <p class="vf-section-intro__caption">${a.caption}</p>` : ''}
        <h2 class="vf-section-intro__title">${a.heading}</h2>${a.showSubheading ? `\n        <p class="vf-section-intro__description">${a.subheading}</p>` : ''}
      </div>
      <div class="vf-section-intro__actions">
        <button type="button" class="vf-button vf-button--primary vf-button--lg">${a.primaryLabel}</button>${a.showSecondaryAction ? `\n        <button type="button" class="vf-button vf-button--secondary vf-button--on-dark vf-button--lg">${a.secondaryLabel}</button>` : ''}
      </div>
    </div>${
      hasPartners
        ? `
    <div class="vf-hero-section__partners">
      <p class="vf-hero-section__partners-label">Our trusted partners</p>
      <div class="vf-hero-section__logos"><div class="vf-hero-section__logo-row">${LOGOS}</div></div>
    </div>`
        : ''
    }
  </div>
</section>`;
  },
};

export const Default = {};
