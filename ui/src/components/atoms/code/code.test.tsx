import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Code } from '@/components/atoms/code';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Code', () => {
  it('is the native element, with its attributes (WCAG 1.3.1)', () => {
    render(
      <Code lang="en" aria-describedby="code-description">
        npm install
      </Code>,
    );
    const code = screen.getByText('npm install');
    expect(code.tagName).toBe('CODE');
    expect(code).toHaveAttribute('lang', 'en');
    expect(code).toHaveAttribute('aria-describedby', 'code-description');
    expect(code).not.toHaveAttribute('role');
  });

  it('follows the size of the text around it and breaks a long value (WCAG 1.4.10)', () => {
    render(<Code>https://example.com/a/very/long/path</Code>);
    expect(screen.getByText(/example/)).toHaveClass('text-[length:0.875em]', 'wrap-anywhere');
  });

  it('keeps its text at 4.5:1 in both themes (WCAG 1.4.3)', () => {
    for (const mode of modes)
      expect(
        pairContrast({ foreground: 'text-primary', background: 'bg-subtle' }, mode),
        mode,
      ).toBeGreaterThanOrEqual(4.5);
  });
});
