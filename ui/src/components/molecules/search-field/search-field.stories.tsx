import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '@/components/molecules/field';
import { SearchField } from '@/components/molecules/search-field';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/SearchField',
  component: SearchField,
  tags: ['beta'],
  args: { 'aria-label': 'Search clients', placeholder: 'Name or city' },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof SearchField>;

export const Playground: Story = {};

export const WithShortcut: Story = {
  tags: ['!dev'],
  args: { shortcut: '/' },
};
export const Filled: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'Medellín' },
};
export const InField: Story = {
  tags: ['!dev'],
  render: (args) => (
    <Field helper="By name or city." label="Clients">
      {(control) => <SearchField {...args} {...control} aria-label={undefined} />}
    </Field>
  ),
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['[data-field]'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['input'] } },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'M', invalid: true },
};
export const ReadOnly: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'Medellín', readOnly: true },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'There are no clients yet' },
};
export const Narrow: Story = {
  tags: ['!dev'],
  args: { shortcut: '/' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
