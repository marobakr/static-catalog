import './divider.css';

export default {
  title: 'Components/Divider',
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    variant: { control: 'inline-radio', options: ['with spacing', 'without spacing'] },
  },
  args: { direction: 'horizontal', variant: 'with spacing' },
  render: ({ direction, variant }) => {
    const cls = `vf-divider${direction === 'vertical' ? ' vf-divider--vertical' : ''}${variant === 'without spacing' ? ' vf-divider--flush' : ''}`;
    const size = direction === 'vertical' ? 'height: 69px' : 'width: 120px';
    return `<div class="${cls}" role="separator" aria-orientation="${direction}" style="${size}"></div>`;
  },
};

export const Default = {};
export const Vertical = { args: { direction: 'vertical' } };
