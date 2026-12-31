import type { Meta, StoryObj } from '@storybook/react-vite';
import { Composer } from '@/components/molecules/composer';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Composer',
  component: Composer,
  tags: ['beta'],
  args: {
    label: 'Message',
    sendLabel: 'Send',
    emptyReason: 'Write a message first',
    placeholder: 'Write a message',
    onSend: () => undefined,
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Composer>;

export default meta;
type Story = StoryObj<typeof Composer>;

export const Playground: Story = {};

export const Written: Story = {
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), 'See you on Monday');
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['textarea'] } },
};
export const Empty: Story = {
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button'));
  },
};
export const Loading: Story = {
  tags: ['!dev'],
  args: { loading: true, loadingReason: 'Sending' },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'The conversation is closed' },
};
export const Narrow: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
