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
  <div class="vf-tile-card" style="--vf-tile-card-icon: url('${icon.replace(/'/g, '%27')}')">
    <span class="vf-tile-card__icon" aria-hidden="true"></span>
    <div class="vf-tile-card__text">
      <p class="vf-tile-card__caption">${caption}</p>
      <p class="vf-tile-card__value">${value}</p>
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

