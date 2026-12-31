import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CodeBlock } from '@/components/molecules/code-block';

const clipboard = (writeText: () => Promise<void>) =>
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

afterEach(() => vi.useRealTimers());

describe('CodeBlock', () => {
  it('is a figure whose caption names the language (WCAG 1.3.1)', () => {
    render(
      <CodeBlock className="mt-2" label="bash">
        pnpm test
      </CodeBlock>,
    );
    const figure = screen.getByRole('figure');
    expect(figure).toHaveClass('mt-2');
    expect(figure).toHaveAttribute('data-surface', 'dark');
    expect(figure.querySelector('figcaption')).toHaveTextContent('bash');
    expect(screen.getByText('pnpm test').closest('pre')).toBeInTheDocument();
  });

  it('wraps a long line instead of scrolling (WCAG 1.4.10)', () => {
    render(<CodeBlock>pnpm test</CodeBlock>);
    expect(screen.getByText('pnpm test').closest('pre')).toHaveClass('whitespace-pre-wrap');
  });

  it('copies the code and names the copied state for two seconds (WCAG 4.1.2)', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    clipboard(writeText);
    vi.useFakeTimers();
    render(<CodeBlock>pnpm test</CodeBlock>);
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copy code' })));
    expect(writeText).toHaveBeenCalledWith('pnpm test');
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByRole('button', { name: 'Copy code' })).toBeInTheDocument();
  });

  it('stays ready when the browser refuses to copy', async () => {
    clipboard(vi.fn().mockRejectedValue(new Error('denied')));
    render(<CodeBlock copyLabel="Copiar">ls</CodeBlock>);
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copiar' })));
    expect(screen.getByRole('button', { name: 'Copiar' })).toBeInTheDocument();
  });

  it('has no header with neither a label nor the button', () => {
    render(<CodeBlock copyable={false}>pwd</CodeBlock>);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('figure').querySelector('figcaption')).toBeNull();
  });
});
