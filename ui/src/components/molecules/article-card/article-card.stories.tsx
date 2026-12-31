import type { Meta, StoryObj } from '@storybook/react-vite';
import { Clock } from 'lucide-react';
import { useState } from 'react';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { ArticleCard } from '@/components/molecules/article-card';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/ArticleCard',
  component: ArticleCard,
  tags: ['beta'],
  args: {
    image: { src: cover, alt: 'Lúmina W' },
    category: { label: 'Technology', href: '#technology' },
    title: 'How to choose a colour',
    href: '#article',
    description: 'Three questions before you open the colour picker.',
    author: { name: 'Ana Torres', meta: 'Designer' },
    meta: [
      { id: 'date', children: '3 December 2026' },
      { id: 'time', children: '6 min', icon: Clock },
    ],
    saved: false,
    saveLabel: 'Save the article',
    onSave: () => undefined,
  },
  render: function Controlled(args) {
    const [saved, setSaved] = useState(args.saved);
    return (
      <ArticleCard
        {...args}
        onSave={() => setSaved(!saved)}
        saveLabel={saved ? 'Remove from saved' : 'Save the article'}
        saved={saved}
      />
    );
  },
  // A card in a grid is narrow; the wide layouts set their own width.
  decorators: [
    (Story, { parameters }) => (
      <div className={String(parameters['width'] ?? 'w-80 max-w-full')}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Horizontal: Story = {
  tags: ['!dev'],
  args: { layout: 'horizontal' },
  parameters: { width: 'w-160 max-w-full' },
};
export const Featured: Story = {
  tags: ['!dev'],
  args: { featured: true, featuredLabel: 'Featured', readLabel: 'Read the article' },
  parameters: { width: 'w-full' },
};
export const Tall: Story = {
  tags: ['!dev'],
  args: { tall: true },
};
export const Saved: Story = {
  tags: ['!dev'],
  args: { saved: true, saveLabel: 'Remove from saved' },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['h3 a'] } },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    title: 'How to choose a colour that works in light, in dark and on paper',
    description:
      'Three questions before you open the colour picker, with examples of a brand that had to change its blue twice in one year.',
  },
};
