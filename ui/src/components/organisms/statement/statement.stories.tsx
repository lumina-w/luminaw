import type { Meta, StoryObj } from '@storybook/react-vite';
import { Byline } from '@/components/molecules/byline';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Statement } from '@/components/organisms/statement';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Statement',
  component: Statement,
  tags: ['beta'],
  args: {
    eyebrow: 'What we believe',
    title: 'Small companies deserve careful software.',
    children: <p>Security goes in on the first day, not after the first incident.</p>,
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Statement>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Inverse: Story = { tags: ['!dev'], args: { tone: 'inverse' } };
export const Centred: Story = { tags: ['!dev'], args: { align: 'center' } };
export const OnlyTitle: Story = {
  tags: ['!dev'],
  args: { eyebrow: undefined, children: undefined },
};
export const WithFooter: Story = {
  tags: ['!dev'],
  args: { footer: <Byline name="Ana Torres" meta="Founder" /> },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { align: 'center', tone: 'inverse' },
};
