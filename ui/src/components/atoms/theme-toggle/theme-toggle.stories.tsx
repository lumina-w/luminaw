import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeToggle } from '@/components/atoms/theme-toggle';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/ThemeToggle',
  component: ThemeToggle,
  tags: ['beta'],
  args: { label: 'Dark theme', onThemeChange: () => {}, theme: 'light' },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dark: Story = {
  tags: ['!dev'],
  args: { theme: 'dark' },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
