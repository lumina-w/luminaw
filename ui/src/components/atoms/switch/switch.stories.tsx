import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from '@/components/atoms/switch';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Switch',
  component: Switch,
  tags: ['beta'],
  args: { children: 'Email notifications' },
} satisfies Meta<typeof Switch>;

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
  args: { children: 'Email me when a client writes, also on weekends and holidays' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
