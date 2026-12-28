import './button.css';

/*
 * Mirrors the Figma "button" component set exactly:
 *   variant: primary | secondary | transparent | tertiary | destructive
 *   size:    small (32px) | medium (40px) | large (48px) | xlarge (64px)
 *   state:   default | hover | pressed | disabled
 *   props:   button label, show left icon, show right icon
 */
const sizeClass = { small: 'sm', medium: '', large: 'lg', xlarge: 'xl' };

function render({ label, variant, size, state, showLeftIcon, showRightIcon }) {
  const classes = [
    'vf-button',
    `vf-button--${variant}`,
    sizeClass[size] && `vf-button--${sizeClass[size]}`,
    state === 'hover' && 'is-hover',
    state === 'pressed' && 'is-pressed',
  ].filter(Boolean);
  return `<button type="button" class="${classes.join(' ')}"${state === 'disabled' ? ' disabled' : ''}>${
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
