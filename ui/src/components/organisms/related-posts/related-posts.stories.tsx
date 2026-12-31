import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { deviceFrame } from '@/foundations/desktop-frame';
import { RelatedPosts } from '@/components/organisms/related-posts';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/RelatedPosts',
  component: RelatedPosts,
  tags: ['beta'],
  args: {
    title: 'Keep reading',
    items: [
      {
        id: '1',
        title: 'What a limit is',
        href: '#1',
        image: { src: cover, alt: 'A gate' },
        meta: [{ id: 't', children: '4 min' }],
      },
      {
        id: '2',
        title: 'How to read a log',
        href: '#2',
        image: { src: cover, alt: 'A page of a log' },
        meta: [{ id: 't', children: '5 min' }],
      },
    ],
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof RelatedPosts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const TextOnly: Story = {
  tags: ['!dev'],
  args: {
    items: [
      { id: '1', title: 'What a limit is', href: '#1', description: 'The idea in five minutes.' },
      { id: '2', title: 'How to read a log', href: '#2', description: 'Where to look first.' },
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
