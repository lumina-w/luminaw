import type { Meta, StoryObj } from '@storybook/react-vite';
import { Briefcase, Calendar } from 'lucide-react';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { Button } from '@/components/atoms/button';
import { Figure } from '@/components/molecules/figure';
import { Stat } from '@/components/molecules/stat';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Hero } from '@/components/organisms/hero';

const picture = <Figure src={cover} alt="The product on a screen" ratio="16/9" />;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Hero',
  component: Hero,
  tags: ['beta'],
  args: {
    eyebrow: 'Web development',
    title: 'Software your team will use',
    description: 'We build the tool, teach it and stay close.',
    actions: (
      <>
        <Button asChild variant="secondary" icon={Briefcase}>
          <a href="#work">See the work</a>
        </Button>
        <Button asChild icon={Calendar}>
          <a href="#call">Book a call</a>
        </Button>
      </>
    ),
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithMedia: Story = { tags: ['!dev'], args: { media: picture } };
export const Centred: Story = { tags: ['!dev'], args: { align: 'center' } };
export const WithProof: Story = {
  tags: ['!dev'],
  args: { proof: <Stat value="12" label="Projects delivered" /> },
};
export const OnlyTitle: Story = {
  tags: ['!dev'],
  args: { eyebrow: undefined, description: undefined, actions: undefined },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { media: picture },
};
export const DesktopCentred: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { align: 'center' },
};
