import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProjectBrief } from '@/components/molecules/project-brief';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ProjectBrief',
  component: ProjectBrief,
  tags: ['beta'],
  args: {
    items: [
      { id: 'problem', label: 'Problem', content: 'A scattered workflow.' },
      { id: 'solution', label: 'Solution', content: 'One shared workspace.' },
    ],
  },
} satisfies Meta<typeof ProjectBrief>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Compact: Story = {
  tags: ['!dev'],
  args: { compact: true },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    items: [
      {
        id: 'problem',
        label: 'Problem',
        content: 'The team kept its tasks in five tools and lost the thread every week.',
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
