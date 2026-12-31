import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ReadingProgress } from '@/components/organisms/reading-progress';

const bar = () => screen.getByRole('progressbar', { name: 'Reading' });
const box = (height: number, top: number) => ({ height, top }) as DOMRect;

beforeEach(() => {
  vi.stubGlobal('requestAnimationFrame', (run: FrameRequestCallback) => {
    run(0);
    return 0;
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('ReadingProgress', () => {
  it('is a progress bar with a name and a value (WCAG 4.1.2)', () => {
    render(<ReadingProgress label="Reading" value={40} />);
    expect(bar()).toHaveAttribute('aria-valuenow', '40');
  });

  it('is full when the page fits in the window', () => {
    render(<ReadingProgress label="Reading" />);
    expect(bar()).toHaveAttribute('aria-valuenow', '100');
  });

  it('follows the scroll of the article', () => {
    render(
      <>
        <article id="text" />
        <ReadingProgress label="Reading" targetId="text" />
      </>,
    );
    const article = screen.getByRole('article');
    const place = vi.spyOn(article, 'getBoundingClientRect');
    const span = window.innerHeight + 200;
    place.mockReturnValue(box(span, -100));
    act(() => void fireEvent.scroll(window));
    expect(bar()).toHaveAttribute('aria-valuenow', '50');
    place.mockReturnValue(box(100, 20));
    act(() => void fireEvent.scroll(window));
    expect(bar()).toHaveAttribute('aria-valuenow', '0');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <ReadingProgress label="Reading" value={10} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
