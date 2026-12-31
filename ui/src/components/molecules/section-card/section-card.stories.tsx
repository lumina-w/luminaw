import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/atoms/badge';
import { Button } from '@/components/atoms/button';
import { Row } from '@/components/molecules/row';
import { SectionCard } from '@/components/molecules/section-card';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/SectionCard',
  component: SectionCard,
  tags: ['beta'],
  args: {
    title: 'Next follow-ups',
    children: [
      <Row key="monday" label="Monday">
        Closing call
      </Row>,
      <Row key="friday" label="Friday">
        Send the proposal
      </Row>,
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SectionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Complete: Story = {
  tags: ['!dev'],
  args: {
    badge: <Badge>3</Badge>,
    description: 'Those due this week.',
    actions: (
      <Button size="sm" variant="ghost">
        Add
      </Button>
    ),
  },
};
export const WithBadge: Story = {
  tags: ['!dev'],
  args: { badge: <Badge>3</Badge> },
};
export const Inner: Story = {
  tags: ['!dev'],
  args: { level: 3 },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'Follow-ups of the clients of this month',
    description: 'Those due this week.',
    actions: (
      <Button size="sm" variant="ghost">
        Add
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
