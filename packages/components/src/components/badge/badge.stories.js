import './badge.css';

/* Mirrors the Figma "Semantic Badges" set (default and with-dot types). */
const toneClass = {
  high: {
    neutral: 'bg-[var(--vf-color-badge-neutral-high)] text-white',
    success: 'bg-[var(--vf-color-badge-success-high)] text-white',
    information: 'bg-[var(--vf-color-badge-information-high)] text-white',
    warning: 'bg-[var(--vf-color-badge-warning-high)] text-[#3a2a00]',
    error: 'bg-[var(--vf-color-badge-error-high)] text-white',
  },
  low: {
    neutral: 'bg-[var(--vf-color-badge-neutral-low)] text-black',
    success: 'bg-[var(--vf-color-badge-success-low)] text-[#062a18]',
    information: 'bg-[var(--vf-color-badge-information-low)] text-[#001a2d]',
    warning: 'bg-[var(--vf-color-badge-warning-low)] text-[#3a2a00]',
    error: 'bg-[var(--vf-color-badge-error-low)] text-[#3a0b0f]',
  },
};

export default {
  title: 'Components/Badge',
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'select', options: ['neutral', 'success', 'information', 'warning', 'error'] },
    prominence: { control: 'inline-radio', options: ['high', 'low'] },
    size: { control: 'inline-radio', options: ['small', 'large'] },
    type: { control: 'inline-radio', options: ['default', 'with dot'] },
    content: { control: 'text' },
    onDark: { control: 'boolean', description: 'Dark surface colors (success / low only so far)' },
  },
  args: { tone: 'neutral', prominence: 'high', size: 'small', type: 'default', content: 'Badge', onDark: false },
  render: ({ tone, prominence, size, type, content, onDark }) => {
    const large = size === 'large';
    const darkLow = onDark && tone === 'success' && prominence === 'low';
    const cls = [
      'inline-flex box-border items-center justify-center gap-0.5 overflow-clip font-[family-name:var(--vf-font-family)] text-xs font-medium leading-[1.15] text-center whitespace-nowrap',
      large ? 'h-6 rounded-[8px] px-2' : 'h-[18px] rounded-[4px] px-1',
      large && type === 'with dot' ? 'pl-1' : '',
      darkLow ? 'bg-[var(--vf-color-badge-success-low-dark)] text-[#f0fcf6]' : toneClass[prominence][tone],
    ]
      .filter(Boolean)
      .join(' ');
    const dot = type === 'with dot' ? `<span class="vf-badge__dot${large ? ' size-3' : ' size-2'}" aria-hidden="true"></span>` : '';
    return `<span class="${cls}" data-vf-badge>${dot}${content}</span>`;
  },
};

export const Default = {};
export const WithDot = { args: { type: 'with dot', tone: 'success', prominence: 'low', size: 'large', content: 'Online', onDark: true } };
