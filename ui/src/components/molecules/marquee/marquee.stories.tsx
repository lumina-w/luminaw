import type { Meta, StoryObj } from '@storybook/react-vite';
import { Marquee } from '@/components/molecules/marquee';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Marquee',
  component: Marquee,
  tags: ['beta'],
  args: { label: 'What we do', items: ['Design', 'Code', 'Security', 'Support'] },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Marquee>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Few: Story = {
  tags: ['!dev'],
  args: { items: ['Design', 'Code'] },
};
export const Paused: Story = {
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Pause the moving text' }));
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
