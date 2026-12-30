import type { Meta, StoryObj } from '@storybook/react-vite';
import { IndexNumber } from '@/components/atoms/index-number';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/IndexNumber',
  component: IndexNumber,
  tags: ['beta'],
  args: { value: 1 },
} satisfies Meta<typeof IndexNumber>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Muted: Story = {
  tags: ['!dev'],
  args: { tone: 'muted', value: 3 },
};
