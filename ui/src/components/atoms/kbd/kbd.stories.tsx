import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kbd } from '@/components/atoms/kbd';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Kbd',
  component: Kbd,
  tags: ['beta'],
  args: { children: 'Ctrl' },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Combination: Story = {
  tags: ['!dev'],
  render: () => (
    <p className="m-0 font-body text-body-md text-fg">
      Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> to search.
    </p>
  ),
};
