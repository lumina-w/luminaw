import type { Meta, StoryObj } from '@storybook/react-vite';
import luminaWIcon from '@/brands/lumina-w/generated/icon-192.png';
import { Link } from '@/components/atoms/link';
import { Text } from '@/components/atoms/text';
import { Logo } from '@/components/molecules/logo';
import { SocialLinks } from '@/components/molecules/social-links';
import { Newsletter } from '@/components/organisms/newsletter';
import { brandIcons } from '@/icons/brand-icons';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Footer } from '@/components/organisms/footer';

const social = (
  <SocialLinks
    label="Networks"
    links={[
      { href: '#github', label: 'GitHub', icon: brandIcons.github },
      { href: '#linkedin', label: 'LinkedIn', icon: brandIcons.linkedin },
    ]}
  />
);

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Footer',
  component: Footer,
  tags: ['beta'],
  args: {
    brand: <Logo brand="lumina-w" src={luminaWIcon} href="#home" />,
    description: 'Software for small companies.',
    groups: [
      {
        title: 'Company',
        links: [
          { href: '#about', label: 'About', current: true },
          { href: '#services', label: 'Services' },
          { href: '#contact', label: 'Contact' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { href: '#blog', label: 'Blog', externalLabel: '(opens in a new tab)' },
          { href: '#help', label: 'Help' },
        ],
      },
    ],
    bottom: (
      <>
        <span>© 2026 Lúmina W</span>
        <Link href="#privacy" tone="muted">
          Privacy
        </Link>
      </>
    ),
  },
  decorators: [deviceFrame('w-full', { height: 'auto' })],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Short: Story = { tags: ['!dev'], args: { groups: undefined, description: undefined } };
export const WithSocial: Story = { tags: ['!dev'], args: { social } };
export const WithFeature: Story = {
  tags: ['!dev'],
  args: {
    feature: (
      <>
        <Text variant="body-sm">We share what we learn while we build.</Text>
        <Link href="#blog">Read the blog</Link>
      </>
    ),
  },
};
export const WithNewsletter: Story = {
  tags: ['!dev'],
  args: {
    newsletter: (
      <Newsletter
        labels={{
          title: 'News by email',
          email: 'Email',
          placeholder: 'name@example.com',
          submit: 'Subscribe',
          pending: 'Subscribing',
          success: 'Check your inbox.',
          invalidEmail: 'Write a valid email.',
        }}
        onSubmit={() => undefined}
      />
    ),
  },
};
export const Wavival: Story = {
  tags: ['!dev'],
  args: { variant: 'wavival', social, wordmark: 'wavival' },
};
export const Hover: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { hover: ['nav:first-of-type li:last-child a'] } },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['nav:first-of-type li:last-child a'] } },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true }, args: { social } };
export const DesktopWavival: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { variant: 'wavival', social, wordmark: 'wavival' },
};
