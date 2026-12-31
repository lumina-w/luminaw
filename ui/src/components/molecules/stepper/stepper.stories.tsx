import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper } from '@/components/molecules/stepper';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Stepper',
  component: Stepper,
  tags: ['beta'],
  args: {
    current: 1,
    progressLabel: 'Step 1 of 2',
    steps: [{ label: 'Verify it is you' }, { label: 'New password' }],
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const LastStep: Story = {
  tags: ['!dev'],
  args: { current: 2, progressLabel: 'Step 2 of 2' },
};
export const ThreeSteps: Story = {
  tags: ['!dev'],
  args: {
    current: 2,
    progressLabel: 'Step 2 of 3',
    steps: [{ label: 'Company' }, { label: 'Team' }, { label: 'Billing' }],
  },
};
export const Narrow: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
