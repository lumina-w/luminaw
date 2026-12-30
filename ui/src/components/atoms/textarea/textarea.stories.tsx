import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from '@/components/atoms/textarea';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Textarea',
  component: Textarea,
  tags: ['beta'],
  args: { 'aria-label': 'Message', placeholder: 'Tell us about your project' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Playground: Story = {};

export const Filled: Story = {
  tags: ['!dev'],
  args: {
    defaultValue:
      'We need a web app to manage our orders, with access for the sales team and the warehouse.',
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['textarea'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focus: ['textarea'], focusVisible: ['textarea'] } },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'Hi', invalid: true },
};
export const ReadOnly: Story = {
  tags: ['!dev'],
  args: {
    defaultValue: 'Approved on May 4.',
    readOnly: true,
    readOnlyReason: 'The approval is closed',
  },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: {
    defaultValue: 'Approved on May 4.',
    disabled: true,
    disabledReason: 'Set by your account',
  },
};
