import type { Meta, StoryObj } from '@storybook/react-vite';
import { Check, Eye } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/atoms/badge';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { DetailDialog } from '@/components/organisms/detail-dialog';

function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button icon={Eye} onClick={() => setOpen(true)}>
        See the proposal
      </Button>
      <DetailDialog
        closeLabel="Close"
        fields={[{ label: 'Client', value: 'La Espiga' }]}
        onClose={() => setOpen(false)}
        open={open}
        title="Website for a bakery"
      />
    </>
  );
}

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/DetailDialog',
  component: DetailDialog,
  tags: ['beta'],
  args: {
    inline: true,
    open: true,
    onClose: () => undefined,
    closeLabel: 'Close',
    title: 'Website for a bakery',
    status: <Badge variant="subtle">Sent</Badge>,
    fields: [
      { label: 'Client', value: 'La Espiga' },
      { label: 'Value', value: '$ 1.200.000' },
    ],
    actions: <Button icon={Check}>Mark as won</Button>,
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DetailDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OnlyFields: Story = {
  tags: ['!dev'],
  args: { status: undefined, actions: undefined },
};
export const WithContent: Story = {
  tags: ['!dev'],
  args: { children: <Text>The client asked for five pages and a menu they can change.</Text> },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[data-icon-button]'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'Website, shop and menu for a bakery with four places',
    fields: [
      {
        label: 'Address',
        value: 'Carrera 50 number 51-32, second floor, beside the main square of the town',
      },
    ],
  },
};
export const OverThePage: Story = { tags: ['!dev'], render: () => <Modal /> };
