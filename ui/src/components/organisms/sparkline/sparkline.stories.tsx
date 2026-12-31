import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stat } from '@/components/molecules/stat';
import { Sparkline } from '@/components/organisms/sparkline';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Sparkline',
  component: Sparkline,
  tags: ['beta'],
  args: { label: 'Income, six months, rising', values: [2.1, 2.4, 2.2, 3.1, 3.6, 4.2] },
} satisfies Meta<typeof Sparkline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Falling: Story = {
  tags: ['!dev'],
  args: { label: 'Pending tasks, six weeks, falling', tone: 2, values: [18, 16, 17, 11, 8, 5] },
};
export const Flat: Story = {
  tags: ['!dev'],
  args: { label: 'Income, four months, with no change', values: [3, 3, 3, 3] },
};
export const BesideStat: Story = {
  tags: ['!dev'],
  render: (args) => <Stat value="$4.2M" label="Income this month" note={<Sparkline {...args} />} />,
};
