import type { Meta, StoryObj } from '@storybook/react-vite';
import { Mail } from 'lucide-react';
import { Notice } from '@/components/molecules/notice';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Notice',
  component: Notice,
  tags: ['beta'],
  args: { title: 'Message sent', children: 'We will reply in one working day.' },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Information: Story = {
  tags: ['!dev'],
  args: { tone: 'info', title: 'Draft', children: 'Only you can see it.' },
};
export const Warning: Story = {
  tags: ['!dev'],
  args: {
    tone: 'warning',
    title: 'Payment pending',
    children: 'Pay before May 4 to keep the plan.',
  },
};
export const Danger: Story = {
  tags: ['!dev'],
  args: { tone: 'danger', title: 'Payment declined', children: 'Try another card.' },
};
export const Neutral: Story = {
  tags: ['!dev'],
  args: { tone: 'neutral', title: 'Legal note', children: 'Prices do not include taxes.' },
};
export const NoTitle: Story = {
  tags: ['!dev'],
  args: { title: undefined },
};
export const CustomIcon: Story = {
  tags: ['!dev'],
  args: { icon: Mail },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    tone: 'warning',
    title: 'Payment pending',
    children: 'Pay before May 4 to keep the plan, its projects and the people you invited.',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
