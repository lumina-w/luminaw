import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TableOfContents } from '@/components/organisms/table-of-contents';

const items = [
  { id: 'one', label: 'One' },
  { id: 'two', label: 'Two', level: 3 as const },
];

afterEach(() => vi.unstubAllGlobals());

describe('TableOfContents', () => {
  it('is a named navigation with a list (WCAG 1.3.1)', () => {
    render(<TableOfContents label="Contents" items={items} />);
    expect(screen.getByRole('navigation', { name: 'Contents' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('links each heading by its text (WCAG 2.4.4)', () => {
    render(<TableOfContents label="Contents" items={items} />);
    expect(screen.getByRole('link', { name: 'Two' })).toHaveAttribute('href', '#two');
  });

  it('marks the section it is given (WCAG 2.4.8)', () => {
    render(<TableOfContents label="Contents" items={items} activeId="two" />);
    expect(screen.getByRole('link', { name: 'Two' })).toHaveAttribute('aria-current', 'location');
    expect(screen.getByRole('link', { name: 'One' })).not.toHaveAttribute('aria-current');
  });

  it('follows the scroll when nobody tells it the section', () => {
    const observe = vi.fn();
    let report: (entries: unknown[]) => void = () => undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: unknown[]) => void) {
          report = callback;
        }
        observe = observe;
        disconnect = vi.fn();
      },
    );
    render(
      <>
        <h2 id="one">One</h2>
        <h2 id="two">Two</h2>
        <TableOfContents label="Contents" items={items} />
      </>,
    );
    expect(observe).toHaveBeenCalledTimes(2);
    const entry = (id: string, top: number, isIntersecting = true) => ({
      isIntersecting,
      target: document.getElementById(id),
      boundingClientRect: { top },
    });
    act(() => report([entry('two', 10), entry('one', 40)]));
    expect(screen.getByRole('link', { name: 'Two' })).toHaveAttribute('aria-current', 'location');
    act(() => report([entry('one', 0, false)]));
    expect(screen.getByRole('link', { name: 'Two' })).toHaveAttribute('aria-current', 'location');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <TableOfContents
        label="Contents"
        items={items}
        ref={ref}
        className="extra"
        data-testid="root"
      />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
