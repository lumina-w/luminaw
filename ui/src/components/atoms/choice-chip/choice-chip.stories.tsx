import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId } from 'react';
import { ChoiceChip } from '@/components/atoms/choice-chip';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/ChoiceChip',
  component: ChoiceChip,
  tags: ['beta'],
  args: { children: 'Design', value: 'design' },
} satisfies Meta<typeof ChoiceChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Checked: Story = {
  tags: ['!dev'],
  args: { defaultChecked: true },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['label'] } },
};
export const CheckedHover: Story = {
  tags: ['!dev'],
  args: { defaultChecked: true },
  parameters: { pseudo: { hover: ['label'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['input'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Not available yet' },
};
export const CheckedDisabled: Story = {
  tags: ['!dev'],
  args: { defaultChecked: true, disabled: true, disabledReason: 'Included in every plan' },
};
export const Single: Story = {
  tags: ['!dev'],
  render: function SingleChoice() {
    const name = useId();
    return (
      <fieldset className="m-0 flex flex-wrap gap-4 border-0 p-0">
        <legend className="sr-only">Budget</legend>
        <ChoiceChip name={name} value="s">
          Under 2M
        </ChoiceChip>
        <ChoiceChip name={name} value="m" defaultChecked>
          2M to 5M
        </ChoiceChip>
        <ChoiceChip name={name} value="x" disabled disabledReason="Not offered in your region">
          Over 5M
        </ChoiceChip>
      </fieldset>
    );
  },
};
export const Multiple: Story = {
  tags: ['!dev'],
  render: () => (
    <fieldset className="m-0 flex flex-wrap gap-4 border-0 p-0">
      <legend className="sr-only">Services</legend>
      <ChoiceChip type="checkbox" name="services" value="design">
        Design
      </ChoiceChip>
      <ChoiceChip type="checkbox" name="services" value="development" defaultChecked>
        Development
      </ChoiceChip>
      <ChoiceChip type="checkbox" name="services" value="security">
        Security
      </ChoiceChip>
    </fieldset>
  ),
};
