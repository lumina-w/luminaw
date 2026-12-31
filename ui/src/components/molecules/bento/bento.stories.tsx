import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bento } from '@/components/molecules/bento';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Bento',
  component: Bento,
  tags: ['beta'],
  args: {
    children: [
      <div key="Design" className="border border-border bg-surface p-4">
        Design
      </div>,
      <div key="Code" className="border border-border bg-surface p-4">
        Code
      </div>,
      <div key="Security" className="border border-border bg-surface p-4">
        Security
      </div>,
    ],
  },
} satisfies Meta<typeof Bento>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Cells: Story = {
  tags: ['!dev'],
  args: { cells: true },
};
export const Pair: Story = {
  tags: ['!dev'],
  args: {
    children: [
      <div key="Design" className="border border-border bg-surface p-4">
        Design
      </div>,
      <div key="Code" className="border border-border bg-surface p-4">
        Code
      </div>,
    ],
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
export const Wide: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <div className="w-[40rem] max-w-full">
        <Story />
      </div>
    ),
  ],
};
