import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus, RefreshCw } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Skeleton } from '@/components/atoms/skeleton';
import { DataState } from '@/components/molecules/data-state';
import { Row } from '@/components/molecules/row';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/DataState',
  component: DataState,
  tags: ['beta'],
  args: {
    status: 'loading',
    loadingLabel: 'Loading the clients',
    error: {
      title: 'The clients did not load',
      description: 'Check the connection.',
      action: (
        <Button icon={RefreshCw} size="sm" variant="secondary">
          Try again
        </Button>
      ),
    },
    empty: {
      title: 'No clients yet',
      description: 'Create the first one.',
      action: <Button icon={Plus}>Create a client</Button>,
    },
    children: <Row label="Ana Torres">Active</Row>,
  },
  argTypes: {
    children: { control: false },
    empty: { control: false },
    error: { control: false },
    loading: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DataState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithSkeleton: Story = {
  tags: ['!dev'],
  args: { loading: <Skeleton lines={3} /> },
};
export const Failed: Story = {
  tags: ['!dev'],
  args: { status: 'error' },
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { status: 'empty' },
};
export const Ready: Story = {
  tags: ['!dev'],
  args: { status: 'ready' },
};
