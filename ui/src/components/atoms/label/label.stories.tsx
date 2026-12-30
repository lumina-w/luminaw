import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '@/components/atoms/label';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Label',
  component: Label,
  tags: ['beta'],
  args: { children: 'Email', htmlFor: 'email' },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Required: Story = {
  tags: ['!dev'],
  args: { required: true },
};
export const Optional: Story = {
  tags: ['!dev'],
  args: { optionalText: 'Optional' },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { children: 'Name of the company that appears on the invoices' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
