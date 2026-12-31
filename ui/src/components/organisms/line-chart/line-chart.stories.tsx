import type { Meta, StoryObj } from '@storybook/react-vite';

import { deviceFrame } from '@/foundations/desktop-frame';
import { LineChart } from '@/components/organisms/line-chart';

const millions = (value: number) => `$${(value / 1_000_000).toFixed(1)}M`;
const income = { id: 'in', label: 'Income', values: [2.1e6, 2.4e6, 2.2e6, 3.1e6, 3.6e6, 4.2e6] };

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/LineChart',
  component: LineChart,
  tags: ['beta'],
  args: {
    label: 'Income',
    categoryLabel: 'Month',
    categories: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    formatValue: millions,
    series: [income],
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Area: Story = { tags: ['!dev'], args: { area: true, description: 'Last six months' } };
export const TwoSeries: Story = {
  tags: ['!dev'],
  args: {
    label: 'Income and expenses',
    series: [
      income,
      { id: 'out', label: 'Expenses', values: [1.2e6, 1.4e6, 1.9e6, 1.5e6, 1.7e6, 1.6e6], tone: 5 },
    ],
  },
};
export const Negative: Story = {
  tags: ['!dev'],
  args: {
    label: 'Balance',
    series: [
      {
        id: 'balance',
        label: 'Balance',
        values: [0.9e6, 0.4e6, -0.6e6, -0.2e6, 0.8e6, 1.4e6],
        tone: 2,
      },
    ],
  },
};
export const Small: Story = { tags: ['!dev'], args: { size: 'sm' } };
export const Large: Story = { tags: ['!dev'], args: { size: 'lg' } };
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { area: true },
};
