import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { FilterBar } from '@/components/molecules/filter-bar';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/FilterBar',
  component: FilterBar,
  tags: ['beta'],
  args: {
    label: 'Topics',
    items: [
      { value: 'design', label: 'Design' },
      { value: 'code', label: 'Code' },
      { value: 'security', label: 'Security' },
    ],
    onChange: () => undefined,
    selected: ['design'],
  },
  render: function Controlled(args) {
    const [selected, setSelected] = useState(args.selected);
    return <FilterBar {...args} onChange={setSelected} selected={selected} />;
  },
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoneOn: Story = {
  tags: ['!dev'],
  args: { selected: [] },
};
export const WithCounts: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { value: 'design', label: 'Design', count: 12 },
      { value: 'code', label: 'Code', count: 5 },
    ],
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['li:last-child button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['li:first-child button'] } },
};
export const Narrow: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
};
