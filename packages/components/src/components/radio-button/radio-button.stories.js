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
      'relative inline-flex items-center gap-2 font-[family-name:var(--vf-font-family)] cursor-pointer',
      label === 'left' ? 'flex-row-reverse justify-end' : '',
      state === 'hover' ? 'is-hover' : '',
      state === 'pressed' ? 'is-pressed' : '',
      state === 'disabled' ? 'cursor-not-allowed' : '',
      onDark ? 'text-[color:var(--vf-color-text-on-dark)]' : 'text-[color:var(--vf-color-neutral-900)]',
      state === 'disabled' && onDark ? 'text-[color:var(--vf-color-neutral-500)]' : '',
    ]
      .filter(Boolean)
      .join(' ');
    const control = [
      'vf-radio__control flex shrink-0 items-center justify-center box-border rounded-full border transition-[border-color,background-color] duration-150 ease-in-out',
      size === 'small' ? 'size-5' : 'size-6',
      onDark
        ? 'border-[color:var(--vf-color-border-strong-dark)] bg-[var(--vf-color-surface-elevated-dark)]'
        : 'border-[#dee0e1] bg-white',
      state === 'hover' || state === 'pressed' ? (onDark ? 'border-[#8f9394]' : 'border-[#dbdedf]') : '',
      state === 'pressed' ? (onDark ? 'bg-[var(--vf-color-surface-dark)]' : 'bg-[#fdfefe]') : '',
      state === 'disabled' ? (onDark ? 'border-[color:var(--vf-color-border-subtle-dark)] bg-[var(--vf-color-surface-dark)]' : 'border-[#dee0e1] bg-[var(--vf-color-neutral-50)]') : '',
    ]
      .filter(Boolean)
      .join(' ');
    return `
<label class="${cls}" data-vf-radio${onDark ? ' data-on-dark' : ''}${size === 'small' ? ' data-size="small"' : ''}>
  <input class="vf-radio__input" type="radio" name="radio-story"${type === 'selected' ? ' checked' : ''}${state === 'disabled' ? ' disabled' : ''} />
  <span class="${control}"></span>${showLabel ? `\n  <span class="whitespace-nowrap text-sm font-medium leading-[1.15]">${text}</span>` : ''}
</label>`;
  },
};

export const Default = {};
export const Selected = { args: { type: 'selected' } };
