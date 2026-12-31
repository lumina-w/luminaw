import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Mail } from 'lucide-react';
import { Notice } from '@/components/molecules/notice';

describe('Notice', () => {
  it.each([
    ['info', 'status'],
    ['success', 'status'],
    ['warning', 'status'],
    ['danger', 'alert'],
  ] as const)('announces %s as %s (WCAG 4.1.3)', (tone, role) => {
    render(<Notice tone={tone}>Saved</Notice>);
    expect(screen.getByRole(role)).toHaveTextContent('Saved');
    expect(screen.getByRole(role)).toHaveAttribute('data-notice', tone);
  });

  it('does not announce a neutral note', () => {
    render(
      <Notice className="mt-2" data-testid="note" tone="neutral">
        Prices do not include taxes.
      </Notice>,
    );
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByTestId('note')).toHaveClass('mt-2');
  });

  it('gives each tone its own icon, never only a colour (WCAG 1.4.1)', () => {
    const icons = (['info', 'success', 'warning', 'danger'] as const).map((tone) => {
      const { container, unmount } = render(<Notice tone={tone}>Saved</Notice>);
      const icon = container.querySelector('svg')!;
      expect(icon).toHaveAttribute('aria-hidden', 'true');
      const drawing = icon.innerHTML;
      unmount();
      return drawing;
    });
    expect(new Set(icons).size).toBe(4);
  });

  it('writes the title over the body and takes another icon', () => {
    const { container } = render(
      <Notice icon={Mail} title="Message sent">
        We will reply soon.
      </Notice>,
    );
    expect(screen.getByText('Message sent')).toHaveClass('w-text--label-md', 'text-success');
    expect(container.querySelector('svg')).toHaveClass('lucide-mail');
  });
});
