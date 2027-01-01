import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ListingPage } from '@/components/templates/listing-page';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('ListingPage', () => {
  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <ListingPage
        after=" more"
        featured="highlight "
        header="title "
        pagination=" pages"
        toolbar="filters "
      >
        body
      </ListingPage>,
    );
    expect(container).toHaveTextContent('title highlight filters body pages more');
  });

  it('leaves no space for a part that is not given', () => {
    const { rerender } = render(<ListingPage>body</ListingPage>);
    for (const name of ['featured', 'toolbar', 'pagination', 'after'])
      expect(part(name)).toBeNull();
    rerender(
      <ListingPage after="a" featured="f" pagination="p" toolbar="t">
        body
      </ListingPage>,
    );
    for (const name of ['featured', 'toolbar', 'pagination', 'after'])
      expect(part(name)).toBeInTheDocument();
  });

  it('keeps the filters in view only when asked', () => {
    const { rerender } = render(<ListingPage toolbar="filters">body</ListingPage>);
    expect(part('toolbar')).not.toHaveClass('sticky');
    rerender(
      <ListingPage toolbar="filters" stickyToolbar>
        body
      </ListingPage>,
    );
    expect(part('toolbar')).toHaveClass('sticky');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ListingPage children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
