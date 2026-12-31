import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { SocialLinks } from '@/components/molecules/social-links';

const links = [{ href: 'https://github.com', icon: 'logo-github', label: 'GitHub' }] as const;

describe('SocialLinks', () => {
  it('is a named landmark with a list of links (WCAG 1.3.1)', () => {
    render(<SocialLinks className="mt-2" label="Our profiles" links={links} />);
    expect(screen.getByRole('navigation', { name: 'Our profiles' })).toHaveClass('mt-2');
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('names each link by its network (WCAG 2.4.4)', () => {
    render(<SocialLinks label="Our profiles" links={links} />);
    const link = screen.getByRole('link', { name: 'GitHub' });
    expect(link).toHaveAttribute('href', 'https://github.com');
    expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows the name of the network on focus (WCAG 1.4.13)', async () => {
    render(<SocialLinks label="Our profiles" links={links} />);
    await userEvent.tab();
    expect(await screen.findByRole('tooltip', { hidden: true })).toHaveTextContent('GitHub');
  });
});
