import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { DateInput, type DateInputProps } from '@/components/molecules/date-input';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/DateInput',
  component: DateInput,
  tags: ['beta'],
  args: {
    'aria-label': 'Due date',
    labels: { open: 'Choose date', previousMonth: 'Previous month', nextMonth: 'Next month' },
    locale: 'en-US',
    placeholder: 'Choose a date',
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<DateInputProps>;

export default meta;
type Story = StoryObj<DateInputProps>;

export const Playground: Story = {};

const timed = {
  'aria-label': 'Meeting',
  time: true,
  timeLabels: { hour: 'Hour', minute: 'Minutes' },
} as const;

export const WithTime: Story = {
  tags: ['!dev'],
  args: { ...timed, defaultValue: '2026-12-15T14:30' },
};
export const Selected: Story = { tags: ['!dev'], args: { defaultValue: '2026-12-15' } };
export const Invalid: Story = { tags: ['!dev'], args: { invalid: true } };
export const Disabled: Story = {
  tags: ['!dev'],
  args: {
    defaultValue: '2026-12-15',
    disabled: true,
    disabledReason: 'The due date is set by the owner',
  },
};
export const Phone: Story = {
  tags: ['!dev'],
  args: { ...timed, defaultValue: '2026-12-15T14:30' },
  decorators: [
    (Story: ComponentType) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
};

/** The open calendar, for the interaction and accessibility checks. */
export const Open: Story = {
  tags: ['!dev'],
  args: { defaultValue: '2026-12-15', min: '2026-12-10', max: '2026-12-20' },
  decorators: [
    (Story: ComponentType) => (
      <div className="min-h-96 w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('combobox', { name: 'Due date' }));
    await expect(canvas.getByRole('dialog')).toHaveAttribute('data-open');
  },
};
