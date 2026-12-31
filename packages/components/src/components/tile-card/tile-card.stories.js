import './tile-card.css';
import briefcase from './icons/briefcase.svg';
import call from './icons/call.svg';
import clock from './icons/clock.svg';
import support24 from './icons/support-24.svg';

/* Figma has four tile cards (tile-card-01…04) that share one structure: icon, caption, value. */
const tiles = {
  Businesses: { icon: briefcase, caption: 'Businesses', value: '50K+' },
  'Active lines': { icon: call, caption: 'Active lines', value: '11M+' },
  Uptime: { icon: clock, caption: 'Uptime', value: '99.99%' },
  'Upto 24×7': { icon: support24, caption: 'Upto', value: '24×7' },
};

const cardHtml = ({ icon, caption, value }) => `
  <div class="box-border flex min-h-[240px] min-w-0 flex-1 flex-col items-center justify-between border-r border-[color:var(--vf-color-border-subtle-dark)] p-8 text-center font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)]" style="--vf-tile-card-icon: url('${icon.replace(/'/g, '%27')}')">
    <span class="vf-tile-card__icon" aria-hidden="true"></span>
    <div class="flex w-full flex-col items-center gap-2">
      <p class="m-0 text-xl font-semibold leading-[1.15] opacity-80">${caption}</p>
      <p class="m-0 w-full text-[2.5rem] font-bold leading-[1.15] text-[color:var(--vf-color-text-accent)]">${value}</p>
    </div>
  </div>`;

export default {
  title: 'Components/Cards/Tile Card',
  tags: ['autodocs'],
  argTypes: {
    example: { control: 'select', options: Object.keys(tiles), description: 'Picks the icon, caption and value of one Figma tile' },
    caption: { control: 'text' },
    value: { control: 'text' },
  },
  args: { example: 'Businesses', caption: 'Businesses', value: '50K+' },
  render: ({ example, caption, value }) =>
    `<div style="width: 320px">${cardHtml({ ...tiles[example], caption, value })}</div>`,
};

export const Default = {};
