import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimeInput, type TimeInputProps } from '@/components/molecules/time-input';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/TimeInput',
  component: TimeInput,
  tags: ['beta'],
  args: {
    'aria-label': 'Meeting time',
    defaultValue: '14:30',
    labels: { hour: 'Hour', minute: 'Minutes' },
    locale: 'en-US',
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<TimeInputProps>;

export default meta;
type Story = StoryObj<TimeInputProps>;

export const Playground: Story = {};

export const TwentyFourHours: Story = { tags: ['!dev'], args: { locale: 'en-GB' } };
export const Empty: Story = { tags: ['!dev'], args: { defaultValue: '' } };
export const Invalid: Story = { tags: ['!dev'], args: { defaultValue: '', invalid: true } };
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'The meeting is already confirmed' },
};
