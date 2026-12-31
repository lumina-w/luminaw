import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { SectionHeader } from '@/components/molecules/section-header';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/SectionHeader',
  component: SectionHeader,
  tags: ['beta'],
  args: {
    index: 1,
    label: 'Services',
    title: 'What we build',
    intro: 'Products for teams that sell and support software.',
  },
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithoutIndex: Story = {
  tags: ['!dev'],
  args: { index: undefined },
};
export const TitleOnly: Story = {
  tags: ['!dev'],
  args: { index: undefined, label: undefined, intro: undefined },
};
export const WithAction: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <div>
        <Button icon={ArrowRight} variant="secondary">
          See the services
        </Button>
      </div>
    ),
  },
};
export const Small: Story = {
  tags: ['!dev'],
  args: { level: 3, title: 'Security reviews' },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { title: 'Products for teams that sell and support software' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
