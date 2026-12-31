import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import tile from '@/brands/wavival/generated/apple-touch-icon.png';
import { Figure } from '@/components/molecules/figure';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Figure',
  component: Figure,
  tags: ['beta'],
  args: {
    src: cover,
    alt: 'Lúmina W on a dark background',
    caption: 'The social card of the site',
  },
  decorators: [
    (Story) => (
      <div className="w-60 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Figure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoCaption: Story = {
  tags: ['!dev'],
  args: { caption: undefined },
};
export const Portrait: Story = {
  tags: ['!dev'],
  args: {
    src: tile,
    alt: 'Brand mark',
    caption: 'Ana Torres, founder',
    ratio: '4/5',
    accentBar: true,
  },
};
export const Square: Story = {
  tags: ['!dev'],
  args: { ratio: '1/1' },
};
export const Landscape: Story = {
  tags: ['!dev'],
  args: { ratio: '4/3' },
};
export const Wide: Story = {
  tags: ['!dev'],
  args: { ratio: '16/9' },
};
export const Social: Story = {
  tags: ['!dev'],
  args: { ratio: 'og' },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    caption:
      'The social card of the site, drawn on the brand background and shown when a page is shared',
  },
};
