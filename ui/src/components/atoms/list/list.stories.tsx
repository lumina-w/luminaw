import type { Meta, StoryObj } from '@storybook/react-vite';
import { List } from '@/components/atoms/list';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/List',
  component: List,
  tags: ['beta'],
  args: { children: [<li key="users">Unlimited users</li>, <li key="mail">Support by email</li>] },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Diamond: Story = {
  tags: ['!dev'],
  args: { marker: 'diamond' },
};
export const Dot: Story = {
  tags: ['!dev'],
  args: { marker: 'dot' },
};
export const Check: Story = {
  tags: ['!dev'],
  args: { marker: 'check' },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    children: [
      <li key="long">A long item wraps under its own text and not under the mark of the list</li>,
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
