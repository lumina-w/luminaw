import type { Meta as StoryMeta, StoryObj } from '@storybook/react-vite';
import { Calendar, Clock } from 'lucide-react';
import { Meta } from '@/components/molecules/meta';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Meta',
  component: Meta,
  tags: ['beta'],
  args: {
    items: [
      { id: 'date', children: 'May 4, 2026' },
      { id: 'time', children: '6 min read' },
    ],
  },
} satisfies StoryMeta<typeof Meta>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithIcons: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { id: 'date', children: 'May 4, 2026', icon: Calendar },
      { id: 'time', children: '6 min read', icon: Clock },
    ],
  },
};
export const Single: Story = {
  tags: ['!dev'],
  args: { items: [{ id: 'date', children: 'May 4, 2026' }] },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { id: 'date', children: 'May 4, 2026' },
      { id: 'time', children: '6 min read' },
      { id: 'author', children: 'Ana Torres' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
