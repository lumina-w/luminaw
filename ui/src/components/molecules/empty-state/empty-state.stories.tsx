import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { EmptyState } from '@/components/molecules/empty-state';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/EmptyState',
  component: EmptyState,
  tags: ['beta'],
  args: {
    title: 'No clients yet',
    description: 'Add the first one to follow its sales.',
    action: <Button icon={Plus}>Add a client</Button>,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoAction: Story = {
  tags: ['!dev'],
  args: { title: 'No results', description: 'Try another filter.', action: undefined },
};
export const TitleOnly: Story = {
  tags: ['!dev'],
  args: { description: undefined, action: undefined },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    description:
      'Add the first one to follow its sales, its contracts and the projects you deliver.',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
