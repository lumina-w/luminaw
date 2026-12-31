import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Select } from '@/components/atoms/select';
import { SearchField } from '@/components/molecules/search-field';
import { SegmentedFilter } from '@/components/molecules/segmented-filter';
import { deviceFrame } from '@/foundations/desktop-frame';
import { FilterToolbar } from '@/components/organisms/filter-toolbar';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/FilterToolbar',
  component: FilterToolbar,
  tags: ['beta'],
  args: {
    label: 'Filter the clients',
    search: <SearchField aria-label="Search the clients" placeholder="Name or city" />,
    filters: (
      <Select
        aria-label="Stage"
        placeholder="Every stage"
        emptyText="No stages"
        options={[
          { value: 'new', label: 'New' },
          { value: 'won', label: 'Won' },
        ]}
      />
    ),
    summary: '38 clients',
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof FilterToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const SearchOnly: Story = {
  tags: ['!dev'],
  args: { filters: undefined, summary: undefined },
};
export const WithActions: Story = {
  tags: ['!dev'],
  args: { actions: <Button icon={Plus}>Add a client</Button> },
};
export const WithView: Story = {
  tags: ['!dev'],
  args: {
    view: (
      <SegmentedFilter
        label="View"
        defaultValue="list"
        options={[
          { value: 'list', label: 'List' },
          { value: 'board', label: 'Board' },
        ]}
      />
    ),
  },
};
export const Filtered: Story = {
  tags: ['!dev'],
  args: { summary: '4 clients', onClear: () => undefined, clearLabel: 'Remove the filters' },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    view: (
      <SegmentedFilter
        label="View"
        defaultValue="list"
        options={[
          { value: 'list', label: 'List' },
          { value: 'board', label: 'Board' },
        ]}
      />
    ),
    actions: <Button icon={Plus}>Add a client</Button>,
  },
};
