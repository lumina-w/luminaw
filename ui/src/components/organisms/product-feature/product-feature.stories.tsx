import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar } from 'lucide-react';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { Button } from '@/components/atoms/button';
import { Figure } from '@/components/molecules/figure';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ProductFeature } from '@/components/organisms/product-feature';

const picture = <Figure src={cover} alt="The list of today" ratio="16/9" />;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ProductFeature',
  component: ProductFeature,
  tags: ['beta'],
  args: {
    eyebrow: 'Reminders',
    title: 'Nobody forgets a follow-up',
    description: 'The product tells each person what is due today.',
    points: ['One list for the whole team', 'A notice before each date', 'Works on the phone'],
    media: picture,
  },
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof ProductFeature>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithActions: Story = {
  tags: ['!dev'],
  args: {
    actions: (
      <Button asChild icon={Calendar}>
        <a href="#call">Book a call</a>
      </Button>
    ),
  },
};
export const TextOnly: Story = { tags: ['!dev'], args: { media: undefined } };
export const Numbered: Story = { tags: ['!dev'], args: { index: 2, points: undefined } };
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const Reversed: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { reverse: true },
};
