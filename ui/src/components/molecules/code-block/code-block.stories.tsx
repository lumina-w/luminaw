import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeBlock } from '@/components/molecules/code-block';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/CodeBlock',
  component: CodeBlock,
  tags: ['beta'],
  args: { label: 'bash', children: 'pnpm install\npnpm test' },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoLabel: Story = {
  tags: ['!dev'],
  args: { label: undefined },
};
export const NotCopyable: Story = {
  tags: ['!dev'],
  args: { copyable: false },
};
export const CodeOnly: Story = {
  tags: ['!dev'],
  args: { label: undefined, copyable: false },
};
export const Copied: Story = {
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: () => Promise.resolve() },
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Copy code' }));
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const LongLine: Story = {
  tags: ['!dev'],
  args: { children: 'docker compose --env-file .env.local --profile ui up --detach --wait' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
