import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '@/components/atoms/avatar';
import { Badge } from '@/components/atoms/badge';
import { Button } from '@/components/atoms/button';
import { EmptyState } from '@/components/molecules/empty-state';
import { deviceFrame } from '@/foundations/desktop-frame';
import { RecordList } from '@/components/organisms/record-list';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/RecordList',
  component: RecordList,
  tags: ['beta'],
  args: {
    label: 'Proposals',
    items: [
      {
        id: '1',
        title: 'Website for a bakery',
        href: '#1',
        media: <Avatar name="La Espiga" />,
        badges: <Badge variant="subtle">Sent</Badge>,
        description: 'Five pages and a menu.',
        meta: 'Changed 2 hours ago',
        actions: (
          <Button size="sm" variant="ghost">
            Open
          </Button>
        ),
      },
      {
        id: '2',
        title: 'Shop for a florist',
        media: <Avatar name="Flor Viva" />,
        description: 'Catalogue and payments.',
        meta: 'Changed yesterday',
        actions: (
          <Button size="sm" variant="ghost">
            Open
          </Button>
        ),
      },
    ],
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof RecordList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Cards: Story = { tags: ['!dev'], args: { variant: 'cards' } };
export const OnlyTitles: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { id: '1', title: 'Website for a bakery', href: '#1' },
      { id: '2', title: 'Shop for a florist', href: '#2' },
    ],
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['li:first-child a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['li:first-child a'] } },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: {
    items: [],
    empty: <EmptyState title="No proposals yet" description="Write the first one from a client." />,
  },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
