import type { Meta, StoryObj } from '@storybook/react-vite';
import { ErrorText } from '@/components/atoms/error-text';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/ErrorText',
  component: ErrorText,
  tags: ['beta'],
  args: { children: 'Enter a valid email, such as name@company.com.', id: 'error' },
} satisfies Meta<typeof ErrorText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const LongText: Story = {
  tags: ['!dev'],
  args: { children: 'The two passwords are different. Write the same one in both fields.' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
