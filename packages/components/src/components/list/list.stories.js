import './list.css';
import '../badge/badge.css';
import '../button/button.css';

const events = [
  { date: '12th July', name: 'Innovation for Mobility 2026', speakers: 'Mohd Abdallah, Heba Amin, +2 More', badge: { text: 'Online', online: true } },
  { date: '25th August', name: 'Sustainable Energy Summit', speakers: 'Emily Chen, Raj Patel, +3 More', badge: { text: 'New York City' } },
  { date: '3rd September', name: 'Future of AI and Robotics', speakers: "Liam O'Connor, Sofia Martinez, +1 More", badge: { text: 'Online', online: true } },
];

const buttonClass =
  'inline-flex min-h-8 items-center justify-center gap-1 rounded-[8px] border border-[color:var(--vf-button-secondary-dark-border)] bg-[var(--vf-button-secondary-dark-bg)] px-3 font-[family-name:var(--vf-font-family)] text-sm font-semibold leading-[1.15] text-[color:var(--vf-color-text-on-dark)] whitespace-nowrap cursor-pointer overflow-clip hover:border-transparent focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)] disabled:cursor-not-allowed disabled:pointer-events-none disabled:border-transparent disabled:bg-[var(--vf-color-neutral-200)] disabled:text-[color:var(--vf-color-neutral-500)]';

function badgeHtml({ text, online }) {
  return online
    ? `<span class="inline-flex h-6 box-border items-center justify-center gap-0.5 overflow-clip rounded-[8px] bg-[var(--vf-color-badge-success-low-dark)] py-0 pr-2 pl-1 font-[family-name:var(--vf-font-family)] text-xs font-medium leading-[1.15] text-[#f0fcf6] whitespace-nowrap" data-vf-badge><span class="vf-badge__dot size-3" aria-hidden="true"></span>${text}</span>`
    : `<span class="inline-flex h-6 box-border items-center justify-center overflow-clip rounded-[8px] bg-[var(--vf-color-badge-neutral-high)] px-2 font-[family-name:var(--vf-font-family)] text-xs font-medium leading-[1.15] text-white whitespace-nowrap">${text}</span>`;
}

function itemHtml({ date, name, speakers, badge }, { interactive, state, showLeading, showTrailing, onDark }) {
  const disabled = state === 'disabled';
  const cls = [
    'flex items-center gap-8 box-border px-4 py-2',
    interactive ? 'cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-[3px] focus-visible:outline-[color:var(--vf-color-focus)]' : '',
    disabled ? 'bg-[var(--vf-color-neutral-200)] text-[color:var(--vf-color-neutral-500)] cursor-not-allowed pointer-events-none' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return `
  <li class="${cls}"${interactive ? ' tabindex="0"' : ''}${disabled ? ' aria-disabled="true"' : ''}>${
    showLeading ? '\n    <div class="flex size-8 shrink-0 items-center justify-center overflow-clip"></div>' : ''
  }
    <div class="flex min-w-0 flex-1 items-center justify-between">
      <h3 class="m-0 whitespace-nowrap text-xl font-semibold leading-[1.15]">${date}</h3>
      <p class="m-0 whitespace-nowrap text-base font-medium leading-[1.15]">${name}</p>
      <p class="m-0 whitespace-nowrap text-base font-normal leading-[1.15]">${speakers}</p>
      ${badgeHtml(badge)}
    </div>${
      showTrailing
        ? `
    <div class="flex shrink-0 items-center justify-center gap-2 overflow-clip"><button type="button" class="${buttonClass}" data-vf-button data-variant="secondary"${onDark ? ' data-on-dark' : ''}${disabled ? ' disabled' : ''}>Register now</button></div>`
        : ''
    }
  </li>`;
}

function dividerHtml(onDark) {
  const color = onDark ? 'var(--vf-color-border-subtle-dark)' : 'var(--vf-color-neutral-200)';
  return `<li class="flex w-full min-w-6 flex-col justify-center overflow-clip py-1" role="separator"><span class="block h-0 w-full border-t border-[color:${color}]" aria-hidden="true"></span></li>`;
}

/* Mirrors the Figma "list" slot with listItem / divider children (listItem: interactive, state, show leading / trailing slot). */
export default {
  title: 'Components/List',
  tags: ['autodocs'],
  argTypes: {
    interactive: { control: 'boolean' },
    state: { control: 'inline-radio', options: ['default', 'hover', 'pressed', 'disabled'] },
    showLeadingSlot: { name: 'show leadingSlot', control: 'boolean' },
    showTrailingSlot: { name: 'show trailingSlot', control: 'boolean' },
    onDark: { control: 'boolean' },
  },
  args: { interactive: false, state: 'default', showLeadingSlot: false, showTrailingSlot: true, onDark: true },
  render: ({ interactive, state, showLeadingSlot, showTrailingSlot, onDark }) => `
<ul class="m-0 flex w-full list-none flex-col items-stretch gap-1 p-0 font-[family-name:var(--vf-font-family)] ${
    onDark ? 'bg-[var(--vf-color-surface-dark)] text-[color:var(--vf-color-text-on-dark)]' : 'bg-[var(--vf-color-neutral-25)] text-[color:var(--vf-color-neutral-900)]'
  }">${events
    .map(
      (event, i) =>
        itemHtml(event, { interactive, state, showLeading: showLeadingSlot, showTrailing: showTrailingSlot, onDark }) +
        (i < events.length - 1 ? `\n  ${dividerHtml(onDark)}` : '')
    )
    .join('')}
</ul>`,
};

export const Default = {};
