import type { Meta, StoryObj } from '@storybook/react-vite';
import { Marker } from '@/components/atoms/marker';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Marker',
  component: Marker,
  tags: ['beta'],
} satisfies Meta<typeof Marker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dot: Story = {
  tags: ['!dev'],
  args: { shape: 'dot' },
};
export const Dash: Story = {
  tags: ['!dev'],
  args: { shape: 'dash' },
};
export const Medium: Story = {
  tags: ['!dev'],
  args: { size: 'md' },
};
export const Accent: Story = {
  tags: ['!dev'],
  args: { tone: 'accent' },
};
export const Success: Story = {
  tags: ['!dev'],
  args: { tone: 'success' },
};
export const Warning: Story = {
  tags: ['!dev'],
  args: { tone: 'warning' },
};
export const Danger: Story = {
  tags: ['!dev'],
  args: { tone: 'danger' },
};
export const BetweenFacts: Story = {
  tags: ['!dev'],
  render: () => (
    <p className="m-0 flex items-center gap-3 font-body text-body-sm text-fg">
      May 4 <Marker /> 6 min
    </p>
  ),
};
