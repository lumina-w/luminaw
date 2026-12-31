import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@/components/atoms/text';
import type { StageBoardColumn } from '@/components/organisms/stage-board';
import { deviceFrame } from '@/foundations/desktop-frame';
import { StageBoard } from '@/components/organisms/stage-board';

const columns: StageBoardColumn[] = [
  {
    id: 'new',
    title: 'New',
    empty: 'Nobody new.',
    cards: [
      { id: 'a', name: 'Bakery', content: <Text variant="body-sm">Website for a bakery</Text> },
      { id: 'b', name: 'Florist', content: <Text variant="body-sm">Shop for a florist</Text> },
    ],
  },
  {
    id: 'talking',
    title: 'Talking',
    empty: 'Nobody talking.',
    cards: [{ id: 'c', name: 'Gym', content: <Text variant="body-sm">Bookings for a gym</Text> }],
  },
  { id: 'won', title: 'Won', empty: 'Nobody yet.', cards: [] },
];

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/StageBoard',
  component: StageBoard,
  tags: ['beta'],
  args: {
    label: 'Sales',
    columns,
    onMove: () => undefined,
    moveLabel: (card) => `Move ${card.name}`,
    moveToLabel: (column) => `Move to ${column.title}`,
  },
  decorators: [deviceFrame('w-full max-w-3xl', { className: 'p-4', height: 'auto' })],
} satisfies Meta<typeof StageBoard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ReadOnly: Story = { tags: ['!dev'], args: { onMove: undefined } };
export const WithTotals: Story = {
  tags: ['!dev'],
  args: {
    columns: columns.map((column) => ({
      ...column,
      summary: column.cards.length > 0 ? '$ 1.200.000' : '$ 0',
    })),
  },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { columns: columns.map((column) => ({ ...column, cards: [] })) },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['li:first-child button'] } },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
