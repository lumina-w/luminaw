import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Newsletter } from '@/components/organisms/newsletter';

const labels = {
  title: 'News',
  description: 'Monthly',
  email: 'Email',
  placeholder: 'you@company.com',
  submit: 'Subscribe',
  pending: 'Subscribing',
  success: 'Check your inbox',
  invalidEmail: 'Write an email',
};
const onSubmit = vi.fn();
const field = () => screen.getByRole('textbox', { name: /Email/ });

describe('Newsletter', () => {
  it('lets the browser fill the email in (WCAG 1.3.5)', () => {
    render(<Newsletter labels={labels} onSubmit={onSubmit} />);
    expect(field()).toHaveAttribute('autocomplete', 'email');
  });

  it('says what is wrong and sends only an email (WCAG 3.3.1)', async () => {
    render(<Newsletter labels={labels} onSubmit={onSubmit} />);
    const button = screen.getByRole('button', { name: 'Subscribe' });
    await userEvent.click(button);
    expect(field()).toHaveAccessibleDescription(/Write an email/);
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.type(field(), ' ana@company.com ');
    await userEvent.click(button);
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('ana@company.com');
    expect(screen.queryByText('Write an email')).toBeNull();
  });

  it('has a visible label (WCAG 3.3.2)', () => {
    render(<Newsletter labels={labels} onSubmit={onSubmit} note="Only for this" />);
    expect(screen.getByText('Email')).toBeVisible();
    expect(screen.getByText('Only for this')).toBeVisible();
  });

  it('announces how it went (WCAG 4.1.3)', () => {
    const { rerender } = render(
      <Newsletter labels={labels} onSubmit={onSubmit} status="success" />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Check your inbox');
    expect(screen.queryByRole('textbox')).toBeNull();
    rerender(<Newsletter labels={labels} onSubmit={onSubmit} status="error" error="Failed" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
  });

  it('waits while it sends', () => {
    render(<Newsletter labels={labels} onSubmit={onSubmit} status="pending" />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <Newsletter
        labels={labels}
        onSubmit={onSubmit}
        ref={ref}
        className="extra"
        data-testid="root"
      />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
