import type { Meta, StoryObj } from '@storybook/react-vite';
import { Briefcase, Calendar } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Link } from '@/components/atoms/link';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ContactBand } from '@/components/organisms/contact-band';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/ContactBand',
  component: ContactBand,
  tags: ['beta'],
  args: {
    eyebrow: 'Talk to us',
    title: 'Do you have a project in mind?',
    description: 'We answer in one working day.',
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
  decorators: [deviceFrame('w-full max-w-md', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof ContactBand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Inverse: Story = { tags: ['!dev'], args: { tone: 'inverse' } };
export const OneAction: Story = {
  tags: ['!dev'],
  args: {
    eyebrow: undefined,
    description: undefined,
    title: 'Start today',
    actions: (
      <Button asChild icon={Calendar}>
        <a href="#call">Book a call</a>
      </Button>
    ),
  },
};
export const WithDetails: Story = {
  tags: ['!dev'],
  args: { details: <Link href="mailto:hello@example.com">hello@example.com</Link> },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
