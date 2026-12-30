import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag } from '@/components/atoms/tag';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Tag',
  component: Tag,
  tags: ['beta'],
  args: { children: 'Security', href: '#security' },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Ghost: Story = {
  tags: ['!dev'],
  args: { variant: 'ghost' },
};
export const Current: Story = {
  tags: ['!dev'],
  args: { current: true },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['a'] } },
};
export const CurrentHover: Story = {
  tags: ['!dev'],
  args: { current: true },
  parameters: { pseudo: { hover: ['a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['a'] } },
};
