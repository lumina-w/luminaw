import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from '@/components/atoms/chip';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Chip',
  component: Chip,
  tags: ['beta'],
  args: { children: 'Design' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Count: Story = {
  tags: ['!dev'],
  args: { count: 8 },
};
