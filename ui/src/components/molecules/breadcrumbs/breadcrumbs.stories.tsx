import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from '@/components/molecules/breadcrumbs';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['beta'],
  args: {
    items: [
      { label: 'Home', href: '#home' },
      { label: 'Blog', href: '#blog' },
      { label: 'Secure an API' },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const TwoSteps: Story = {
  tags: ['!dev'],
  args: { items: [{ label: 'Home', href: '#home' }, { label: 'Blog' }] },
};
export const NoLink: Story = {
  tags: ['!dev'],
  args: { items: [{ label: 'Home', href: '#home' }, { label: 'Settings' }, { label: 'Team' }] },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['li:first-child a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['li:first-child a'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { label: 'Home', href: '#home' },
      { label: 'Application security', href: '#security' },
      { label: 'How to review the permissions of an API' },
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
