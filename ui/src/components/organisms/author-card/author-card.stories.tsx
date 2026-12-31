import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/atoms/button';
import { deviceFrame } from '@/foundations/desktop-frame';
import { AuthorCard } from '@/components/organisms/author-card';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/AuthorCard',
  component: AuthorCard,
  tags: ['beta'],
  args: {
    label: 'Written by',
    name: 'Ana Torres',
    headline: 'Backend developer',
    bio: 'She writes about services that stay up.',
  },
  decorators: [deviceFrame('w-full max-w-sm', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof AuthorCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithPage: Story = { tags: ['!dev'], args: { href: '#ana' } };
export const WithProfiles: Story = {
  tags: ['!dev'],
  args: {
    links: [
      { href: 'https://github.com', label: 'GitHub', icon: 'logo-github' },
      { href: 'https://linkedin.com', label: 'LinkedIn', icon: 'logo-linkedin' },
    ],
    linksLabel: 'Ana on the web',
  },
};
export const WithAction: Story = {
  tags: ['!dev'],
  args: {
    action: (
      <Button asChild variant="ghost">
        <a href="#ana">See her articles</a>
      </Button>
    ),
  },
};
export const OnlyName: Story = {
  tags: ['!dev'],
  args: { label: undefined, headline: undefined, bio: undefined },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
