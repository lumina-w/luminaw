import type { Meta, StoryObj } from '@storybook/react-vite';
import { Code } from '@/components/atoms/code';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Code',
  component: Code,
  tags: ['beta'],
  args: { children: 'pnpm build' },
} satisfies Meta<typeof Code>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const InText: Story = {
  tags: ['!dev'],
  render: () => (
    <p className="m-0 font-body text-body-md text-fg">
      Run <Code>pnpm build</Code> before publishing.
    </p>
  ),
};
export const Long: Story = {
  tags: ['!dev'],
  args: { children: 'packages/ui/src/components/atoms/code/code.stories.tsx' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
