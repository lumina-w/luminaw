import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { authCopy, exampleQrCode, exampleSecret } from '@/components/auth-example';
import { TwoFactorSetup } from '@/components/organisms/two-factor-setup';

const copy = authCopy.en;
const props = {
  labels: copy.twoFactorSetup,
  qrCode: exampleQrCode,
  secret: exampleSecret,
  onSubmit: () => undefined,
};

describe('TwoFactorSetup', () => {
  it('names the code to scan and copies its key (WCAG 1.1.1, 2.1.1, 3.3.8)', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(
      <TwoFactorSetup
        labels={copy.twoFactorSetup}
        qrCode={exampleQrCode}
        secret={exampleSecret}
        onSubmit={vi.fn()}
      />,
    );
    expect(screen.getByAltText('QR code to link the authenticator app')).toHaveAttribute(
      'src',
      exampleQrCode,
    );
    expect(screen.getByText(exampleSecret)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Copy key' }));
    expect(writeText).toHaveBeenCalledWith(exampleSecret);
    expect(await screen.findByRole('button', { name: 'Key copied' })).toBeInTheDocument();
  });

  it('keeps the text of the button when the key cannot be copied', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<TwoFactorSetup {...props} />);
    await userEvent.click(screen.getByRole('button', { name: 'Copy key' }));
    expect(writeText).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Copy key' })).toBeInTheDocument();
  });

  it('sends the first code', async () => {
    const onSubmit = vi.fn();
    render(<TwoFactorSetup {...props} onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText(/^First code/), '123456{Enter}');
    expect(onSubmit).toHaveBeenCalledWith('123456');
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <TwoFactorSetup {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
