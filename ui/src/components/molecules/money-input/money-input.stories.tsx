import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MoneyInput } from '@/components/molecules/money-input';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/MoneyInput',
  component: MoneyInput,
  tags: ['beta'],
  args: { 'aria-label': 'Amount', currency: 'COP', locale: 'es-CO', value: 1250000 },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value);
    const [currency, setCurrency] = useState(args.currency);
    return (
      <MoneyInput
        {...args}
        currency={currency}
        onCurrencyChange={setCurrency}
        onValueChange={setValue}
        value={value}
      />
    );
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MoneyInput>;

export default meta;
type Story = StoryObj<typeof MoneyInput>;

export const Playground: Story = {};

export const WithCurrencies: Story = {
  tags: ['!dev'],
  args: { currencies: ['COP', 'USD'], currencyLabel: 'Currency' },
};
export const WithConversion: Story = {
  tags: ['!dev'],
  args: {
    currency: 'USD',
    value: 300,
    conversion: { rate: 4100, currency: 'COP', note: 'rate of today' },
  },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { value: undefined, placeholder: '0' },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['textbox'] } },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { invalid: true },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'The invoice is paid' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('textbox'));
  },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { value: 1250000000, currencies: ['COP', 'USD'], currencyLabel: 'Currency' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
