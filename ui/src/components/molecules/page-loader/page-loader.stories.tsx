import type { Meta, StoryObj } from '@storybook/react-vite';
import mark from '@/brands/lumina-w/generated/icon-192.png';
import { PageLoader } from '@/components/molecules/page-loader';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/PageLoader',
  component: PageLoader,
  tags: ['beta'],
  args: { active: true, className: 'absolute', label: 'Loading the page', mark },
  decorators: [
    (Story) => (
      <div className="relative h-60 w-full overflow-hidden">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PageLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoBar: Story = {
  tags: ['!dev'],
  args: { progress: false },
};
export const Done: Story = {
  tags: ['!dev'],
  args: { active: false },
};
