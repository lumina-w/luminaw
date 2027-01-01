import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CheckboxGroup, type CheckboxGroupProps } from '@/components/molecules/checkbox-group';
import { deviceFrame } from '@/foundations/desktop-frame';

/** Keeps the checked values, as the product would. */
function Example({ onValueChange, value: initial, ...props }: CheckboxGroupProps) {
  const [value, setValue] = useState(initial);
  return (
    <CheckboxGroup
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
}

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['beta'],
  args: {
    legend: 'Sections they can open',
    name: 'sections',
    options: [
      { value: 'catalog', label: 'Catalog' },
      { value: 'sales', label: 'Sales' },
      { value: 'support', label: 'Support' },
      { value: 'finance', label: 'Finance' },
    ],
    value: ['catalog'],
    onValueChange: () => {},
  },
  render: (args) => <Example {...args} />,
  decorators: [deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof CheckboxGroup>;

export const Playground: Story = {};

export const WithHint: Story = {
  tags: ['!dev'],
  args: { hint: 'You can change them later in People.' },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { value: [], error: 'Choose at least one section.' },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['input[value="catalog"]'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Saving the changes' },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { columns: 2 },
};
