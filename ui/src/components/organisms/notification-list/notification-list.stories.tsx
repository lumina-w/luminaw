import type { Meta, StoryObj } from '@storybook/react-vite';
import { CreditCard } from 'lucide-react';
import { EmptyState } from '@/components/molecules/empty-state';
import { deviceFrame } from '@/foundations/desktop-frame';
import { NotificationList } from '@/components/organisms/notification-list';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/NotificationList',
  component: NotificationList,
  tags: ['beta'],
  args: {
    label: 'Notifications',
    unreadLabel: 'Not read',
    urgentLabel: 'Urgent',
    onOpen: () => undefined,
    items: [
      {
        id: '1',
        title: 'La Espiga accepted the proposal',
        body: 'Website for a bakery',
        time: '5 minutes ago',
        unread: true,
        href: '#1',
      },
      {
        id: '2',
        title: 'The payment failed',
        time: '1 hour ago',
        unread: true,
        urgent: true,
        icon: CreditCard,
        href: '#2',
      },
      { id: '3', title: 'Ana closed a task', time: 'Yesterday', href: '#3' },
    ],
  },
  decorators: [deviceFrame('w-full max-w-sm', { className: 'bg-surface p-4', height: 'auto' })],
} satisfies Meta<typeof NotificationList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Read: Story = {
  tags: ['!dev'],
  args: { items: [{ id: '3', title: 'Ana closed a task', time: 'Yesterday', href: '#3' }] },
};
export const Urgent: Story = {
  tags: ['!dev'],
  args: {
    items: [
      {
        id: '2',
        title: 'The payment failed',
        body: 'The card expired.',
        time: '1 hour ago',
        unread: true,
        urgent: true,
        icon: CreditCard,
        href: '#2',
      },
    ],
  },
};
export const Static: Story = {
  tags: ['!dev'],
  args: { onOpen: undefined, items: [{ id: '1', title: 'You joined the team', time: 'Monday' }] },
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
  args: { items: [], empty: <EmptyState title="Nothing new" description="You are up to date." /> },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
