import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Pagination } from '@/components/molecules/pagination';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Pagination',
  component: Pagination,
  tags: ['beta'],
  args: {
    label: 'Pages of clients',
    page: 1,
    pageCount: 5,
    status: '',
    previousLabel: 'Previous page',
    nextLabel: 'Next page',
    firstPageReason: 'This is the first page',
    lastPageReason: 'This is the last page',
    pageLabel: (page) => `Page ${page}`,
    onPageChange: () => undefined,
  },
  render: function Controlled(args) {
    const [page, setPage] = useState(args.page);
    return (
      <Pagination
        {...args}
        onPageChange={setPage}
        page={page}
        status={`Page ${page} of ${args.pageCount}`}
      />
    );
  },
  decorators: [
    (Story) => (
      <div className="w-160 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ManyPages: Story = {
  tags: ['!dev'],
  args: { page: 6, pageCount: 20 },
};
export const LastPage: Story = {
  tags: ['!dev'],
  args: { page: 5 },
};
export const Hover: Story = {
  tags: ['!dev'],
  args: { page: 2 },
  parameters: { pseudo: { hover: ['li:first-child button'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[aria-current]'] } },
};
export const Narrow: Story = {
  tags: ['!dev'],
  args: { page: 2 },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
