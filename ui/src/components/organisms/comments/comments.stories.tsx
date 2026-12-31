import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/atoms/badge';
import { EmptyState } from '@/components/molecules/empty-state';
import { Notice } from '@/components/molecules/notice';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Comments } from '@/components/organisms/comments';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Comments',
  component: Comments,
  tags: ['beta'],
  args: {
    title: 'Comments',
    labels: {
      reply: 'Reply',
      replyField: 'Your reply',
      field: 'Your comment',
      send: 'Send',
      emptyReason: 'Write something first',
      cancel: 'Cancel',
    },
    items: [
      {
        id: '1',
        author: { name: 'Luis Mesa' },
        time: '2 hours ago',
        body: 'Does it work with one address for a whole office?',
        replies: [
          {
            id: '2',
            author: { name: 'Ana Torres' },
            badge: <Badge variant="subtle">Author</Badge>,
            time: '1 hour ago',
            body: 'Yes, if you also count by person.',
          },
        ],
      },
    ],
    onSubmit: () => undefined,
    onReply: () => undefined,
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Comments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ReadOnly: Story = {
  tags: ['!dev'],
  args: { onSubmit: undefined, onReply: undefined },
};
export const SignedOut: Story = {
  tags: ['!dev'],
  args: {
    onSubmit: undefined,
    onReply: undefined,
    signedOut: <Notice tone="info">Sign in to write a comment.</Notice>,
  },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: {
    items: [],
    empty: <EmptyState title="Nobody has written yet" description="Ask or tell how it went." />,
  },
};
export const Pending: Story = { tags: ['!dev'], args: { pending: true } };
export const Answering: Story = {
  tags: ['!dev'],
  parameters: { docs: { story: { autoplay: true } } },
  // A click with no focus, so the page does not jump to it.
  play: ({ canvas }) => canvas.getAllByRole('button', { name: 'Reply' })[0]!.click(),
};
export const Deep: Story = {
  tags: ['!dev'],
  args: {
    onSubmit: undefined,
    maxDepth: 2,
    items: [
      {
        id: '1',
        author: { name: 'Luis Mesa' },
        time: 'Monday',
        body: 'First',
        replies: [
          {
            id: '2',
            author: { name: 'Ana Torres' },
            time: 'Tuesday',
            body: 'Second',
            replies: [
              {
                id: '3',
                author: { name: 'Luis Mesa' },
                time: 'Today',
                body: 'Third, in line with the second.',
              },
            ],
          },
        ],
      },
    ],
  },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
