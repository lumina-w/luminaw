import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LegalPage } from '@/components/templates/legal-page';

const part = (name: string) => document.querySelector(`[data-part="${name}"]`);

describe('LegalPage', () => {
  it('keeps the order of the screen (WCAG 1.3.2)', () => {
    const { container } = render(
      <LegalPage footer=" contact" header="title ">
        body
      </LegalPage>,
    );
    expect(container).toHaveTextContent('title body contact');
  });

  it('leaves no space for a part that is not given', () => {
    const { rerender } = render(<LegalPage header="title">body</LegalPage>);
    for (const name of ['footer']) expect(part(name)).toBeNull();
    rerender(
      <LegalPage footer="f" header="h">
        body
      </LegalPage>,
    );
    for (const name of ['footer']) expect(part(name)).toBeInTheDocument();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <LegalPage header="title" children="body" ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
