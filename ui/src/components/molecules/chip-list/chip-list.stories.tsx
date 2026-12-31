import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChipList } from '@/components/molecules/chip-list';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ChipList',
  component: ChipList,
  tags: ['beta'],
  args: {
    label: 'Topics',
    items: [
      { value: 'design', label: 'Design' },
      { value: 'code', label: 'Code' },
      { value: 'security', label: 'Security' },
    ],
  },
} satisfies Meta<typeof ChipList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithCounts: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { value: 'design', label: 'Design', count: 12 },
      { value: 'code', label: 'Code', count: 5 },
    ],
  },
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
