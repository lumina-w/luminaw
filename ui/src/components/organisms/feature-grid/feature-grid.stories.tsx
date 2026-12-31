import type { Meta, StoryObj } from '@storybook/react-vite';
import { Clock, Code, LifeBuoy, ShieldCheck, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { deviceFrame } from '@/foundations/desktop-frame';
import { FeatureGrid } from '@/components/organisms/feature-grid';

const four = ['Plan', 'Design', 'Build', 'Care'].map((title) => ({
  id: title,
  icon: Code,
  title,
  description: 'One line that explains it.',
}));

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/FeatureGrid',
  component: FeatureGrid,
  tags: ['beta'],
  args: {
    title: 'What we do',
    intro: 'Three services, one team.',
    items: [
      {
        id: 'web',
        icon: Code,
        title: 'Web development',
        description: 'Sites and tools made to last.',
      },
      {
        id: 'security',
        icon: ShieldCheck,
        title: 'Security',
        description: 'A review before each launch.',
      },
      { id: 'care', icon: LifeBuoy, title: 'Support', description: 'A person who answers.' },
    ],
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof FeatureGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Cards: Story = { tags: ['!dev'], args: { variant: 'cards' } };
export const Problems: Story = {
  tags: ['!dev'],
  args: {
    title: 'What goes wrong',
    intro: undefined,
    tone: 'danger',
    items: [
      {
        id: '1',
        icon: Clock,
        title: 'Hours lost',
        description: 'The same data typed three times.',
      },
      {
        id: '2',
        icon: TriangleAlert,
        title: 'Errors in orders',
        description: 'Nobody knows which list is the good one.',
      },
    ],
  },
};
export const Gains: Story = {
  tags: ['!dev'],
  args: {
    title: 'What changes',
    intro: undefined,
    tone: 'success',
    items: [
      { id: '1', icon: Clock, title: 'Time back', description: 'Each fact is written once.' },
      {
        id: '2',
        icon: ShieldCheck,
        title: 'Orders that match',
        description: 'One list for everyone.',
      },
    ],
  },
};
export const Complete: Story = {
  tags: ['!dev'],
  args: {
    variant: 'cards',
    index: 2,
    eyebrow: 'Services',
    items: [
      {
        id: 'web',
        icon: Code,
        title: 'Web development',
        href: '#web',
        description: 'Sites and tools made to last.',
        points: ['Design and code', 'Tests in every change', 'Training for the team'],
        meta: 'From 4 weeks',
        action: (
          <Button asChild variant="ghost">
            <a href="#web">See web development</a>
          </Button>
        ),
      },
    ],
  },
};
export const NoTitle: Story = { tags: ['!dev'], args: { title: undefined, intro: undefined } };
export const TwoColumns: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { columns: 2, variant: 'cards' },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const FourColumns: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { columns: 4, items: four },
};
