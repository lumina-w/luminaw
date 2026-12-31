import type { Meta, StoryObj } from '@storybook/react-vite';
import { Composer } from '@/components/molecules/composer';
import { EmptyState } from '@/components/molecules/empty-state';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Conversation } from '@/components/organisms/conversation';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Conversation',
  component: Conversation,
  tags: ['beta'],
  args: {
    label: 'Conversation with La Espiga',
    messages: [
      { id: '1', author: 'Luis Mesa', time: '10:02', body: 'Can the menu change every day?' },
      {
        id: '2',
        author: 'Ana Torres',
        own: true,
        time: '10:05',
        body: 'Yes, from your phone.',
        status: 'Sent',
      },
    ],
    composer: (
      <Composer
        label="Your message"
        sendLabel="Send"
        emptyReason="Write something first"
        onSend={() => undefined}
      />
    ),
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Conversation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ReadOnly: Story = { tags: ['!dev'], args: { composer: undefined } };
export const Typing: Story = { tags: ['!dev'], args: { typing: 'Luis is writing' } };
export const Failed: Story = {
  tags: ['!dev'],
  args: {
    messages: [
      {
        id: '1',
        author: 'Ana Torres',
        own: true,
        time: '10:05',
        body: 'Yes, from your phone.',
        status: 'Not sent. Try again.',
      },
    ],
  },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { messages: [], empty: <EmptyState title="No messages yet" description="Say hello." /> },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    messages: [
      {
        id: '1',
        author: 'Luis Mesa',
        time: '10:02',
        body: 'We have three places, and each one has its own menu.\nCan every place change its own, or does one person change them all?',
      },
    ],
  },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
