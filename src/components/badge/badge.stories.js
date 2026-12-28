import './badge.css';

/* Mirrors the Figma "Semantic Badges" set (default and with-dot types). */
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
    const cls = [
      'vf-badge',
      `vf-badge--${tone}`,
      prominence === 'low' && 'vf-badge--low',
      size === 'large' && 'vf-badge--lg',
      onDark && 'vf-badge--on-dark',
    ]
      .filter(Boolean)
      .join(' ');
    return `<span class="${cls}">${type === 'with dot' ? '<span class="vf-badge__dot" aria-hidden="true"></span>' : ''}${content}</span>`;
  },
};

export const Default = {};
export const WithDot = { args: { type: 'with dot', tone: 'success', prominence: 'low', size: 'large', content: 'Online', onDark: true } };
