import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusDot } from '@/components/atoms/status-dot';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/StatusDot',
  component: StatusDot,
  tags: ['beta'],
  args: { children: 'Available' },
} satisfies Meta<typeof StatusDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Info: Story = {
  tags: ['!dev'],
  args: { tone: 'info', children: 'Working' },
};
export const Warning: Story = {
  tags: ['!dev'],
  args: { tone: 'warning', children: 'Waiting' },
};
export const Danger: Story = {
  tags: ['!dev'],
  args: { tone: 'danger', children: 'Stopped' },
};
export const Neutral: Story = {
  tags: ['!dev'],
  args: { tone: 'neutral', children: 'Offline' },
};
export const Large: Story = {
  tags: ['!dev'],
  args: { size: 'lg' },
};
export const DotOnly: Story = {
  tags: ['!dev'],
  args: { children: undefined },
};
