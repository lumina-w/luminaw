import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check, TriangleAlert, User } from 'lucide-react';
import { Byline } from '@/components/molecules/byline';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Timeline } from '@/components/organisms/timeline';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Timeline',
  component: Timeline,
  tags: ['beta'],
  args: {
    label: 'Incident history',
    items: [
      {
        id: '1',
        title: 'Alert opened',
        time: '10:02',
        dateTime: '2026-12-14T10:02',
        icon: TriangleAlert,
        tone: 'danger',
        description: 'The API does not answer.',
      },
      {
        id: '2',
        title: 'Owner assigned',
        time: '10:05',
        icon: User,
        tone: 'info',
        actor: 'Ana Torres',
      },
      { id: '3', title: 'Service restored', time: '10:40', icon: Check, tone: 'success' },
      { id: '4', title: 'Review pending', time: 'Tomorrow', tone: 'warning' },
    ],
  },
  decorators: [deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Plain: Story = {
  tags: ['!dev'],
  args: {
    label: 'Activity',
    items: [
      { id: '1', title: 'Proposal sent', time: 'Monday' },
      { id: '2', title: 'Proposal read', time: 'Tuesday' },
      { id: '3', title: 'Call booked', time: 'Today' },
    ],
  },
};
export const WithPeople: Story = {
  tags: ['!dev'],
  args: {
    label: 'Activity',
    items: [
      {
        id: '1',
        title: 'Proposal sent',
        time: 'Monday',
        actor: <Byline name="Ana Torres" />,
        description: 'Version 2, with the new price.',
      },
      {
        id: '2',
        title: 'Proposal accepted',
        time: 'Today',
        actor: <Byline name="Luis Mesa" />,
        tone: 'success',
        icon: Check,
      },
    ],
  },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    items: [
      {
        id: '1',
        title: 'The nightly copy of the database did not finish on time',
        time: 'Monday, December 14, 03:20',
        icon: TriangleAlert,
        tone: 'warning',
        description:
          'It ran for two hours and stopped when the disk was full. The copy of the day before is still valid.',
      },
      { id: '2', title: 'Space freed', time: '08:10', icon: Check, tone: 'success' },
    ],
  },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
