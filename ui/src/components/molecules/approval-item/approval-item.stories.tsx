import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/components/atoms/badge';
import { Byline } from '@/components/molecules/byline';
import { ApprovalItem } from '@/components/molecules/approval-item';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ApprovalItem',
  component: ApprovalItem,
  tags: ['beta'],
  args: {
    title: 'Expense: design license',
    requester: <Byline meta="2 hours ago" name="Ana Torres" />,
    summary: 'Yearly renewal for the design team.',
    pending: true,
    approveLabel: 'Approve',
    rejectLabel: 'Reject',
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ApprovalItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithFacts: Story = {
  tags: ['!dev'],
  args: { meta: 'USD 120, due on May 4' },
};
export const Decided: Story = {
  tags: ['!dev'],
  args: { pending: false, status: <Badge>Approved</Badge> },
};
export const Approving: Story = {
  tags: ['!dev'],
  args: { deciding: 'approve', decidingLabel: 'Sending the decision' },
};
export const Rejecting: Story = {
  tags: ['!dev'],
  args: { deciding: 'reject', decidingLabel: 'Sending the decision' },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['button:last-child'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { title: 'Expense: yearly license of the design tools' },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
