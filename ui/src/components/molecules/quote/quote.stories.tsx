import type { Meta, StoryObj } from '@storybook/react-vite';
import { Quote } from '@/components/molecules/quote';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Quote',
  component: Quote,
  tags: ['beta'],
  args: { attribution: 'Dieter Rams', children: 'Less, but better.' },
} satisfies Meta<typeof Quote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Pull: Story = {
  tags: ['!dev'],
  args: { attribution: 'Case study', children: 'Two days, not two weeks.', variant: 'pull' },
};
export const Statement: Story = {
  tags: ['!dev'],
  args: { attribution: 'Lúmina W', children: 'Make it simple.', variant: 'statement' },
};
export const Emphasis: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <>
        Less, but <em>better</em>.
      </>
    ),
  },
};
export const NoAttribution: Story = {
  tags: ['!dev'],
  args: { attribution: undefined },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    children:
      'Good design is as little design as possible, because it concentrates on the essential.',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
