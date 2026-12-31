import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ProjectGrid } from '@/components/organisms/project-grid';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ProjectGrid',
  component: ProjectGrid,
  tags: ['beta'],
  args: {
    items: [
      {
        id: 'agenda',
        title: 'Agenda',
        href: '#agenda',
        image: { src: cover, alt: 'The booking page' },
        meta: '2026',
        description: 'A page that takes the bookings of a clinic.',
        tags: ['React', 'Django'],
      },
      {
        id: 'store',
        title: 'Store',
        href: '#store',
        image: { src: cover, alt: 'The home of the store' },
        meta: '2025',
        description: 'A shop for a coffee farm.',
        tags: ['Astro'],
      },
    ],
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof ProjectGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoImages: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { id: 'agenda', title: 'Agenda', href: '#agenda', description: 'Bookings of a clinic.' },
      { id: 'store', title: 'Store', href: '#store', meta: '2025' },
    ],
  },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['li:first-child'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['li:first-child a'] } },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const Featured: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { featuredFirst: true },
};
