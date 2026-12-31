import type { Meta, StoryObj } from '@storybook/react-vite';
import { LayoutGrid, List } from 'lucide-react';
import { SegmentedFilter } from '@/components/molecules/segmented-filter';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/SegmentedFilter',
  component: SegmentedFilter,
  tags: ['beta'],
  args: {
    label: 'Status',
    options: [
      { value: 'all', label: 'All' },
      { value: 'open', label: 'Open' },
      { value: 'closed', label: 'Closed' },
    ],
  },
} satisfies Meta<typeof SegmentedFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithIcons: Story = {
  tags: ['!dev'],
  args: {
    label: 'View',
    options: [
      { value: 'list', label: 'List', icon: List },
      { value: 'grid', label: 'Grid', icon: LayoutGrid },
    ],
  },
};
export const IconOnly: Story = {
  tags: ['!dev'],
  args: {
    label: 'View',
    options: [
      { value: 'list', label: 'List', icon: List, iconOnly: true },
      { value: 'grid', label: 'Grid', icon: LayoutGrid, iconOnly: true },
    ],
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['label:nth-child(2)'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['label:first-child input'] } },
};
export const Narrow: Story = {
  tags: ['!dev'],
  args: {
    options: [
      { value: 'all', label: 'All' },
      { value: 'open', label: 'Open' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
