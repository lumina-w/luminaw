import type { Meta, StoryObj } from '@storybook/react-vite';
import photo from '@/brands/wavival/generated/icon-192.png';
import { Avatar } from '@/components/atoms/avatar';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Avatar',
  component: Avatar,
  tags: ['beta'],
  args: { name: 'Ana Torres' },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Photo: Story = {
  tags: ['!dev'],
  args: { src: photo },
};
export const Small: Story = {
  tags: ['!dev'],
  args: { size: 'sm' },
};
export const Large: Story = {
  tags: ['!dev'],
  args: { size: 'lg' },
};
export const ExtraLarge: Story = {
  tags: ['!dev'],
  args: { size: 'xl' },
};
export const PhotoFailed: Story = {
  tags: ['!dev'],
  args: { src: '/missing-photo.png' },
};
