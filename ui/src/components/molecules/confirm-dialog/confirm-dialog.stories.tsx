import type { Meta, StoryObj } from '@storybook/react-vite';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/atoms/button';
import { ConfirmDialog } from '@/components/molecules/confirm-dialog';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['beta'],
  args: {
    inline: true,
    open: true,
    title: 'Publish the article?',
    description: 'Anyone with the link can read it.',
    cancelLabel: 'Cancel',
    confirmLabel: 'Publish',
    onClose: () => undefined,
    onConfirm: () => undefined,
  },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Danger: Story = {
  tags: ['!dev'],
  args: {
    tone: 'danger',
    title: 'Delete Agenda?',
    description: 'Its tasks go with it. This cannot be undone.',
    confirmLabel: 'Delete',
  },
};
export const OwnIcon: Story = {
  tags: ['!dev'],
  args: {
    confirmIcon: Send,
    title: 'Send the proposal?',
    description: 'The client gets it by email.',
    confirmLabel: 'Send',
  },
};
export const Loading: Story = {
  tags: ['!dev'],
  args: {
    tone: 'danger',
    title: 'Delete Agenda?',
    description: 'Its tasks go with it.',
    confirmLabel: 'Delete',
    loading: true,
    loadingReason: 'Deleting Agenda',
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[data-button]'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'Delete the project and all of its tasks?',
    confirmLabel: 'Delete the project',
    tone: 'danger',
  },
  decorators: [
    (Story) => (
      <div className="w-72 max-w-full">
        <Story />
      </div>
    ),
  ],
};

function Modal() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="dangerGhost">
        Delete Agenda
      </Button>
      <ConfirmDialog
        cancelLabel="Cancel"
        confirmLabel="Delete"
        description="Its tasks go with it. This cannot be undone."
        onClose={close}
        onConfirm={close}
        open={open}
        title="Delete Agenda?"
        tone="danger"
      />
    </>
  );
}

export const OverThePage: Story = { tags: ['!dev'], render: () => <Modal /> };
