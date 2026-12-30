import type { Meta, StoryObj } from '@storybook/react-vite';
import wavivalLogo from '@/brands/wavival/generated/logo-256.webp';
import { Text } from '@/components/atoms/text/text';
import { Link } from '@/components/atoms/link';
import { SocialLinks } from '@/components/molecules/social-links/social-links';
import { Footer, type FooterProps } from '@/components/organisms/footer/footer';
import { Newsletter } from '@/components/organisms/newsletter/newsletter';

const meta = {
  title: 'Organisms/Footer',
  tags: ['experimental'],
  component: Footer,
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof Footer>;

const example: FooterProps = {
  variant: 'wavival',
  brand: (
    <a href="/" aria-label="Home">
      <img src={wavivalLogo} alt="" width="64" height="48" style={{ objectFit: 'contain' }} />
    </a>
  ),
  description: 'Acme builds example products. This is placeholder copy for the footer description.',
  social: (
    <SocialLinks
      label="Social profiles"
      links={[
        {
          href: 'https://example.com/instagram',
          label: 'Acme on Instagram',
          icon: 'logo-instagram',
        },
        { href: 'https://example.com/tiktok', label: 'Acme on TikTok', icon: 'logo-tiktok' },
        { href: 'https://example.com/linkedin', label: 'Acme on LinkedIn', icon: 'logo-linkedin' },
        { href: 'https://example.com/github', label: 'Acme on GitHub', icon: 'logo-github' },
      ]}
    />
  ),
  groups: [
    {
      title: 'Navigation',
      links: [
        { href: '/projects', label: 'Projects' },
        { href: '/services', label: 'Services' },
        { href: '/stack', label: 'Stack' },
        { href: '/about', label: 'About' },
        { href: '/contact', label: 'Contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        {
          href: 'https://example.com/repositories',
          label: 'Repositories',
          externalLabel: '(opens in a new tab)',
        },
        { href: '/uses', label: 'Tools' },
        { href: 'https://example.com/blog', label: 'Blog', externalLabel: '(opens in a new tab)' },
        { href: '/privacy', label: 'Privacy' },
      ],
    },
  ],
  feature: (
    <>
      <Text variant="body-sm">A short feature blurb with a link to a related example site.</Text>
      <Link href="https://example.com" externalLabel="(opens in a new tab)">
        Visit example.com
      </Link>
    </>
  ),
  newsletter: (
    <Newsletter
      labels={{
        title: 'Get updates by email',
        email: 'Email',
        placeholder: 'you@example.com',
        submit: 'Subscribe',
        pending: 'Subscribing',
        success: 'Check your inbox to confirm.',
        invalidEmail: 'Enter a valid email.',
      }}
      onSubmit={() => undefined}
    />
  ),
  wordmark: 'acme',
  bottom: (
    <>
      <Text asChild variant="caption-sm" tone="secondary">
        <span>© {new Date().getFullYear()} Acme</span>
      </Text>
      <Text asChild variant="caption-sm" tone="secondary">
        <span>Made with care</span>
      </Text>
    </>
  ),
};

export const Default: Story = {
  render: () => (
    <div className="grid gap-4">
      {(['light', 'dark'] as const).map((surface) => (
        <section key={surface} aria-label={`Footer ${surface}`} data-surface={surface}>
          <Footer {...example} />
        </section>
      ))}
    </div>
  ),
};
