import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { Bookmark } from 'lucide-react';
import { IconButton } from '@/components/atoms/icon-button';
import { Figure } from '@/components/molecules/figure';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ArticleHeader } from '@/components/organisms/article-header';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ArticleHeader',
  component: ArticleHeader,
  tags: ['beta'],
  args: {
    title: 'How to protect an API from too many calls',
    category: { label: 'Security', href: '#security' },
    description: 'Three limits that keep a service up on a bad day.',
    author: { name: 'Ana Torres' },
    meta: [
      { id: 'date', children: 'December 9, 2026' },
      { id: 'time', children: '6 min' },
    ],
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof ArticleHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithActions: Story = {
  tags: ['!dev'],
  args: {
    actions: <IconButton aria-label="Save the article" icon={Bookmark} variant="secondary" />,
  },
};
export const WithCover: Story = {
  tags: ['!dev'],
  args: {
    cover: <Figure src={cover} alt="A gate that opens for one person at a time" ratio="16/9" />,
  },
};
export const PlainCategory: Story = { tags: ['!dev'], args: { category: { label: 'News' } } };
export const OnlyTitle: Story = {
  tags: ['!dev'],
  args: { category: undefined, description: undefined, author: undefined, meta: undefined },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    actions: <IconButton aria-label="Save the article" icon={Bookmark} variant="secondary" />,
  },
};
