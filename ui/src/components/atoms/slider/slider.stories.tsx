import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from '@/components/atoms/slider';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Slider',
  component: Slider,
  tags: ['beta'],
  args: { 'aria-label': 'Team size', defaultValue: 8, max: 20, min: 1 },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof Slider>;

export const Playground: Story = {};

export const WithValue: Story = {
  tags: ['!dev'],
  args: { valued: true },
};
export const InWords: Story = {
  tags: ['!dev'],
  args: { 'aria-label': 'Pages', formatValue: (value) => `${value} pages`, valued: true },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['input'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['input'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Set by your plan', valued: true },
};
