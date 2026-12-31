import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '@/components/atoms/input';
import { Textarea } from '@/components/atoms/textarea';
import { Field } from '@/components/molecules/field';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Field',
  component: Field,
  tags: ['beta'],
  args: {
    label: 'Email',
    helper: 'We reply in one working day.',
    placeholder: 'ana@example.com',
    children: (control) => <Input {...control} type="email" />,
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;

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
export const NoHelper: Story = {
  tags: ['!dev'],
  args: { helper: undefined },
};
export const WithTextarea: Story = {
  tags: ['!dev'],
  args: {
    label: 'Message',
    placeholder: 'What do you need?',
    children: (control) => <Textarea {...control} />,
  },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: {
    error: 'Write an address with an @.',
    children: (control) => <Input {...control} defaultValue="ana" type="email" />,
  },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: {
    children: (control) => (
      <Input
        {...control}
        defaultValue="ana@example.com"
        disabled
        disabledReason="Your company sets it"
      />
    ),
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['input'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { helper: 'We only use it to answer you, and we reply in one working day.' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
