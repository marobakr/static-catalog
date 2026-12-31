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

const btnBase =
  'inline-flex min-h-12 items-center justify-center gap-1 rounded-[16px] border px-6 font-[family-name:var(--vf-font-family)] text-base font-medium leading-[1.15] whitespace-nowrap cursor-pointer overflow-clip focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';
const primaryBtn = `${btnBase} border-transparent bg-[var(--vf-color-primary)] text-[color:var(--vf-color-on-primary)]`;
const secondaryDarkBtn = `${btnBase} border-[color:var(--vf-button-secondary-dark-border)] bg-[var(--vf-button-secondary-dark-bg)] text-[color:var(--vf-color-text-on-dark)] hover:border-transparent`;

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
    const small = type === 'heading small';
    const logo = type === 'with logo';
    const full = span === 'full';
    const inline = placement === 'inline';
    const noActions = placement === 'none';
    const color =
      args.theme === 'on-brand' ? 'text-white' : args.theme === 'on-dark' ? 'text-[color:var(--vf-color-text-on-dark)]' : 'text-[color:var(--vf-color-neutral-900)]';
    const root = [
      'flex w-full justify-center font-[family-name:var(--vf-font-family)] [word-break:break-word]',
      color,
      inline ? 'flex-row items-start justify-between gap-8' : 'flex-col',
      full && !inline ? 'items-center text-center' : 'items-start',
      small ? 'gap-6' : noActions && !logo ? 'gap-0' : 'gap-8',
    ].join(' ');
    const captionClass = noActions && !logo
      ? 'm-0 text-[18px] font-medium leading-[1.15]'
      : 'm-0 text-base font-normal leading-[1.15]';
    const titleClass = small
      ? 'm-0 text-[2.5rem] font-bold leading-[1.15]'
      : 'm-0 text-5xl font-normal leading-none';
    const descClass = small || (noActions && !logo)
      ? 'm-0 text-base font-normal leading-[1.15]'
      : 'm-0 text-2xl font-semibold leading-[1.15]';

    return `
<div class="${root}">${logo ? `\n  <img class="block size-[60px]" src="${brandLogo}" alt="" width="60" height="60" />` : ''}
  <div class="flex w-full flex-col ${small ? 'gap-2' : 'gap-3'} ${full ? 'max-w-[1010px]' : 'max-w-[600px]'}">${args.showCaption && !logo ? `\n    <p class="${captionClass}">${args.caption}</p>` : ''}
    <h2 class="${titleClass}">${args.heading}</h2>${args.showSubheading ? `\n    <p class="${descClass}">${args.subheading}</p>` : ''}
  </div>${
    noActions
      ? ''
      : `
  <div class="flex items-center gap-4 ${inline ? 'w-auto' : 'w-full max-w-[600px]'} ${full ? 'justify-center' : ''}">
    <button type="button" class="${primaryBtn}" data-vf-button data-variant="primary">Button</button>${
      args.showSecondaryAction
        ? `
    <button type="button" class="${secondaryDarkBtn}" data-vf-button data-variant="secondary" data-on-dark>Button</button>`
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
