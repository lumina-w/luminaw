import type { Meta, StoryObj } from '@storybook/react-vite';
import luminaWIcon from '@/brands/lumina-w/generated/icon-192.png';
import wavivalIcon from '@/brands/wavival/generated/icon-192.png';
import { Logo } from '@/components/molecules/logo';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/Logo',
  component: Logo,
  tags: ['beta'],
  args: { brand: 'lumina-w', src: luminaWIcon },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Wavival: Story = {
  tags: ['!dev'],
  args: { brand: 'wavival', src: wavivalIcon },
};
export const WithProduct: Story = {
  tags: ['!dev'],
  args: { product: 'Docs' },
};
export const Linked: Story = {
  tags: ['!dev'],
  args: { href: '#home' },
};
export const Small: Story = {
  tags: ['!dev'],
  args: { size: 'sm' },
};
export const Focus: Story = {
  tags: ['!dev'],
  args: { href: '#home' },
  parameters: { pseudo: { focusVisible: ['a'] } },
};
