import type { Meta, StoryObj } from '@storybook/react-vite';
import { Meter } from '@/components/atoms/meter';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Meter',
  component: Meter,
  tags: ['beta'],
  args: {
    label: 'Instagram, sent today',
    value: 24,
    max: 40,
    low: 20,
    high: 30,
    valueText: '24 sent, inside the target',
  },
  // A meter fills its container, so its preview gives it one to fill.
  decorators: [
    (Story) => (
      <div className="w-full max-w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Under: Story = {
  tags: ['!dev'],
  args: { value: 12, valueText: '12 sent, 8 to go' },
};
export const Over: Story = {
  tags: ['!dev'],
  args: { value: 36, valueText: '36 sent, 6 over the target' },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { value: 0, valueText: 'None sent, 20 to go' },
};
export const Full: Story = {
  tags: ['!dev'],
  args: { value: 52, valueText: '52 sent, 22 over the target' },
};
export const Narrow: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
};
