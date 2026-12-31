import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DetailDialog } from '@/components/organisms/detail-dialog';

describe('DetailDialog', () => {
  it('closes with the keyboard and with its button (WCAG 2.1.1)', () => {
    const onClose = vi.fn();
    render(<DetailDialog open title="Bakery" onClose={onClose} closeLabel="Close" />);
    fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('has the name of the record and shows its parts (WCAG 4.1.2)', () => {
    render(
      <DetailDialog
        actions={<p>Won</p>}
        fields={[{ label: 'Client', value: 'La Espiga' }]}
        onClose={() => undefined}
        open
        status={<p>Sent</p>}
        title="Bakery"
      >
        <p>Note</p>
      </DetailDialog>,
    );
    expect(screen.getByRole('dialog', { name: 'Bakery' })).toBeInTheDocument();
    for (const text of ['Won', 'Client', 'La Espiga', 'Sent', 'Note'])
      expect(screen.getByText(text)).toBeVisible();
  });

  it('shows only the title with nothing else', () => {
    render(<DetailDialog open title="Bakery" onClose={() => undefined} fields={[]} />);
    expect(screen.getByRole('dialog')).toHaveTextContent(/^Bakery$/);
  });
});
