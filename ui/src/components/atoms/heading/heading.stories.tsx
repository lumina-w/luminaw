import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '@/components/atoms/heading';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Heading',
  component: Heading,
  tags: ['beta'],
  args: { children: 'What we do', level: 2 },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Level1: Story = {
  tags: ['!dev'],
  args: { children: 'Software for growing teams', level: 1 },
};
export const Level3: Story = {
  tags: ['!dev'],
  args: { level: 3 },
};
export const Level4: Story = {
  tags: ['!dev'],
  args: { level: 4 },
};
export const Level5: Story = {
  tags: ['!dev'],
  args: { level: 5 },
};
export const Level6: Story = {
  tags: ['!dev'],
  args: { level: 6 },
};
export const OwnStyle: Story = {
  tags: ['!dev'],
  args: { level: 2, variant: 'heading-sm' },
};
export const Supporting: Story = {
  tags: ['!dev'],
  args: { level: 4, tone: 'secondary' },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { children: 'We build the software that growing teams need', level: 3 },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
