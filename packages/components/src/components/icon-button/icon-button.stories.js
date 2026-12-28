import './icon-button.css';

/* Mirrors the Figma "Icon Button" set. Only the combinations that exist in Figma are offered. */
const stylesByVariant = {
  neutral: ['filled', 'outlined', 'ghost', 'transparent'],
  accent: ['filled'],
  destructive: ['filled', 'outlined', 'ghost'],
  secondary: ['filled'],
};
const sizeClass = { small: ' vf-icon-button--sm', medium: '', large: ' vf-icon-button--lg', xlarge: ' vf-icon-button--xl' };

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
    const cls = `vf-icon-button vf-icon-button--${variant} vf-icon-button--${s}${sizeClass[size]}${stateClass}`;
    return `<button type="button" class="${cls}" aria-label="Close"${
      state === 'disabled' ? ' disabled' : ''
    }><span class="vf-icon-button__icon" aria-hidden="true"></span></button>`;
  },
};

export const Default = {};
export const Accent = { args: { variant: 'accent', style: 'filled' } };
export const Destructive = { args: { variant: 'destructive', style: 'outlined' } };
export const Secondary = { args: { variant: 'secondary', style: 'filled' } };
