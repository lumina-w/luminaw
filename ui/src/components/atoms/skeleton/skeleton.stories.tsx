import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from '@/components/atoms/skeleton';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  tags: ['beta'],
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Lines: Story = {
  tags: ['!dev'],
  args: { lines: 3 },
};
export const Block: Story = {
  tags: ['!dev'],
  args: { shape: 'block' },
};
export const Circle: Story = {
  tags: ['!dev'],
  args: { shape: 'circle' },
};
export const CustomSize: Story = {
  tags: ['!dev'],
  args: { shape: 'block', height: 48, width: '50%' },
};
