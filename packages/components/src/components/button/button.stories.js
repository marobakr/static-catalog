import './button.css';

/*
 * Mirrors the Figma "button" component set exactly:
 *   variant: primary | secondary | transparent | tertiary | destructive
 *   size:    small (32px) | medium (40px) | large (48px) | xlarge (64px)
 *   state:   default | hover | pressed | disabled
 *   props:   button label, show left icon, show right icon
 * Visuals use Tailwind utilities. Overlay hover/pressed and icon masks stay in button.css.
 */
const sizeClass = {
  small: 'min-h-8 px-3 rounded-[8px] text-sm',
  medium: 'min-h-10 px-4 rounded-[12px] text-base',
  large: 'min-h-12 px-6 rounded-[16px] text-base',
  xlarge: 'min-h-16 px-8 rounded-[16px] text-base',
};

const variantClass = {
  primary: 'border-transparent bg-[var(--vf-color-primary)] text-[color:var(--vf-color-on-primary)]',
  secondary:
    'border-[color:var(--vf-color-neutral-200)] bg-[var(--vf-color-neutral-100)] text-[color:var(--vf-color-neutral-900)] hover:border-transparent active:border-transparent [&.is-hover]:border-transparent [&.is-pressed]:border-transparent',
  transparent:
    'border-[color:var(--vf-button-transparent-border)] bg-[var(--vf-button-transparent-bg)] text-[color:var(--vf-color-on-primary)] backdrop-blur-[10px] disabled:bg-[var(--vf-button-transparent-bg)] disabled:text-[color:var(--vf-color-on-primary)] disabled:backdrop-blur-none',
  tertiary: 'border-[color:var(--vf-color-neutral-300)] bg-transparent text-[color:var(--vf-color-neutral-900)]',
  destructive: 'border-transparent bg-[var(--vf-button-destructive-bg)] text-[color:var(--vf-color-danger)]',
};

const baseClass =
  'inline-flex items-center justify-center gap-1 border font-[family-name:var(--vf-font-family)] font-semibold leading-[1.15] no-underline whitespace-nowrap cursor-pointer overflow-clip transition-[background-color,background-image,color,border-color] duration-150 ease-in-out focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)] disabled:cursor-not-allowed disabled:pointer-events-none disabled:border-transparent disabled:bg-[var(--vf-color-neutral-200)] disabled:text-[color:var(--vf-color-neutral-500)]';

function render({ label, variant, size, state, showLeftIcon, showRightIcon }) {
  const classes = [
    baseClass,
    sizeClass[size],
    variantClass[variant],
    state === 'hover' && 'is-hover',
    state === 'pressed' && 'is-pressed',
  ]
    .filter(Boolean)
    .join(' ');
  return `<button type="button" class="${classes}" data-vf-button data-variant="${variant}"${
    state === 'disabled' ? ' disabled' : ''
  }>${
    showLeftIcon ? '<span class="vf-button__icon vf-button__icon--left" aria-hidden="true"></span>' : ''
  }${label}${showRightIcon ? '<span class="vf-button__icon" aria-hidden="true"></span>' : ''}</button>`;
}

export default {
  title: 'Components/Button',
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'transparent', 'tertiary', 'destructive'] },
    size: { control: 'select', options: ['small', 'medium', 'large', 'xlarge'] },
    state: { control: 'select', options: ['default', 'hover', 'pressed', 'disabled'] },
    showLeftIcon: { control: 'boolean' },
    showRightIcon: { control: 'boolean' },
  },
  args: {
    label: 'Button',
    variant: 'primary',
    size: 'xlarge',
    state: 'default',
    showLeftIcon: false,
    showRightIcon: false,
  },
  render,
};

export const Primary = {};
export const Secondary = { args: { variant: 'secondary' } };
export const Transparent = { args: { variant: 'transparent' } };
export const Tertiary = { args: { variant: 'tertiary' } };
export const Destructive = { args: { variant: 'destructive' } };
