import type { Meta, StoryObj } from '@storybook/react-vite';
import { Numeral } from '@/components/atoms/numeral';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Numeral',
  component: Numeral,
  tags: ['beta'],
  args: { value: 1 },
} satisfies Meta<typeof Numeral>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Behind: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="relative grid min-h-40 w-60 content-end border border-border bg-surface p-4">
        <Story />
        <span className="font-display text-heading-md text-fg">Build</span>
      </div>
    ),
  ],
  args: { className: 'absolute top-0 right-2', value: 3 },
};
