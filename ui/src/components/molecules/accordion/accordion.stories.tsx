import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from '@/components/molecules/accordion';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Accordion',
  component: Accordion,
  tags: ['beta'],
  args: {
    items: [
      {
        id: 'cost',
        summary: 'How much does it cost?',
        content: 'It depends on the size of the team.',
      },
      {
        id: 'time',
        summary: 'How long does it take?',
        content: 'Two weeks for the first version.',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Questions: Story = {
  tags: ['!dev'],
  args: { indicator: 'plus', headingLevel: 3 },
};
export const Multiple: Story = {
  tags: ['!dev'],
  args: { multiple: true, defaultValue: ['cost', 'time'] },
};
export const OneOpen: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'cost' },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: {
    items: [
      {
        id: 'cost',
        summary: 'How much does it cost?',
        content: 'It depends on the size of the team.',
      },
      {
        id: 'time',
        summary: 'How long does it take?',
        content: 'Two weeks for the first version.',
      },
      {
        id: 'team',
        summary: 'Who works on it?',
        content: '',
        disabled: true,
        disabledReason: 'We tell you after the first call',
      },
    ],
  },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { defaultValue: 'cost' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
