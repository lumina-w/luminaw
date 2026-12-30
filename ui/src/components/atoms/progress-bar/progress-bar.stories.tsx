import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from '@/components/atoms/progress-bar';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/ProgressBar',
  component: ProgressBar,
  tags: ['beta'],
  args: { label: 'Reading progress', value: 40 },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Empty: Story = {
  tags: ['!dev'],
  args: { value: 0 },
};
export const Complete: Story = {
  tags: ['!dev'],
  args: { value: 100 },
};
export const Steps: Story = {
  tags: ['!dev'],
  args: { label: 'Setup', max: 8, value: 3, valueText: '3 of 8 steps' },
};
