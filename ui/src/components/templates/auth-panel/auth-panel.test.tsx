import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AuthPanel } from '@/components/templates/auth-panel';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('AuthPanel', () => {
  it('has the level 1 heading of the page (WCAG 1.3.1)', () => {
    render(<AuthPanel title="Sign in">body</AuthPanel>);
    expect(screen.getByRole('heading', { level: 1, name: 'Sign in' })).toBeInTheDocument();
  });

  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <AuthPanel description="sentence " footer=" help" header="logo " title="Sign in ">
        body
      </AuthPanel>,
    );
    expect(container).toHaveTextContent('logo Sign in sentence body help');
  });

  it('leaves no space for a part that is not given', () => {
    const { rerender } = render(<AuthPanel title="Sign in">body</AuthPanel>);
    for (const name of ['header', 'footer']) expect(part(name)).toBeNull();
    rerender(
      <AuthPanel footer="f" header="h" title="Sign in">
        body
      </AuthPanel>,
    );
    for (const name of ['header', 'footer']) expect(part(name)).toBeInTheDocument();
  });

  it('is wider for a code or two columns', () => {
    const { container } = render(
      <AuthPanel title="Sign in" width="compact">
        body
      </AuthPanel>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-width', 'compact');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <AuthPanel title="Sign in" children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });

  it('leaves the heading to a form that brings its own (WCAG 1.3.1)', () => {
    render(
      <AuthPanel>
        <h1>You are invited</h1>
      </AuthPanel>,
    );
    expect(screen.getAllByRole('heading')).toHaveLength(1);
  });
});
