import type { Meta, StoryObj } from '@storybook/react-vite';

import { deviceFrame } from '@/foundations/desktop-frame';
import { StatGrid } from '@/components/organisms/stat-grid';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/StatGrid',
  component: StatGrid,
  tags: ['beta'],
  args: {
    label: 'This month',
    items: [
      {
        value: '$12.4M',
        label: 'Income',
        trend: { direction: 'up', children: '8% more than November' },
      },
      { value: '38', label: 'Active prospects' },
      { value: '6', label: 'Launches in progress' },
      { value: '92%', label: 'Answers on time', trend: { direction: 'down', children: '3% less' } },
    ],
  },
  decorators: [deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof StatGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Linked: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { value: '38', label: 'Active prospects', href: '#prospects' },
      { value: '6', label: 'Launches in progress', href: '#launches' },
    ],
  },
};
export const Plain: Story = { tags: ['!dev'], args: { framed: false } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const DesktopPlain: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { framed: false },
};
