import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId } from 'react';
import { Radio } from '@/components/atoms/radio';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Radio',
  component: Radio,
  tags: ['beta'],
  args: { children: 'Every month', value: 'month' },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Checked: Story = {
  tags: ['!dev'],
  args: { defaultChecked: true },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['label'] } },
};
export const CheckedHover: Story = {
  tags: ['!dev'],
  args: { defaultChecked: true },
  parameters: { pseudo: { hover: ['label'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['input'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Not available yet' },
};
export const CheckedDisabled: Story = {
  tags: ['!dev'],
  args: { defaultChecked: true, disabled: true, disabledReason: 'Included in every plan' },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { children: 'Every month, with a discount when you pay the first three months together' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
export const Group: Story = {
  tags: ['!dev'],
  render: function OneOfSeveral() {
    const name = useId();
    return (
      <fieldset className="m-0 grid border-0 p-0">
        <legend className="mb-2 p-0 font-display text-label-sm text-fg uppercase">Billing</legend>
        <Radio name={name} defaultChecked value="month">
          Every month
        </Radio>
        <Radio name={name} value="year">
          Every year
        </Radio>
      </fieldset>
    );
  },
};
