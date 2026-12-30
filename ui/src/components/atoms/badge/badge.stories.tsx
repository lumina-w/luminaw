import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/atoms/badge';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['beta'],
  args: { children: 'New' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Outline: Story = {
  tags: ['!dev'],
  args: { variant: 'outline', children: 'Design' },
};
export const Subtle: Story = {
  tags: ['!dev'],
  args: { variant: 'subtle', children: 'Beta' },
};
