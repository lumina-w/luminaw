import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusBadge } from '@/components/atoms/status-badge';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/StatusBadge',
  component: StatusBadge,
  tags: ['beta'],
  args: { children: 'Live' },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Info: Story = {
  tags: ['!dev'],
  args: { tone: 'info', children: 'In review' },
};
export const Warning: Story = {
  tags: ['!dev'],
  args: { tone: 'warning', children: 'Coming soon' },
};
export const Danger: Story = {
  tags: ['!dev'],
  args: { tone: 'danger', children: 'Rejected' },
};
export const Neutral: Story = {
  tags: ['!dev'],
  args: { tone: 'neutral', children: 'Draft' },
};
