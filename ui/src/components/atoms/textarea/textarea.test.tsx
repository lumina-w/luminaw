import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Textarea } from '@/components/atoms/textarea';
import { modes, pairContrast } from '@/tokens/contrast';

describe('Textarea', () => {
  it('is a field of several lines (WCAG 2.1.1, 2.4.7, 4.1.2)', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Textarea aria-label="Message" onChange={onChange} />);
    const field = screen.getByRole('textbox', { name: 'Message' });
    await user.tab();
    expect(field).toHaveFocus();
    expect(field.className).not.toMatch(/outline-none|outline-0/);
    await user.keyboard('a{Enter}b');
    expect(field).toHaveValue('a\nb');
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('grows with its content, so the whole answer is visible', async () => {
    const user = userEvent.setup();
    const ref = { current: null as HTMLTextAreaElement | null };
    const onInput = vi.fn();
    render(<Textarea aria-label="Message" onInput={onInput} ref={ref} />);
    const field = screen.getByRole('textbox');
    expect(ref.current).toBe(field);
    Object.defineProperty(field, 'scrollHeight', { configurable: true, value: 120 });
    await user.type(field, 'a');
    expect(field).toHaveStyle({ height: '120px' });
    expect(onInput).toHaveBeenCalledOnce();
  });

  it('is marked as invalid and described by its error (WCAG 3.3.1)', () => {
    render(
      <>
        <Textarea aria-describedby="error" aria-label="Message" invalid />
        <p id="error">Write 20 characters or more.</p>
      </>,
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Write 20 characters or more.');
  });

  it('keeps the focus and its value and says why while it is disabled (WCAG 1.4.13)', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Textarea
        aria-label="Email"
        defaultValue="ana"
        disabled
        disabledReason="Set by your account"
        onChange={onChange}
      />,
    );
    const field = screen.getByRole('textbox');
    expect(field).toHaveAttribute('aria-disabled', 'true');
    expect(field).toHaveAccessibleDescription('Set by your account');
    await user.tab();
    expect(field).toHaveFocus();
    expect(
      await screen.findByText('Set by your account', { selector: '[data-side]' }),
    ).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByText('Set by your account', { selector: '[data-side]' })).toBeNull();
    await user.keyboard('x');
    expect(onChange).not.toHaveBeenCalled();
    expect(field).toHaveValue('ana');
  });

  it('keeps its text at 4.5:1 and its border at 3:1 in both themes (WCAG 1.4.3, 1.4.11)', () => {
    for (const mode of modes) {
      for (const foreground of ['text-primary', 'text-secondary'] as const)
        for (const background of ['bg-input', 'bg-subtle'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(4.5);
      for (const foreground of ['border-strong', 'status-danger'] as const)
        for (const background of ['bg-canvas', 'bg-surface'] as const)
          expect(
            pairContrast({ foreground, background }, mode),
            `${foreground} on ${background} in ${mode}`,
          ).toBeGreaterThanOrEqual(3);
    }
  });
});
