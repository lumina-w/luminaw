import type { Meta, StoryObj } from '@storybook/react-vite';
import luminaWIcon from '@/brands/lumina-w/generated/icon-192.png';
import { Logo } from '@/components/molecules/logo';
import { deviceFrame } from '@/foundations/desktop-frame';
import { NotFound } from '@/components/organisms/not-found';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/NotFound',
  component: NotFound,
  tags: ['beta'],
  args: {
    brand: <Logo brand="lumina-w" src={luminaWIcon} />,
    title: 'We could not find this page',
    description: 'Check the address or go back to the start.',
    homeLabel: 'Go to the start',
    homeHref: '#home',
  },
  decorators: [deviceFrame('w-full', { height: 'auto' })],
} satisfies Meta<typeof NotFound>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Hover: Story = { tags: ['!dev'], parameters: { pseudo: { hover: ['a'] } } };
export const Focus: Story = { tags: ['!dev'], parameters: { pseudo: { focusVisible: ['a'] } } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
