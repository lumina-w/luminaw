import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Price } from '@/components/atoms/price';
import { SegmentedFilter } from '@/components/molecules/segmented-filter';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Pricing } from '@/components/organisms/pricing';

const plans = [
  {
    id: 'start',
    name: 'Start',
    price: <Price amount={90000} currency="COP" period="/ month" />,
    features: ['1 person', '100 clients', 'Email support'],
    action: (
      <Button variant="secondary" icon={ArrowRight}>
        Choose Start
      </Button>
    ),
  },
  {
    id: 'team',
    name: 'Team',
    price: <Price amount={240000} currency="COP" period="/ month" />,
    features: ['5 people', 'Clients with no limit', 'Answers in one day', 'Reports'],
    action: <Button icon={ArrowRight}>Choose Team</Button>,
    highlighted: true,
    badge: 'Most chosen',
  },
];

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Pricing',
  component: Pricing,
  tags: ['beta'],
  args: { title: 'Prices', plans },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Pricing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OnePlan: Story = { tags: ['!dev'], args: { plans: plans.slice(0, 1) } };
export const WithNotes: Story = {
  tags: ['!dev'],
  args: {
    intro: 'Change or leave when you want.',
    footnote: 'Prices include taxes.',
    plans: plans.slice(1).map((plan) => ({
      ...plan,
      priceNote: 'Billed yearly',
      description: 'For teams that sell every day.',
    })),
  },
};
export const WithControls: Story = {
  tags: ['!dev'],
  args: {
    controls: (
      <SegmentedFilter
        label="Billing"
        options={[
          { value: 'month', label: 'Monthly' },
          { value: 'year', label: 'Yearly' },
        ]}
        value="month"
        onValueChange={() => undefined}
      />
    ),
    plans: plans.slice(0, 1),
  },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
