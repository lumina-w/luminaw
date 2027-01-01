import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { ProcessGuide, type ProcessGuideProps } from '@/components/organisms/process-guide';

/** Keeps the steps of the example, as the product would. */
function Example({ steps: initial, onToggle, onStatusChange, ...props }: ProcessGuideProps) {
  const [steps, setSteps] = useState(initial);
  const change = (id: string, next: object) =>
    setSteps((list) => list.map((step) => (step.id === id ? { ...step, ...next } : step)));
  return (
    <ProcessGuide
      {...props}
      steps={steps}
      onToggle={onToggle && ((id, done) => change(id, { done }))}
      onStatusChange={onStatusChange && ((id, status) => change(id, { status }))}
    />
  );
}

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ProcessGuide',
  component: ProcessGuide,
  tags: ['beta'],
  args: {
    title: 'Onboard a client',
    description: 'From the accepted proposal to the first sprint.',
    progressLabel: (done, total) => `${done} of ${total} done`,
    onToggle: () => {},
    steps: [
      { id: '1', name: 'Send the proposal', title: 'Send the proposal', done: true, meta: 'Sales' },
      {
        id: '2',
        name: 'Sign the contract',
        title: 'Sign the contract',
        meta: '1 day',
        content: <Text>Use the contract template and send it by email.</Text>,
      },
      { id: '3', name: 'Create the project', title: 'Create the project' },
    ],
  },
  render: (args) => (
    <div className="w-full max-w-3xl">
      <Example {...args} />
    </div>
  ),
} satisfies Meta<typeof ProcessGuide>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const course = {
  title: 'Module 1: the offer',
  description: 'What the machine sells and to whom.',
  onToggle: undefined,
  onStatusChange: () => {},
  statusLabels: {
    pending: 'Pending',
    in_progress: 'In progress',
    done: 'Done',
    skipped: 'Skipped',
  },
  steps: [
    {
      id: '1',
      name: 'Choose the niche',
      title: 'Choose the niche',
      status: 'done',
      meta: '12 Dec',
      link: { href: '#niche', label: 'Niche research' },
    },
    {
      id: '2',
      name: 'Write the promise',
      title: 'Write the promise',
      status: 'in_progress',
      content: <Text>One sentence: who it is for, what changes and in how long.</Text>,
      actions: (
        <Button size="sm" variant="ghost">
          Add link
        </Button>
      ),
    },
    { id: '3', name: 'Set the price', title: 'Set the price', status: 'pending' },
    { id: '4', name: 'Record a teaser', title: 'Record a teaser', status: 'skipped' },
  ],
} satisfies Partial<ProcessGuideProps>;

export const Statuses: Story = { tags: ['!dev'], args: course };
export const StatusesReadOnly: Story = {
  tags: ['!dev'],
  args: { ...course, onStatusChange: undefined },
};
export const Instructions: Story = {
  tags: ['!dev'],
  args: {
    onToggle: undefined,
    progressLabel: undefined,
    steps: [
      { id: '1', name: 'Write the offer', title: 'Write the offer with the template.' },
      { id: '2', name: 'Send it', title: 'Send it to the client.', meta: 'Needs approval' },
      { id: '3', name: 'File it', title: 'File the answer in the folder of the client.' },
    ],
  },
};
export const ReadOnly: Story = {
  tags: ['!dev'],
  args: { onToggle: undefined, readOnlyReason: 'Only the owner marks the steps' },
};
export const Phone: Story = {
  tags: ['!dev'],
  args: course,
  render: (args) => (
    <div className="w-72">
      <Example {...args} />
    </div>
  ),
};
