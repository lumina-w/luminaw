import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import {
  CodeVerification,
  type CodeVerificationProps,
} from '@/components/organisms/code-verification';

const props: CodeVerificationProps = {
  labels: {
    code: 'Code',
    codePlaceholder: '123456',
    submit: 'Verify',
    pending: 'Checking',
    fillRequired: 'Enter the whole code',
  },
  onSubmit: () => {},
};
const field = () => screen.getByRole('textbox', { name: /^Code/ });
const submit = () => screen.getByRole('button', { name: 'Verify' });

describe('CodeVerification', () => {
  it('asks for six digits by default, filled in by the device (WCAG 1.3.5, 3.3.8)', async () => {
    const onSubmit = vi.fn();
    render(<CodeVerification {...props} onSubmit={onSubmit} />);
    expect(field()).toHaveAttribute('autocomplete', 'one-time-code');
    expect(field()).toHaveAttribute('inputmode', 'numeric');
    await userEvent.click(field());
    await userEvent.paste('12a 34-5678');
    expect(field()).toHaveValue('123456');
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledWith('123456');
  });

  it('takes a longer code with letters, keeping their case', async () => {
    const onSubmit = vi.fn();
    render(<CodeVerification {...props} alphanumeric length={10} onSubmit={onSubmit} />);
    expect(field()).toHaveAttribute('inputmode', 'text');
    expect(field()).toHaveAttribute('autocomplete', 'off');
    await userEvent.type(field(), 'aB1c2');
    expect(submit()).toHaveAttribute('aria-disabled', 'true');
    await userEvent.type(field(), '-d3e4F xyz');
    expect(field()).toHaveValue('aB1c2d3e4F');
    await userEvent.click(submit());
    expect(onSubmit).toHaveBeenCalledWith('aB1c2d3e4F');
  });

  it('takes a longer code of digits only', async () => {
    render(<CodeVerification {...props} length={8} />);
    await userEvent.type(field(), '1234abcd56789');
    expect(field()).toHaveValue('12345678');
  });

  it('says why it cannot be sent yet (WCAG 3.3.2, 4.1.2)', async () => {
    const onSubmit = vi.fn();
    render(<CodeVerification {...props} onSubmit={onSubmit} />);
    expect(submit()).toHaveAccessibleDescription('Enter the whole code');
    await userEvent.type(field(), '123{Enter}');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLFormElement>();
    render(<CodeVerification {...props} className="mt-2" data-testid="code" ref={ref} />);
    expect(screen.getByTestId('code')).toBe(ref.current);
    expect(ref.current).toHaveClass('w-auth-form', 'mt-2');
    expect(renderToStaticMarkup(<CodeVerification {...props} />)).toContain('one-time-code');
  });
});
