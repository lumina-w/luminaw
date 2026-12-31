import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { ProjectCard } from '@/components/molecules/project-card';
import { deviceFrame } from '@/foundations/desktop-frame';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ProjectCard',
  component: ProjectCard,
  tags: ['beta'],
  args: {
    index: 1,
    status: 'Live',
    title: 'Agenda',
    href: '#agenda',
    linkLabel: 'See the Agenda case',
    brief: [
      { id: 'problem', label: 'Problem', content: 'Bookings by phone.' },
      { id: 'solution', label: 'Solution', content: 'A page that takes them.' },
    ],
    stack: 'React and TypeScript',
  },
  decorators: [deviceFrame('w-96 max-w-full', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithImage: Story = {
  tags: ['!dev'],
  args: { image: { src: cover, alt: 'Lúmina W' } },
};
export const Featured: Story = {
  tags: ['!dev'],
  args: { featured: true, featuredLabel: 'Featured', image: { src: cover, alt: 'Lúmina W' } },
};
export const Wide: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { wide: true, image: { src: cover, alt: 'Lúmina W' } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'Agenda for clinics and studios',
    stack: 'React, TypeScript, Django, PostgreSQL and a small worker for the reminders',
  },
};
