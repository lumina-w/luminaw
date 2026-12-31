import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { FileUpload } from '@/components/molecules/file-upload';

const pdf = new File(['pdf'], 'plan.pdf', { type: 'application/pdf' });
const fileInput = () => document.querySelector<HTMLInputElement>('input[type="file"]')!;

describe('FileUpload', () => {
  it('opens the picker and passes the files (WCAG 2.1.1, 3.3.2)', () => {
    const onFiles = vi.fn();
    render(
      <FileUpload
        accept=".pdf"
        className="mt-2"
        helper="PDF only"
        label="Choose a file"
        multiple
        name="plan"
        onFiles={onFiles}
      />,
    );
    const button = screen.getByRole('button', { name: 'Choose a file' });
    expect(document.querySelector('[data-file-upload]')).toHaveClass('mt-2');
    expect(button).toHaveAccessibleDescription('PDF only');
    const pick = vi.spyOn(fileInput(), 'click');
    fireEvent.click(button);
    expect(pick).toHaveBeenCalledOnce();
    expect(fileInput()).toHaveAttribute('accept', '.pdf');
    fireEvent.change(fileInput(), { target: { files: [pdf] } });
    expect(onFiles).toHaveBeenCalledWith([pdf]);
    fireEvent.change(fileInput(), { target: { files: null } });
    expect(onFiles).toHaveBeenCalledOnce();
  });

  it('says what is wrong in the place of the helper (WCAG 3.3.1)', () => {
    const { rerender } = render(
      <FileUpload error="Too large" helper="PDF only" label="Choose" onFiles={() => undefined} />,
    );
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Too large');
    expect(screen.queryByText('PDF only')).toBeNull();
    rerender(<FileUpload label="Choose" onFiles={() => undefined} />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-describedby');
  });

  it('says why it waits or cannot run (WCAG 4.1.2)', () => {
    const { rerender } = render(
      <FileUpload label="Choose" loading loadingReason="Uploading" onFiles={() => undefined} />,
    );
    const pick = vi.spyOn(fileInput(), 'click');
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Uploading');
    rerender(
      <FileUpload disabled disabledReason="Save first" label="Choose" onFiles={() => undefined} />,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Save first');
    expect(pick).not.toHaveBeenCalled();
  });
});
