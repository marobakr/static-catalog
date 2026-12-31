import './icon-button.css';

/* Mirrors the Figma "Icon Button" set. Only the combinations that exist in Figma are offered. */
const stylesByVariant = {
  neutral: ['filled', 'outlined', 'ghost', 'transparent'],
  accent: ['filled'],
  destructive: ['filled', 'outlined', 'ghost'],
  secondary: ['filled'],
};
const sizeClass = {
  small: 'size-8 rounded-[8px]',
  medium: 'size-10 rounded-[12px]',
  large: 'size-12 rounded-[16px]',
  xlarge: 'size-16 rounded-[16px]',
};

const lookClass = {
  'neutral-filled':
    'border-transparent bg-[var(--vf-color-neutral-850)] text-[color:var(--vf-color-text-on-dark)]',
  'neutral-outlined':
    'border-[color:var(--vf-color-neutral-200)] bg-transparent text-[color:var(--vf-color-neutral-900)] hover:border-transparent hover:bg-[var(--vf-color-neutral-50)] active:border-transparent active:bg-[var(--vf-color-neutral-50)] [&.is-hover]:border-transparent [&.is-hover]:bg-[var(--vf-color-neutral-50)] [&.is-pressed]:border-transparent [&.is-pressed]:bg-[var(--vf-color-neutral-50)]',
  'neutral-ghost':
    'border-transparent bg-transparent text-[color:var(--vf-color-neutral-900)] hover:bg-[var(--vf-color-neutral-50)] active:bg-[var(--vf-color-neutral-50)] [&.is-hover]:bg-[var(--vf-color-neutral-50)] [&.is-pressed]:bg-[var(--vf-color-neutral-50)]',
  'neutral-transparent':
    'border-[color:var(--vf-button-transparent-border)] bg-[var(--vf-color-white-alpha-8)] text-[color:var(--vf-color-text-on-dark)] disabled:bg-[var(--vf-color-white-alpha-8)] disabled:text-[color:var(--vf-color-text-on-dark)]',
  'accent-filled': 'border-transparent bg-[var(--vf-color-primary)] text-[color:var(--vf-color-on-primary)]',
  'destructive-filled': 'border-transparent bg-[var(--vf-color-danger)] text-[color:var(--vf-color-on-primary)]',
  'destructive-outlined':
    'border-[color:var(--vf-color-danger-border)] bg-transparent text-[color:var(--vf-color-danger)] hover:bg-[rgb(251_55_72_/_0.08)] active:bg-[rgb(251_55_72_/_0.16)] [&.is-hover]:bg-[rgb(251_55_72_/_0.08)] [&.is-pressed]:bg-[rgb(251_55_72_/_0.16)]',
  'destructive-ghost':
    'border-transparent bg-transparent text-[color:var(--vf-color-danger)] hover:bg-[rgb(251_55_72_/_0.08)] active:bg-[rgb(251_55_72_/_0.16)] [&.is-hover]:bg-[rgb(251_55_72_/_0.08)] [&.is-pressed]:bg-[rgb(251_55_72_/_0.16)]',
  'secondary-filled':
    'border-[color:var(--vf-color-neutral-200)] bg-[var(--vf-color-neutral-50)] text-[color:var(--vf-color-neutral-900)] hover:border-transparent active:border-transparent [&.is-hover]:border-transparent [&.is-pressed]:border-transparent',
};

const baseClass =
  'inline-flex shrink-0 items-center justify-center border p-0 box-border cursor-pointer transition-[background-color,background-image,border-color] duration-150 ease-in-out focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)] disabled:cursor-not-allowed disabled:pointer-events-none disabled:border-transparent disabled:bg-[var(--vf-color-neutral-200)] disabled:text-[color:var(--vf-color-neutral-500)]';

export default {
  title: 'Components/Icon Button',
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: Object.keys(stylesByVariant) },
    style: {
      control: 'select',
      options: ['filled', 'outlined', 'ghost', 'transparent'],
      description: 'Available styles depend on the variant (accent and secondary: filled; destructive: no transparent).',
    },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large', 'xlarge'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'pressed', 'disabled'] },
  },
  args: { variant: 'neutral', style: 'transparent', size: 'medium', state: 'default' },
  render: ({ variant, style, size, state }) => {
    const styles = stylesByVariant[variant];
    const s = styles.includes(style) ? style : styles[0];
    const stateClass = state === 'hover' ? ' is-hover' : state === 'pressed' ? ' is-pressed' : '';
    const cls = `${baseClass} ${sizeClass[size]} ${lookClass[`${variant}-${s}`]}${stateClass}`;
    return `<button type="button" class="${cls}" data-vf-icon-button data-style="${s}" aria-label="Close"${
      state === 'disabled' ? ' disabled' : ''
    }><span class="vf-icon-button__icon" aria-hidden="true"></span></button>`;
  },
};

export const Default = {};
export const Accent = { args: { variant: 'accent', style: 'filled' } };
export const Destructive = { args: { variant: 'destructive', style: 'outlined' } };
export const Secondary = { args: { variant: 'secondary', style: 'filled' } };
