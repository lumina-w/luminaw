import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import { Avatar } from '@/components/atoms/avatar';
import { Badge } from '@/components/atoms/badge';
import { Button } from '@/components/atoms/button';
import { StatGrid } from '@/components/organisms/stat-grid';
import { deviceFrame } from '@/foundations/desktop-frame';
import { PageHeader } from '@/components/organisms/page-header';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/PageHeader',
  component: PageHeader,
  tags: ['beta'],
  args: {
    title: 'Clients',
    description: 'The companies you work with.',
    actions: <Button icon={Plus}>Add a client</Button>,
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Full: Story = {
  tags: ['!dev'],
  args: { eyebrow: 'Sales', meta: <Badge variant="subtle">24 active</Badge> },
};
export const OnlyTitle: Story = {
  tags: ['!dev'],
  args: { description: undefined, actions: undefined },
};
export const WithMedia: Story = {
  tags: ['!dev'],
  args: {
    media: <Avatar name="Ana Torres" size="xl" />,
    title: 'Ana Torres',
    description: 'Backend developer',
    actions: undefined,
  },
};
export const WithStats: Story = {
  tags: ['!dev'],
  args: {
    actions: undefined,
    stats: (
      <StatGrid
        framed={false}
        items={[
          { value: '24', label: 'Active' },
          { value: '3', label: 'New this month' },
        ]}
      />
    ),
  },
};
export const Large: Story = {
  tags: ['!dev'],
  args: {
    size: 'lg',
    title: 'The blog',
    description: 'What we learn while we build.',
    actions: undefined,
  },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { eyebrow: 'Sales' },
};
