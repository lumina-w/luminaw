import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stat } from '@/components/molecules/stat';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Stat',
  component: Stat,
  tags: ['beta'],
  args: { label: 'Projects delivered', note: 'Since 2021', value: '48' },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Success: Story = {
  tags: ['!dev'],
  args: { tone: 'success', label: 'Response rate', note: 'On target: 10% or more', value: '14%' },
};
export const Warning: Story = {
  tags: ['!dev'],
  args: { tone: 'warning', label: 'In the queue', note: 'Low: under 30', value: '18' },
};
export const Danger: Story = {
  tags: ['!dev'],
  args: { tone: 'danger', label: 'Replies waiting', note: 'Answer today', value: '3' },
};
export const Positive: Story = {
  tags: ['!dev'],
  args: {
    label: 'Monthly revenue',
    note: undefined,
    trend: { direction: 'up', children: '12% more than May' },
    value: '$8.2M',
  },
};
export const Negative: Story = {
  tags: ['!dev'],
  args: {
    label: 'Response time',
    note: undefined,
    trend: { direction: 'up', children: '40 ms slower', positive: false },
    value: '320 ms',
  },
};
export const Small: Story = { tags: ['!dev'], args: { size: 'sm' } };
export const Large: Story = { tags: ['!dev'], args: { size: 'lg' } };
