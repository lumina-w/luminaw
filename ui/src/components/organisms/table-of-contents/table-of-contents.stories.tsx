import type { Meta, StoryObj } from '@storybook/react-vite';

import { TableOfContents } from '@/components/organisms/table-of-contents';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/TableOfContents',
  component: TableOfContents,
  tags: ['beta'],
  args: {
    label: 'In this article',
    activeId: 'limits',
    items: [
      { id: 'problem', label: 'The problem' },
      { id: 'limits', label: 'Three limits' },
      { id: 'address', label: 'By address', level: 3 },
      { id: 'person', label: 'By person', level: 3 },
      { id: 'next', label: 'What to do next' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TableOfContents>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sections: Story = {
  tags: ['!dev'],
  args: {
    activeId: 'a',
    items: [
      { id: 'a', label: 'The problem' },
      { id: 'b', label: 'Three limits' },
      { id: 'c', label: 'What to do next' },
    ],
  },
};
export const InnerCurrent: Story = { tags: ['!dev'], args: { activeId: 'person' } };
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['li:last-child a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['li:last-child a'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { id: 'limits', label: 'Why a service that answers everyone stops answering anyone' },
      { id: 'next', label: 'What to do next' },
    ],
  },
};
