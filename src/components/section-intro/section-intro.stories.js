import './section-intro.css';
import '../button/button.css';
import brandLogo from './brand-logo.svg';

/*
 * Mirrors the Figma "web / sectionIntro" set: type, content span, action placement,
 * show caption?, show subheading?, show actions, caption, heading, subheading.
 * Figma only defines six combinations, so the controls snap to the nearest one:
 *   heading        split/below · full/below · split/inline · full/none
 *   heading small  split/below
 *   with logo      full/none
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
    showSecondaryAction: { name: 'show secondary action?', control: 'boolean' },
    caption: { control: 'text' },
    heading: { control: 'text' },
    subheading: { control: 'text' },
    theme: { control: 'inline-radio', options: ['light', 'on-dark', 'on-brand'], description: 'Text color for the surface' },
  },
  args: {
    type: 'heading',
    span: 'split',
    placement: 'below',
    showCaption: true,
    showSubheading: true,
    showSecondaryAction: false,
    caption: 'Tell us about your business',
    heading: 'Smarter solutions designed to boost your business success',
    subheading: 'Enterprise-grade telecom built to flex with whatever your team needs next.',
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

    return `
<div class="${cls}">${type === 'with logo' ? `\n  <img class="vf-section-intro__logo" src="${brandLogo}" alt="" width="60" height="60" />` : ''}
  <div class="vf-section-intro__text">${args.showCaption && type !== 'with logo' ? `\n    <p class="vf-section-intro__caption">${args.caption}</p>` : ''}
    <h2 class="vf-section-intro__title">${args.heading}</h2>${args.showSubheading ? `\n    <p class="vf-section-intro__description">${args.subheading}</p>` : ''}
  </div>${
    placement === 'none'
      ? ''
      : `
  <div class="vf-section-intro__actions">
    <button type="button" class="vf-button vf-button--primary vf-button--lg">Button</button>${
      args.showSecondaryAction
        ? `
    <button type="button" class="vf-button vf-button--secondary vf-button--on-dark vf-button--lg">Button</button>`
        : ''
    }
  </div>`
  }
</div>`;
  },
};

export const HeadingSplit = {};
export const HeadingFull = { args: { span: 'full' } };
export const HeadingSmall = { args: { type: 'heading small' } };
export const HeadingInline = { args: { placement: 'inline', showSecondaryAction: true } };
export const HeadingNoActions = { args: { span: 'full', placement: 'none' } };
export const WithLogo = { args: { type: 'with logo' } };
