import type { Meta, StoryObj } from '@storybook/react-vite';
import { Money } from '@/components/molecules/money';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Money',
  component: Money,
  tags: ['beta'],
  args: { amount: 1250000, currency: 'COP', locale: 'es-CO' },
} satisfies Meta<typeof Money>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dollars: Story = {
  tags: ['!dev'],
  args: { amount: 300, currency: 'USD', locale: 'en-US' },
};
export const WithEquivalent: Story = {
  tags: ['!dev'],
  args: { amount: 300, currency: 'USD', equivalent: { amount: 1230000, currency: 'COP' } },
};
export const Income: Story = {
  tags: ['!dev'],
  args: { amount: 450000, signed: true },
};
export const Expense: Story = {
  tags: ['!dev'],
  args: { amount: -120000, signed: true },
};
export const Large: Story = {
  tags: ['!dev'],
  args: { amount: 1250000000, equivalent: { amount: 304878.05, currency: 'USD' } },
};
