import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { ToastRegion, useToasts } from '@/components/molecules/toast-region';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ToastRegion',
  component: ToastRegion,
  tags: ['beta'],
  args: {
    className: 'absolute max-w-full',
    closeLabel: 'Close',
    label: 'Notifications',
    onDismiss: () => undefined,
    toasts: [
      { id: 'copied', title: 'Link copied', children: 'It is ready to share.', duration: 0 },
    ],
  },
  decorators: [
    (Story) => (
      <div className="relative h-60 w-full overflow-hidden">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ToastRegion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const TopEnd: Story = {
  tags: ['!dev'],
  args: { placement: 'top-end' },
};
export const Several: Story = {
  tags: ['!dev'],
  args: {
    toasts: [
      { id: 'saved', title: 'Draft saved', tone: 'info', duration: 0 },
      { id: 'failed', title: 'Not sent', children: 'Check the connection.', tone: 'danger' },
    ],
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};

function Demo() {
  const { dismiss, show, toasts } = useToasts();
  return (
    <>
      <Button
        icon={Copy}
        onClick={() => show({ title: 'Link copied', children: 'It is ready to share.' })}
        variant="secondary"
      >
        Copy the link
      </Button>
      <ToastRegion
        className="absolute max-w-full"
        closeLabel="Close"
        label="Notifications"
        onDismiss={dismiss}
        toasts={toasts}
      />
    </>
  );
}

export const Live: Story = { tags: ['!dev'], render: () => <Demo /> };
