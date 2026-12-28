import './radio-button.css';

/* Mirrors the Figma "radioButton" set: type, state, size, label position, show label. */
export default {
  title: 'Components/Radio Button',
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'inline-radio', options: ['unselected', 'selected'] },
    state: { control: 'inline-radio', options: ['default', 'hover', 'pressed', 'disabled'] },
    size: { control: 'inline-radio', options: ['large', 'small'] },
    label: { name: 'label position', control: 'inline-radio', options: ['right', 'left'] },
    showLabel: { name: 'show label', control: 'boolean' },
    text: { control: 'text' },
    onDark: { control: 'boolean', description: 'Dark surface mode' },
  },
  args: {
    type: 'unselected',
    state: 'default',
    size: 'large',
    label: 'right',
    showLabel: true,
    text: 'Healthcare',
    onDark: false,
  },
  render: ({ type, state, size, label, showLabel, text, onDark }) => {
    const cls = [
      'vf-radio',
      onDark && 'vf-radio--on-dark',
      size === 'small' && 'vf-radio--sm',
      label === 'left' && 'vf-radio--label-left',
      state === 'hover' && 'is-hover',
      state === 'pressed' && 'is-pressed',
    ]
      .filter(Boolean)
      .join(' ');
    return `
<label class="${cls}">
  <input class="vf-radio__input" type="radio" name="radio-story"${type === 'selected' ? ' checked' : ''}${state === 'disabled' ? ' disabled' : ''} />
  <span class="vf-radio__control"></span>${showLabel ? `\n  <span class="vf-radio__label">${text}</span>` : ''}
</label>`;
  },
};

export const Default = {};
export const Selected = { args: { type: 'selected' } };
