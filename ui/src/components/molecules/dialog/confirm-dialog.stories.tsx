import { Plus } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modes } from '@/components/story-kit';
import { Button } from '@/components/atoms/button';
import { ConfirmDialog } from '@/components/molecules/dialog/dialog';

const meta = {
  title: 'Molecules/ConfirmDialog',
  tags: ['experimental'],
  component: ConfirmDialog,
} satisfies Meta;
export default meta;
type Story = StoryObj;
function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button className="justify-self-start" icon={Plus} onClick={() => setOpen(true)}>
        Open confirmation
      </Button>
      <ConfirmDialog
        open={open}
        title="Remove item?"
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        confirmLabel="Remove"
        cancelLabel="Cancel"
      >
        This action removes the item.
      </ConfirmDialog>
    </>
  );
}
export const Default: Story = {
  render: () => (
    <Modes>
      <Example />
    </Modes>
  ),
};
function DangerExample() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <>
      <Button className="justify-self-start" variant="dangerGhost" onClick={() => setOpen(true)}>
        Delete client
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        title="Delete Acme?"
        onClose={() => setOpen(false)}
        onConfirm={() => {
          setLoading(true);
          window.setTimeout(() => {
            setLoading(false);
            setOpen(false);
          }, 1200);
        }}
        loading={loading}
        loadingReason="Deleting"
        confirmLabel="Delete"
        cancelLabel="Cancel"
      >
        Acme and its contacts will be deleted. This cannot be undone.
      </ConfirmDialog>
    </>
  );
}
export const Danger: Story = {
  render: () => (
    <Modes>
      <DangerExample />
    </Modes>
  ),
};
