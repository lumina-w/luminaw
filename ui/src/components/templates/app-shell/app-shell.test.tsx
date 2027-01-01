import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppShell } from '@/components/templates/app-shell';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('AppShell', () => {
  it('puts the page in the main part, which a link can go to (WCAG 1.3.1, 2.4.1)', () => {
    const { rerender } = render(<AppShell>body</AppShell>);
    expect(screen.getByRole('main')).toHaveTextContent('body');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1');
    rerender(<AppShell mainId="content">body</AppShell>);
    expect(screen.getByRole('main')).toHaveAttribute('id', 'content');
  });

  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <AppShell breadcrumbs="path " footer=" end" header="bar " notices="message " sidebar="menu ">
        body
      </AppShell>,
    );
    expect(container).toHaveTextContent('menu bar message path body end');
  });

  it('leaves no space for a part that is not given', () => {
    const { rerender } = render(<AppShell>body</AppShell>);
    for (const name of ['sidebar', 'header', 'notices', 'breadcrumbs', 'footer'])
      expect(part(name)).toBeNull();
    rerender(
      <AppShell breadcrumbs="p" footer="e" header="b" notices="m" sidebar="s">
        body
      </AppShell>,
    );
    for (const name of ['sidebar', 'header', 'notices', 'breadcrumbs', 'footer'])
      expect(part(name)).toBeInTheDocument();
  });

  it('shows the side menu by the width, or as the layout says', () => {
    const { rerender } = render(<AppShell sidebar="menu">body</AppShell>);
    expect(part('sidebar')).toHaveClass('hidden', 'lg:block');
    rerender(
      <AppShell sidebar="menu" layout="desktop">
        body
      </AppShell>,
    );
    expect(part('sidebar')).not.toHaveClass('hidden');
    rerender(
      <AppShell sidebar="menu" layout="mobile">
        body
      </AppShell>,
    );
    expect(part('sidebar')).toHaveClass('hidden');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <AppShell children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
