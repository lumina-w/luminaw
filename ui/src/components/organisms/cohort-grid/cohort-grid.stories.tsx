import type { Meta, StoryObj } from '@storybook/react-vite';

import { deviceFrame } from '@/foundations/desktop-frame';
import { CohortGrid } from '@/components/organisms/cohort-grid';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/CohortGrid',
  component: CohortGrid,
  tags: ['beta'],
  args: {
    label: 'Retention by cohort',
    cohortLabel: 'Cohort',
    periods: ['Month 0', 'Month 1', 'Month 2', 'Month 3'],
    rows: [
      { label: 'Sep', size: 24, values: [1, 0.8, 0.7, 0.62] },
      { label: 'Oct', size: 31, values: [1, 0.74, 0.66, null] },
      { label: 'Nov', size: 18, values: [1, 0.83, null, null] },
    ],
  },
  decorators: [deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof CohortGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithSize: Story = { tags: ['!dev'], args: { sizeLabel: 'Accounts' } };
export const Decimals: Story = {
  tags: ['!dev'],
  args: { formatValue: (value) => value.toFixed(2) },
};
export const Focus: Story = {
  tags: ['!dev'],
  args: { sizeLabel: 'Accounts' },
  parameters: { pseudo: { focusVisible: ['[role="region"]'] } },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { sizeLabel: 'Accounts' },
};
