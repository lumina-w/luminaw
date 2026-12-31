import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from '@/components/molecules/toast';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Toast',
  component: Toast,
  tags: ['beta'],
  args: {
    title: 'Link copied',
    children: 'It is ready to share.',
    closeLabel: 'Close',
    duration: 0,
    onClose: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Info: Story = {
  tags: ['!dev'],
  args: { tone: 'info', title: 'Draft saved', children: 'You can go on later.' },
};
export const Warning: Story = {
  tags: ['!dev'],
  args: { tone: 'warning', title: 'Payment pending', children: 'Complete it to continue.' },
};
export const Danger: Story = {
  tags: ['!dev'],
  args: { tone: 'danger', title: 'Not sent', children: 'Check the connection and try again.' },
};
export const TitleOnly: Story = {
  tags: ['!dev'],
  args: { children: undefined },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'The proposal for the new site was sent',
    children: 'The client gets it by email in the next few minutes, with a link to accept it.',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
