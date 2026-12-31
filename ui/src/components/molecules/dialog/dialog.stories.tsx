import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { Dialog } from '@/components/molecules/dialog';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Dialog',
  component: Dialog,
  tags: ['beta'],
  args: {
    inline: true,
    open: true,
    title: 'Change the plan',
    description: 'It applies from the next invoice.',
    onClose: () => undefined,
    children: <Text className="mt-4">You go from two people to ten.</Text>,
    actions: (
      <>
        <Button variant="ghost">Cancel</Button>
        <Button icon={Check}>Save</Button>
      </>
    ),
  },
  argTypes: { actions: { control: false }, children: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithClose: Story = {
  tags: ['!dev'],
  args: { closeLabel: 'Close', actions: undefined },
};
export const Small: Story = {
  tags: ['!dev'],
  args: { size: 'sm', className: 'max-w-sm' },
};
export const NoDescription: Story = {
  tags: ['!dev'],
  args: { description: undefined },
};
export const Focus: Story = {
  tags: ['!dev'],
  args: { closeLabel: 'Close' },
  parameters: { pseudo: { focusVisible: ['[data-icon-button]'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'Change the plan of every person of the team',
    description:
      'It applies from the next invoice, and the people who are over the limit keep their work but cannot open it.',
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
      <Button icon={Check} onClick={() => setOpen(true)}>
        Change the plan
      </Button>
      <Dialog
        actions={
          <Button icon={Check} onClick={close}>
            Save
          </Button>
        }
        closeLabel="Close"
        onClose={close}
        open={open}
        title="Change the plan"
      />
    </>
  );
}

export const OverThePage: Story = { tags: ['!dev'], render: () => <Modal /> };
