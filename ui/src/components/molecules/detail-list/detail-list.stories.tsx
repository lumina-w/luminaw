import type { Meta, StoryObj } from '@storybook/react-vite';
import { deviceFrame } from '@/foundations/desktop-frame';
import { DetailList } from '@/components/molecules/detail-list';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/DetailList',
  component: DetailList,
  tags: ['beta'],
  args: {
    items: [
      { id: 'name', label: 'Full name', value: 'Ana Torres' },
      { id: 'email', label: 'Email', value: 'ana@example.com' },
      { id: 'role', label: 'Role', value: 'Designer' },
      { id: 'since', label: 'Member since', value: 'May 4, 2026' },
    ],
  },
  decorators: [deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof DetailList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Inline: Story = { tags: ['!dev'], args: { layout: 'inline' } };
export const OneColumn: Story = { tags: ['!dev'], args: { columns: 1 } };
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { id: 'email', label: 'Email', value: 'ana.maria.torres.restrepo@studio.example.com' },
      { id: 'note', label: 'Next action', value: 'Send the proposal with the two plans compared' },
    ],
  },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const DesktopThree: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { columns: 3 },
};
