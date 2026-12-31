export default {
  title: 'Components/Divider',
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    variant: { control: 'inline-radio', options: ['with spacing', 'without spacing'] },
  },
  args: { direction: 'horizontal', variant: 'with spacing' },
  render: ({ direction, variant }) => {
    const vertical = direction === 'vertical';
    const flush = variant === 'without spacing';
    const cls = vertical
      ? `inline-flex min-h-6 flex-row items-stretch self-stretch overflow-clip box-border ${flush ? 'px-0' : 'px-1'}`
      : `flex w-full min-w-6 flex-col justify-center overflow-clip box-border ${flush ? 'py-0' : 'py-1'}`;
    const line = vertical
      ? 'block h-full w-0 border-l border-[color:var(--vf-divider-color,var(--vf-color-neutral-200))]'
      : 'block h-0 w-full border-t border-[color:var(--vf-divider-color,var(--vf-color-neutral-200))]';
    const size = vertical ? 'height: 69px' : 'width: 120px';
    return `<div class="${cls}" role="separator" aria-orientation="${direction}" style="${size}"><span class="${line}" aria-hidden="true"></span></div>`;
  },
};

export const Default = {};
export const Vertical = { args: { direction: 'vertical' } };
