import type { Meta, StoryObj } from '@storybook/react-vite';
import { Ellipsis } from 'lucide-react';
import { Badge } from '@/components/atoms/badge';
import { Text } from '@/components/atoms/text';
import { DropdownMenu } from '@/components/molecules/dropdown-menu';
import { EmptyState } from '@/components/molecules/empty-state';
import { Money } from '@/components/molecules/money';
import type { DataTableColumn } from '@/components/organisms/data-table';
import { deviceFrame } from '@/foundations/desktop-frame';
import { DataTable } from '@/components/organisms/data-table';

interface Client {
  id: string;
  name: string;
  stage: string;
  value: number;
}

const rows: Client[] = [
  { id: 'a', name: 'Bakery', stage: 'New', value: 800000 },
  { id: 'b', name: 'Florist', stage: 'Talking', value: 1200000 },
  { id: 'c', name: 'Gym', stage: 'Won', value: 2500000 },
];

const columns: DataTableColumn<Client>[] = [
  { id: 'name', header: 'Name', cell: (row) => row.name, sortable: true, primary: true },
  { id: 'stage', header: 'Stage', cell: (row) => <Badge variant="subtle">{row.stage}</Badge> },
  {
    id: 'value',
    header: 'Value',
    align: 'end',
    sortable: true,
    cell: (row) => <Money amount={row.value} currency="COP" locale="es-CO" />,
  },
];

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/DataTable',
  component: DataTable<Client>,
  tags: ['beta'],
  args: { label: 'Clients', columns, rows, rowKey: (row) => row.id },
  decorators: [deviceFrame('w-full max-w-3xl', { className: 'p-4', height: 'auto' })],
} satisfies Meta<typeof DataTable<Client>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sorted: Story = {
  tags: ['!dev'],
  args: { sort: { column: 'name', direction: 'ascending' }, onSortChange: () => undefined },
};
export const Selectable: Story = {
  tags: ['!dev'],
  args: {
    selection: {
      selected: ['b'],
      onChange: () => undefined,
      allLabel: 'Select every client',
      rowLabel: (key) => `Select ${rows.find((row) => row.id === key)!.name}`,
    },
  },
};
export const WithActions: Story = {
  tags: ['!dev'],
  args: {
    actionsLabel: 'Actions',
    rowActions: (row) => (
      <DropdownMenu
        label={`Actions for ${row.name}`}
        icon={Ellipsis}
        iconOnly
        align="end"
        items={[{ label: 'Edit' }, { label: 'Delete', danger: true }]}
      />
    ),
  },
};
export const Captioned: Story = { tags: ['!dev'], args: { captioned: true } };
export const WithFooter: Story = {
  tags: ['!dev'],
  args: { footer: <Text variant="body-sm">3 clients</Text> },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['tbody tr:first-child'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  args: { sort: { column: 'name', direction: 'ascending' }, onSortChange: () => undefined },
  parameters: { pseudo: { focusVisible: ['th:first-child button'] } },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { rows: [], empty: <EmptyState title="No clients yet" description="Add the first one." /> },
};
export const Narrow: Story = {
  tags: ['!dev'],
  args: {
    selection: {
      selected: ['b'],
      onChange: () => undefined,
      allLabel: 'Select every client',
      rowLabel: (key) => `Select ${rows.find((row) => row.id === key)!.name}`,
    },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    sort: { column: 'name', direction: 'ascending' },
    onSortChange: () => undefined,
    selection: {
      selected: ['b'],
      onChange: () => undefined,
      allLabel: 'Select every client',
      rowLabel: (key) => `Select ${rows.find((row) => row.id === key)!.name}`,
    },
  },
};
