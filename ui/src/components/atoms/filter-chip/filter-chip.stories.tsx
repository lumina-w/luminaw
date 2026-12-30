import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterChip } from '@/components/atoms/filter-chip';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/FilterChip',
  component: FilterChip,
  tags: ['beta'],
  args: { children: 'Design', selected: false },
} satisfies Meta<typeof FilterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Selected: Story = {
  tags: ['!dev'],
  args: { selected: true },
};
export const Count: Story = {
  tags: ['!dev'],
  args: { count: 8 },
};
export const SelectedCount: Story = {
  tags: ['!dev'],
  args: { selected: true, count: 8 },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const SelectedHover: Story = {
  tags: ['!dev'],
  args: { selected: true },
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'No posts yet' },
};
