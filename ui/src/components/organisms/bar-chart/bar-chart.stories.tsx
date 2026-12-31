import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart } from '@/components/organisms/bar-chart';

const millions = (value: number) => `$${(value / 1_000_000).toFixed(1)}M`;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/BarChart',
  component: BarChart,
  tags: ['beta'],
  args: {
    label: 'Income',
    categoryLabel: 'Month',
    categories: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    formatValue: millions,
    series: [{ id: 'in', label: 'Income', values: [2.1e6, 2.4e6, 2.2e6, 3.1e6, 3.6e6, 4.2e6] }],
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const funnel = {
  orientation: 'horizontal',
  label: 'Funnel',
  description: 'Creators per stage, now and ever',
  categoryLabel: 'Stage',
  categories: ['Ready to send', 'Contacted', 'In conversation', 'Demo sent', 'Partner'],
  formatValue: String,
  series: [
    { id: 'reached', label: 'Reached', values: [240, 180, 42, 18, 5] },
    { id: 'current', label: 'Current', values: [38, 96, 14, 7, 5] },
  ],
} as const;

const cashFlow = [
  { id: 'in', label: 'Income', values: [2.1e6, 2.4e6, 2.2e6, 3.1e6, 3.6e6, 4.2e6], tone: 2 },
  {
    id: 'out',
    label: 'Expenses',
    values: [-1.2e6, -1.4e6, -1.9e6, -1.5e6, -1.7e6, -1.6e6],
    tone: 5,
  },
] as const;

export const Horizontal: Story = { tags: ['!dev'], args: funnel };
export const Grouped: Story = { tags: ['!dev'], args: { label: 'Cash flow', series: cashFlow } };
export const Stacked: Story = {
  tags: ['!dev'],
  args: {
    stacked: true,
    label: 'Prospects by stage',
    categoryLabel: 'Stage',
    categories: ['New', 'Talking', 'Proposal', 'Closed'],
    formatValue: String,
    series: [
      { id: 'finance', label: 'Finance', values: [8, 5, 3, 2] },
      { id: 'fitness', label: 'Fitness', values: [6, 4, 2, 1] },
    ],
  },
};
export const HorizontalStacked: Story = {
  tags: ['!dev'],
  args: { ...Stacked.args, orientation: 'horizontal' },
};
export const HorizontalNegative: Story = {
  tags: ['!dev'],
  args: { orientation: 'horizontal', label: 'Cash flow', series: cashFlow },
};
export const Small: Story = { tags: ['!dev'], args: { ...funnel, size: 'sm' } };
export const Large: Story = { tags: ['!dev'], args: { ...funnel, size: 'lg' } };
export const Phone: Story = {
  tags: ['!dev'],
  args: funnel,
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};
