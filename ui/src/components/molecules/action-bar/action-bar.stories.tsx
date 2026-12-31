import type { Meta, StoryObj } from '@storybook/react-vite';
import { Archive, Check, Pencil, Send, Trash2, Upload } from 'lucide-react';
import { ActionBar } from '@/components/molecules/action-bar';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ActionBar',
  component: ActionBar,
  tags: ['beta'],
  args: {
    label: 'Actions of the proposal',
    moreLabel: 'More actions',
    actions: [
      { id: 'approve', label: 'Approve', icon: Check },
      { id: 'edit', label: 'Edit', icon: Pencil },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-120 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithMenu: Story = {
  tags: ['!dev'],
  args: {
    actions: [
      { id: 'approve', label: 'Approve', icon: Check },
      { id: 'edit', label: 'Edit', icon: Pencil },
      { id: 'send', label: 'Send', icon: Send },
      { id: 'export', label: 'Export', icon: Upload },
      { id: 'delete', label: 'Delete', icon: Trash2, tone: 'danger' },
    ],
  },
};
export const MainDanger: Story = {
  tags: ['!dev'],
  args: {
    actions: [
      { id: 'delete', label: 'Delete', icon: Trash2, tone: 'danger' },
      { id: 'archive', label: 'Archive', icon: Archive },
    ],
  },
};
export const QuietDanger: Story = {
  tags: ['!dev'],
  args: {
    actions: [
      { id: 'edit', label: 'Edit', icon: Pencil },
      { id: 'delete', label: 'Delete', icon: Trash2, tone: 'danger' },
    ],
  },
};
export const AlignEnd: Story = {
  tags: ['!dev'],
  args: { align: 'end' },
};
export const Single: Story = {
  tags: ['!dev'],
  args: { actions: [{ id: 'approve', label: 'Approve', icon: Check }] },
};
export const Loading: Story = {
  tags: ['!dev'],
  args: {
    actions: [
      { id: 'approve', label: 'Approve', icon: Check, loading: true, loadingReason: 'Approving' },
      { id: 'edit', label: 'Edit', icon: Pencil },
    ],
  },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: {
    actions: [
      {
        id: 'approve',
        label: 'Approve',
        icon: Check,
        disabled: true,
        disabledReason: 'Add a price first',
      },
      { id: 'edit', label: 'Edit', icon: Pencil },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: 'Approve' }));
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    actions: [
      { id: 'approve', label: 'Approve the proposal', icon: Check },
      { id: 'send', label: 'Send it to the client', icon: Send },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
