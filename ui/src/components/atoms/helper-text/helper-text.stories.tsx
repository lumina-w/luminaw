import type { Meta, StoryObj } from '@storybook/react-vite';
import { HelperText } from '@/components/atoms/helper-text';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/HelperText',
  component: HelperText,
  tags: ['beta'],
  args: { children: 'We reply within one working day.', id: 'help' },
} satisfies Meta<typeof HelperText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const LongText: Story = {
  tags: ['!dev'],
  args: {
    children:
      'Use the address that appears on your invoices. We send the receipts and the reset codes there.',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
