import './hero-section.css';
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

const btnBase =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-[16px] border px-6 font-[family-name:var(--vf-font-family)] text-base font-medium leading-[1.15] whitespace-nowrap cursor-pointer overflow-clip focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';
const primaryBtn = `${btnBase} border-transparent bg-[var(--vf-color-primary)] text-[color:var(--vf-color-on-primary)]`;
const secondaryDarkBtn = `${btnBase} border-[color:var(--vf-button-secondary-dark-border)] bg-[var(--vf-button-secondary-dark-bg)] text-[color:var(--vf-color-text-on-dark)] hover:border-transparent`;

/*
 * Mirrors the Figma "web / heroSection". The content is the Section Intro component.
 * Figma only has "with partner" for the left centred alignment, so the other alignments show the heading only.
 */
export default {
  title: 'Components/Hero Section',
  tags: ['autodocs'],
  argTypes: {
    align: { name: 'vertical align', control: 'inline-radio', options: ['left centred', 'left bottom', 'top centred', 'centred'] },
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
    const columnAlign = a.align === 'top centred' ? 'justify-start' : 'justify-center';
    const introJustify = a.align === 'left bottom' ? 'justify-end' : 'justify-center';
    return `
<section class="relative isolate box-border flex min-h-[832px] w-full flex-col items-start overflow-clip bg-[var(--vf-color-surface-dark)] font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)]">
  <img class="absolute inset-0 -z-10 size-full object-cover" src="${background}" alt="" />${
    a.showLeftGradient ? '\n  <div class="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--vf-color-surface-dark),transparent)]"></div>' : ''
  }${a.showRightGradient ? '\n  <div class="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--vf-color-surface-dark),transparent)]"></div>' : ''}
  <div class="box-border flex w-full flex-1 flex-col gap-8 py-10 pl-8 max-[640px]:px-4 max-[640px]:py-8 ${
    isCentred ? 'max-w-none items-center pr-8' : 'max-w-[600px] items-start'
  } ${columnAlign}">
    <div class="flex w-full flex-1 flex-col gap-8 ${isCentred ? 'flex-none items-center text-center' : `items-start ${introJustify}`} [word-break:break-word]">
      <div class="flex w-full flex-col gap-3 ${isCentred ? 'max-w-[1010px]' : 'max-w-[600px]'}">${a.showCaption ? `\n        <p class="m-0 text-base font-normal leading-[1.15]">${a.caption}</p>` : ''}
        <h2 class="m-0 text-5xl font-normal leading-none max-[640px]:text-[2rem]">${a.heading}</h2>${
          a.showSubheading ? `\n        <p class="m-0 whitespace-pre-line text-2xl font-semibold leading-[1.15] max-[640px]:text-[18px]">${a.subheading}</p>` : ''
        }
      </div>
      <div class="flex w-full flex-wrap items-center gap-4 ${isCentred ? 'max-w-[600px] justify-center' : 'max-w-[600px]'}">
        <button type="button" class="${primaryBtn}" data-vf-button data-variant="primary">${a.primaryLabel}</button>${
          a.showSecondaryAction ? `\n        <button type="button" class="${secondaryDarkBtn}" data-vf-button data-variant="secondary" data-on-dark">${a.secondaryLabel}</button>` : ''
        }
      </div>
    </div>${
      hasPartners
        ? `
    <div class="vf-hero-section__partners flex w-full flex-col gap-3">
      <p class="m-0 text-base font-normal leading-[1.15]">Our trusted partners</p>
      <div class="vf-hero-section__logos"><div class="vf-hero-section__logo-row">${LOGOS}</div></div>
    </div>`
        : ''
    }
  </div>
</section>`;
  },
};

export const Default = {};
