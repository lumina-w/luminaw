import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ellipsis, LogOut, Pencil, Settings, Trash2 } from 'lucide-react';
import { DropdownMenu } from '@/components/molecules/dropdown-menu';
import { cn } from '@/lib/cn';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/DropdownMenu',
  component: DropdownMenu,
  tags: ['beta'],
  args: {
    label: 'Actions',
    items: [
      { label: 'Edit', icon: Pencil },
      { label: 'Delete', icon: Trash2, danger: true },
    ],
  },
  decorators: [
    // As wide as the list, so an open one never leaves the preview.
    (Story, { args }) => (
      <div
        className={cn(
          'mx-auto flex min-h-48 w-48 items-start',
          args.align === 'end' && 'justify-end',
        )}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Secondary: Story = {
  tags: ['!dev'],
  args: { variant: 'secondary' },
};
export const IconOnly: Story = {
  tags: ['!dev'],
  args: { icon: Ellipsis, iconOnly: true },
};
export const Identity: Story = {
  tags: ['!dev'],
  args: {
    label: 'Account',
    identity: { name: 'Ana Torres', detail: 'Owner' },
    items: [
      { label: 'Settings', icon: Settings, href: '#settings' },
      { label: 'Sign out', icon: LogOut, danger: true },
    ],
  },
};
export const Small: Story = {
  tags: ['!dev'],
  args: { size: 'sm', variant: 'secondary' },
};
export const Open: Story = {
  tags: ['!dev'],
  args: { defaultOpen: true },
};
export const AlignEnd: Story = {
  tags: ['!dev'],
  args: { defaultOpen: true, align: 'end', icon: Ellipsis, iconOnly: true },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[aria-haspopup]'] } },
};
export const DisabledItem: Story = {
  tags: ['!dev'],
  args: {
    defaultOpen: true,
    items: [
      { label: 'Edit', icon: Pencil },
      { label: 'Share', disabled: true, disabledReason: 'Publish it first' },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(await canvas.findByRole('menuitem', { name: 'Share' }));
  },
};
