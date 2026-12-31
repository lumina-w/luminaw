import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { deviceFrame } from '@/foundations/desktop-frame';
import { FeaturedPost } from '@/components/organisms/featured-post';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/FeaturedPost',
  component: FeaturedPost,
  tags: ['beta'],
  args: {
    eyebrow: 'Featured',
    title: 'How to protect an API',
    href: '#article',
    description: 'Three limits that keep a service up on a bad day.',
    image: { src: cover, alt: 'A gate that opens for one person' },
    author: { name: 'Ana Torres' },
    meta: [{ id: 'time', children: '6 min' }],
    readLabel: 'Read the article',
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof FeaturedPost>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithArt: Story = {
  tags: ['!dev'],
  args: { image: undefined, art: <div className="aspect-video bg-accent-subtle" /> },
};
export const NoPicture: Story = { tags: ['!dev'], args: { image: undefined } };
export const Hover: Story = { tags: ['!dev'], parameters: { pseudo: { hover: ['article'] } } };
export const Focus: Story = { tags: ['!dev'], parameters: { pseudo: { focusVisible: ['h2 a'] } } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
