import type { Meta, StoryObj } from '@storybook/react-vite';
import { Disclosure } from '@/components/molecules/disclosure';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Disclosure',
  component: Disclosure,
  tags: ['beta'],
  args: {
    summary: 'What the plan includes',
    children: 'Five people, ten projects and support by email.',
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Disclosure>;

export default meta;
type Story = StoryObj<typeof Disclosure>;

export const Playground: Story = {};

export const WithMeta: Story = {
  tags: ['!dev'],
  args: { meta: '3 items' },
};
export const PlusIndicator: Story = {
  tags: ['!dev'],
  args: { indicator: 'plus' },
};
export const InHeading: Story = {
  tags: ['!dev'],
  args: { headingLevel: 3 },
};
export const Open: Story = {
  tags: ['!dev'],
  args: { defaultOpen: true },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button'] } },
};
export const Disabled: Story = {
  tags: ['!dev'],
  args: { disabled: true, disabledReason: 'Choose a plan first' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button'));
  },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    defaultOpen: true,
    summary: 'What the plan includes for a team of five',
    meta: '3 items',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
