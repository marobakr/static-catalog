import './section-intro.css';
import '../button/button.css';
import brandLogo from './brand-logo.svg';
import youtubePremium from './assets/youtube-premium.png';
import disneyPlus from './assets/disney-plus.png';
import zara from './assets/zara.png';
import qanz from './assets/qanz.svg';
import talabatPro from './assets/talabat-pro.png';
import befit from './assets/befit.png';
import massimoDutti from './assets/massimo-dutti.png';
import watchIt from './assets/watch-it.png';
import osn from './assets/osn.png';
import anghami from './assets/anghami.png';
import primeVideo from './assets/prime-video.png';
import yangoPlay from './assets/yango-play.png';
import tod from './assets/tod.png';

const WHITE = '--_bg: var(--vf-color-white);';
const IMAGES = [
  { src: youtubePremium, alt: 'YouTube Premium' },
  { src: disneyPlus, alt: 'Disney+', style: '--_y: 0.03%; --_h: 99.94%; --_fit: fill;' },
  { src: zara, alt: 'Zara', style: WHITE },
  { src: qanz, alt: 'Qanz', style: '--_bg: var(--vf-color-black); --_x: 15%; --_y: 41.02%; --_w: 70.22%; --_h: 18.44%; --_fit: fill;' },
  { src: talabatPro, alt: 'talabat pro' },
  { src: befit, alt: 'Befit 360', style: '--_y: 0.05%; --_h: 99.9%; --_fit: fill;' },
  { src: massimoDutti, alt: 'Massimo Dutti', style: `${WHITE} --_fit: contain;` },
  { src: watchIt, alt: 'WATCH IT' },
  { src: osn, alt: 'OSN+', style: '--_y: 0.17%; --_h: 99.66%; --_fit: fill;' },
  { src: anghami, alt: 'Anghami', style: '--_x: -21.67%; --_y: 0.07%; --_w: 136.67%; --_h: 99.86%; --_fit: fill;' },
  { src: primeVideo, alt: 'Prime Video' },
  { src: yangoPlay, alt: 'Yango Play' },
  { src: tod, alt: 'TOD' },
];

const imageHtml = ({ src, alt, style }) => `
    <li class="vf-section-intro__image"${style ? ` style="${style}"` : ''}><span class="vf-section-intro__image-logo"><img src="${src}" alt="${alt}" /></span></li>`;

const SECONDARY = 'vf-button vf-button--secondary vf-button--on-dark vf-button--lg';
const BUTTONS = { primary: 'vf-button vf-button--primary vf-button--lg', secondary: SECONDARY };

/*
 * Mirrors the Figma "web / sectionIntro" set: type, content span, action placement,
 * show caption?, show subheading?, show actions, caption, heading, subheading.
 * Figma only defines six combinations, so the controls snap to the nearest one:
 *   heading        split/below · full/below · split/inline · full/none
 *   heading small  split/below
 *   with logo      full/none
 * `show images` adds the app logos from 11036:24353.
 */
function resolveVariant(type, span, placement) {
  if (type === 'heading small') return { type, span: 'split', placement: 'below' };
  if (type === 'with logo') return { type, span: 'full', placement: 'none' };
  if (span === 'full' && placement === 'inline') return { type, span: 'full', placement: 'below' };
  return { type, span, placement };
}

export default {
  title: 'Components/Section Intro',
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'inline-radio', options: ['heading', 'heading small', 'with logo'] },
    span: { name: 'content span', control: 'inline-radio', options: ['split', 'full'] },
    placement: { name: 'action placement', control: 'inline-radio', options: ['below', 'inline', 'none'] },
    showCaption: { name: 'show caption?', control: 'boolean' },
    showSubheading: { name: 'show subheading?', control: 'boolean' },
    showActions: { name: 'show actions', control: 'boolean' },
    showSecondaryAction: { name: 'show secondary action?', control: 'boolean', if: { arg: 'showActions' } },
    showImages: { name: 'show images', control: 'boolean' },
    mutedSubheading: { name: 'muted subheading', control: 'boolean', if: { arg: 'showSubheading' } },
    caption: { control: 'text', if: { arg: 'showCaption' } },
    heading: { control: 'text' },
    subheading: { control: 'text', if: { arg: 'showSubheading' } },
    buttonLabel: { name: 'button label', control: 'text', if: { arg: 'showActions' } },
    buttonVariant: { name: 'button variant', control: 'inline-radio', options: Object.keys(BUTTONS), if: { arg: 'showActions' } },
    theme: { control: 'inline-radio', options: ['light', 'on-dark', 'on-brand'], description: 'Text color for the surface' },
  },
  args: {
    type: 'heading',
    span: 'split',
    placement: 'below',
    showCaption: true,
    showSubheading: true,
    showActions: true,
    showSecondaryAction: false,
    showImages: false,
    mutedSubheading: false,
    caption: 'Tell us about your business',
    heading: 'Smarter solutions designed to boost your business success',
    subheading: 'Enterprise-grade telecom built to flex with whatever your team needs next.',
    buttonLabel: 'Button',
    buttonVariant: 'primary',
    theme: 'on-dark',
  },
  render: (args) => {
    const { type, span, placement } = resolveVariant(args.type, args.span, args.placement);
    const cls = [
      'vf-section-intro',
      type === 'heading small' && 'vf-section-intro--small',
      type === 'with logo' && 'vf-section-intro--logo',
      span === 'full' && 'vf-section-intro--full',
      placement === 'inline' && 'vf-section-intro--inline',
      placement === 'none' && 'vf-section-intro--no-actions',
      args.theme !== 'light' && `vf-section-intro--${args.theme}`,
    ]
      .filter(Boolean)
      .join(' ');
    const descriptionCls = `vf-section-intro__description${args.mutedSubheading ? ' vf-section-intro__description--muted' : ''}`;

    return `
<div class="${cls}">${type === 'with logo' ? `\n  <img class="vf-section-intro__logo" src="${brandLogo}" alt="" width="60" height="60" />` : ''}
  <div class="vf-section-intro__text">${args.showCaption && type !== 'with logo' ? `\n    <p class="vf-section-intro__caption">${args.caption}</p>` : ''}
    <h2 class="vf-section-intro__title">${args.heading}</h2>${args.showSubheading ? `\n    <p class="${descriptionCls}">${args.subheading.replace(/\n/g, '<br />')}</p>` : ''}
  </div>${args.showImages ? `\n  <ul class="vf-section-intro__images">${IMAGES.map(imageHtml).join('')}\n  </ul>` : ''}${
    placement === 'none' || !args.showActions
      ? ''
      : `
  <div class="vf-section-intro__actions">
    <button type="button" class="${BUTTONS[args.buttonVariant]}">${args.buttonLabel}</button>${
      args.showSecondaryAction
        ? `
    <button type="button" class="${SECONDARY}">Button</button>`
        : ''
    }
  </div>`
  }
</div>`;
  },
};

export const HeadingSplit = {};
export const HeadingFull = {
  args: {
    span: 'full',
    showCaption: false,
    caption: 'Spotlight',
    heading: 'Our solution providers',
    subheading: 'A network of trusted partners delivering\nbusiness solutions through our platform.',
    buttonLabel: 'Become a SaaS Partner',
    buttonVariant: 'secondary',
  },
};
export const HeadingSmall = { args: { type: 'heading small' } };
export const HeadingInline = { args: { placement: 'inline', showSecondaryAction: true } };
export const HeadingNoActions = { args: { span: 'full', placement: 'none' } };
export const WithLogo = { args: { type: 'with logo' } };
