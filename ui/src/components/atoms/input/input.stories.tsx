import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '@/components/atoms/input';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Input',
  component: Input,
  tags: ['beta'],
  args: { 'aria-label': 'Email', placeholder: 'name@company.com' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof Input>;

export const Playground: Story = {};

export const Password: Story = {
  tags: ['!dev'],
  args: {
    'aria-label': 'Password',
    defaultValue: 'a secret',
    placeholder: '',
    revealLabel: 'Show password',
    type: 'password',
  },
};
export const Trailing: Story = {
  tags: ['!dev'],
  args: {
    'aria-label': 'Budget',
    defaultValue: '2.000.000',
    inputMode: 'numeric',
    trailing: 'COP',
  },
};
export const Filled: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'ana@example.com' },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['[data-field]'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focus: ['input'], focusVisible: ['input'] } },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'ana@', invalid: true },
};
export const ReadOnly: Story = {
  tags: ['!dev'],
  args: {
    defaultValue: 'ana@example.com',
    readOnly: true,
    readOnlyReason: 'Only the owner changes it',
  },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'ana@example.com', disabled: true, disabledReason: 'Set by your account' },
};
