import type { Meta, StoryObj } from '@storybook/react-vite';
import { Eyebrow } from '@/components/atoms/eyebrow';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Eyebrow',
  component: Eyebrow,
  tags: ['beta'],
  args: { children: 'Services' },
} satisfies Meta<typeof Eyebrow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Muted: Story = {
  tags: ['!dev'],
  args: { tone: 'muted' },
};
export const Rule: Story = {
  tags: ['!dev'],
  args: { rule: true },
};
export const AboveHeading: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-2">
      <Eyebrow>Services</Eyebrow>
      <span className="font-display text-heading-lg text-fg">Software for your team</span>
    </div>
  ),
};
