import { Plus } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modes } from '@/components/story-kit';
import { Button } from '@/components/atoms/button';
import { Dialog } from '@/components/molecules/dialog/dialog';

const meta = {
  title: 'Molecules/Dialog',
  tags: ['experimental'],
  component: Dialog,
} satisfies Meta;
export default meta;
type Story = StoryObj;
function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button className="justify-self-start" icon={Plus} onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog open={open} title="Details" onClose={() => setOpen(false)}>
        <p>Dialog content.</p>
        <div className="w-dialog__actions">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Dialog>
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
