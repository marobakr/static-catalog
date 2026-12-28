import './list.css';
import '../divider/divider.css';
import '../badge/badge.css';
import '../button/button.css';

const events = [
  { date: '12th July', name: 'Innovation for Mobility 2026', speakers: 'Mohd Abdallah, Heba Amin, +2 More', badge: { text: 'Online', online: true } },
  { date: '25th August', name: 'Sustainable Energy Summit', speakers: 'Emily Chen, Raj Patel, +3 More', badge: { text: 'New York City' } },
  { date: '3rd September', name: 'Future of AI and Robotics', speakers: "Liam O'Connor, Sofia Martinez, +1 More", badge: { text: 'Online', online: true } },
];

function badgeHtml({ text, online }) {
  return online
    ? `<span class="vf-badge vf-badge--lg vf-badge--success vf-badge--low vf-badge--on-dark"><span class="vf-badge__dot" aria-hidden="true"></span>${text}</span>`
    : `<span class="vf-badge vf-badge--lg vf-badge--neutral">${text}</span>`;
}

function itemHtml({ date, name, speakers, badge }, { interactive, state, showLeading, showTrailing }) {
  const disabled = state === 'disabled';
  const cls = `vf-list-item${interactive ? ' vf-list-item--interactive' : ''}${disabled ? ' is-disabled' : ''}`;
  return `
  <li class="${cls}"${disabled ? ' aria-disabled="true"' : ''}>${showLeading ? '\n    <div class="vf-list-item__leading"></div>' : ''}
    <div class="vf-list-item__content">
      <h3 class="vf-list-item__title">${date}</h3>
      <p class="vf-list-item__subtitle">${name}</p>
      <p class="vf-list-item__text">${speakers}</p>
      ${badgeHtml(badge)}
    </div>${
      showTrailing
        ? `
    <div class="vf-list-item__trailing"><button type="button" class="vf-button vf-button--secondary vf-button--on-dark vf-button--sm"${disabled ? ' disabled' : ''}>Register now</button></div>`
        : ''
    }
  </li>`;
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
<ul class="vf-list${onDark ? ' vf-list--on-dark' : ''}">${events
    .map(
      (event, i) =>
        itemHtml(event, { interactive, state, showLeading: showLeadingSlot, showTrailing: showTrailingSlot }) +
        (i < events.length - 1 ? '\n  <li class="vf-divider" role="separator"></li>' : '')
    )
    .join('')}
</ul>`,
};

export const Default = {};
