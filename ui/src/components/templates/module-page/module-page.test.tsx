import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ModulePage } from '@/components/templates/module-page';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('ModulePage', () => {
  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <ModulePage footer=" help" header="title " notices="message ">
        body
      </ModulePage>,
    );
    expect(container).toHaveTextContent('title message body help');
  });

  it('leaves no space for a part that is not given', () => {
    const { rerender } = render(<ModulePage>body</ModulePage>);
    for (const name of ['notices', 'footer']) expect(part(name)).toBeNull();
    rerender(
      <ModulePage footer="f" notices="n">
        body
      </ModulePage>,
    );
    for (const name of ['notices', 'footer']) expect(part(name)).toBeInTheDocument();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ModulePage children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
