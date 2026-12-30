import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from '@/components/atoms/select';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Select',
  component: Select,
  tags: ['beta'],
  args: {
    'aria-label': 'Plan',
    emptyText: 'No plans available',
    options: [
      { value: 'basic', label: 'Basic' },
      { value: 'pro', label: 'Pro' },
    ],
    placeholder: 'Choose a plan',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof Select>;

export const Playground: Story = {};

export const Selected: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'basic' },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focus: ['button'], focusVisible: ['button'] } },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { invalid: true },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'basic', disabled: true, disabledReason: 'Locked after checkout' },
};
