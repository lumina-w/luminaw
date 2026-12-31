import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check } from 'lucide-react';
import { Badge } from '@/components/atoms/badge';
import { IconButton } from '@/components/atoms/icon-button';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Agenda } from '@/components/organisms/agenda';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Agenda',
  component: Agenda,
  tags: ['beta'],
  args: {
    label: 'This week',
    days: [
      {
        id: '1',
        label: 'Today',
        dateTime: '2026-12-09',
        items: [
          {
            id: 'a',
            title: 'Call La Espiga',
            time: '10:30',
            meta: 'Luis Mesa',
            status: <Badge variant="subtle">Late</Badge>,
            tone: 'danger',
          },
          {
            id: 'b',
            title: 'Send the proposal',
            time: '15:00',
            description: 'With the price of the menu.',
          },
        ],
      },
      { id: '2', label: 'Tomorrow', dateTime: '2026-12-10', items: [], empty: 'Nothing to do.' },
    ],
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Agenda>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  tags: ['!dev'],
  args: {
    days: [
      {
        id: '1',
        label: 'Today',
        items: [
          {
            id: 'a',
            title: 'Call La Espiga',
            time: '10:30',
            status: <Badge variant="subtle">Late</Badge>,
            tone: 'danger',
          },
          {
            id: 'b',
            title: 'Renew the domain',
            time: '12:00',
            status: <Badge variant="subtle">Ends today</Badge>,
            tone: 'warning',
          },
          {
            id: 'c',
            title: 'Meet the team',
            time: '15:00',
            status: <Badge variant="subtle">New</Badge>,
            tone: 'info',
          },
          {
            id: 'd',
            title: 'Send the invoice',
            time: '16:00',
            status: <Badge variant="subtle">Done</Badge>,
            tone: 'success',
          },
        ],
      },
    ],
  },
};
export const WithActions: Story = {
  tags: ['!dev'],
  args: {
    days: [
      {
        id: '1',
        label: 'Today',
        items: [
          {
            id: 'a',
            title: 'Call La Espiga',
            time: '10:30',
            actions: <IconButton aria-label="Mark as done" icon={Check} />,
          },
        ],
      },
    ],
  },
};
export const AllDay: Story = {
  tags: ['!dev'],
  args: {
    days: [
      {
        id: '1',
        label: 'Friday 11',
        items: [{ id: 'a', title: 'Delivery of the site', time: 'All day' }],
      },
    ],
  },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { days: [{ id: '1', label: 'Today', items: [], empty: 'Nothing to do.' }] },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
