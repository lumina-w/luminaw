import type { Meta, StoryObj } from '@storybook/react-vite';

import { deviceFrame } from '@/foundations/desktop-frame';
import { ProcessSteps } from '@/components/organisms/process-steps';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ProcessSteps',
  component: ProcessSteps,
  tags: ['beta'],
  args: {
    title: 'How we work',
    steps: [
      { id: 'plan', title: 'Plan', duration: 'Week 1', description: 'We agree what goes in.' },
      {
        id: 'build',
        title: 'Build',
        duration: 'Weeks 2 to 5',
        description: 'You see it grow every week.',
      },
      {
        id: 'launch',
        title: 'Launch',
        duration: 'Week 6',
        description: 'We teach the team to use it.',
      },
    ],
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof ProcessSteps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithHeader: Story = {
  tags: ['!dev'],
  args: { eyebrow: 'Method', index: 3, intro: 'Six weeks from the first call.' },
};
export const Short: Story = {
  tags: ['!dev'],
  args: {
    steps: [
      { id: '1', title: 'Write to us' },
      { id: '2', title: 'We talk' },
      { id: '3', title: 'We start' },
    ],
  },
};
export const NoTitle: Story = { tags: ['!dev'], args: { title: undefined } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
