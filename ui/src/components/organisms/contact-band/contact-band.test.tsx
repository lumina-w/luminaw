import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContactBand } from '@/components/organisms/contact-band';

const actions = <a href="#call">Book a call</a>;

describe('ContactBand', () => {
  it('has its title as a heading (WCAG 1.3.1)', () => {
    render(<ContactBand title="Talk" actions={actions} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Talk' })).toBeInTheDocument();
  });

  it('keeps the text of its links (WCAG 2.4.4)', () => {
    render(<ContactBand title="Talk" actions={actions} />);
    expect(screen.getByRole('link', { name: 'Book a call' })).toHaveAttribute('href', '#call');
  });

  it('shows the optional parts and the dark surface', () => {
    const { container } = render(
      <ContactBand
        actions={actions}
        description="Soon"
        details="mail"
        eyebrow="Contact"
        title="Talk"
        tone="inverse"
      />,
    );
    for (const text of ['Soon', 'mail', 'Contact']) expect(screen.getByText(text)).toBeVisible();
    expect(container.querySelector('[data-surface="dark"]')).not.toBeNull();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ContactBand title="Talk" actions={actions} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
