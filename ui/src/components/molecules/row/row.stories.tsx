import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/atoms/button';
import { Row } from '@/components/molecules/row';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Row',
  component: Row,
  tags: ['beta'],
  args: { label: 'Status', children: 'Published' },
} satisfies Meta<typeof Row>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithActions: Story = {
  tags: ['!dev'],
  args: {
    actions: (
      <Button size="sm" variant="ghost">
        Edit
      </Button>
    ),
  },
};
export const Stacked: Story = {
  tags: ['!dev'],
  render: () => (
    <div>
      <Row label="Status">Published</Row>
      <Row label="Owner">Ana Torres</Row>
    </div>
  ),
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    label: 'Description',
    children: 'A service that reviews the permissions of an API before each release.',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
