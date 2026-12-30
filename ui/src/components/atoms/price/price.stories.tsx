import type { Meta, StoryObj } from '@storybook/react-vite';
import { Price } from '@/components/atoms/price';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Price',
  component: Price,
  tags: ['beta'],
  args: { amount: 450000, currency: 'COP' },
} satisfies Meta<typeof Price>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dollars: Story = {
  tags: ['!dev'],
  args: { amount: 49.5, currency: 'USD' },
};
export const Period: Story = {
  tags: ['!dev'],
  args: { period: '/ month' },
};
export const InHeading: Story = {
  tags: ['!dev'],
  render: (args) => (
    <span className="font-display text-heading-lg text-fg">
      <Price {...args} />
    </span>
  ),
};
