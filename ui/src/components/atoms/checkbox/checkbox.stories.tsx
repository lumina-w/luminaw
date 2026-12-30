import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '@/components/atoms/checkbox';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  tags: ['beta'],
  args: { children: 'Send me the news' },
} satisfies Meta<typeof Checkbox>;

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
export const Invalid: Story = {
  tags: ['!dev'],
  args: { invalid: true },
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
  args: { children: 'I accept the terms of service and the privacy policy of the product' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
