import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ReadingProgress } from '@/components/organisms/reading-progress';

// The transform keeps the fixed bar inside the preview.
const page = (Story: () => ReactNode) => (
  <div className="relative w-full border border-border bg-surface p-6 pt-8 [transform:translateZ(0)]">
    <Story />
    <p className="m-0 text-body-sm">
      The first limit is the simplest one: how many calls an address may make in a minute.
    </p>
  </div>
);

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ReadingProgress',
  component: ReadingProgress,
  tags: ['beta'],
  args: { label: 'Reading progress', value: 40 },
  decorators: [page, deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof ReadingProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Start: Story = { tags: ['!dev'], args: { value: 0 } };
export const End: Story = { tags: ['!dev'], args: { value: 100 } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
