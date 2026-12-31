import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AvatarUpload } from '@/components/molecules/avatar-upload';

const png = new File(['img'], 'me.png', { type: 'image/png' });
const fileInput = () => document.querySelector<HTMLInputElement>('input[type="file"]')!;

describe('AvatarUpload', () => {
  it('opens the picker from its button and passes the files (WCAG 2.1.1, 4.1.2)', () => {
    const onFiles = vi.fn();
    render(
      <AvatarUpload
        className="mt-2"
        inputName="photo"
        name="Ana Torres"
        onFiles={onFiles}
        size="xl"
        uploadLabel="Change the photo"
      />,
    );
    expect(screen.getByText('AT')).toHaveAttribute('data-size', 'xl');
    expect(document.querySelector('[data-avatar-upload]')).toHaveClass('mt-2');
    const pick = vi.spyOn(fileInput(), 'click');
    fireEvent.click(screen.getByRole('button', { name: 'Change the photo' }));
    expect(pick).toHaveBeenCalledOnce();
    expect(fileInput()).toHaveAttribute('name', 'photo');
    fireEvent.change(fileInput(), { target: { files: [png] } });
    expect(onFiles).toHaveBeenCalledWith([png]);
  });

  it('hands back the files it does not take, whatever the picker allowed', () => {
    const onFiles = vi.fn();
    const onReject = vi.fn();
    const props = {
      accept: 'image/png,image/jpeg,.webp',
      name: 'Ana',
      onFiles,
      uploadLabel: 'Change',
    };
    const { rerender } = render(<AvatarUpload {...props} onReject={onReject} />);
    const shell = new File(['#!/bin/sh'], 'run.sh', { type: 'application/x-sh' });
    fireEvent.change(fileInput(), { target: { files: [shell] } });
    expect(onReject).toHaveBeenCalledWith([shell]);
    expect(onFiles).not.toHaveBeenCalled();
    const webp = new File(['img'], 'me.WEBP', { type: '' });
    fireEvent.change(fileInput(), { target: { files: [webp, png] } });
    expect(onFiles).toHaveBeenCalledWith([webp, png]);
    rerender(<AvatarUpload {...props} />);
    fireEvent.change(fileInput(), { target: { files: [shell] } });
    fireEvent.change(fileInput(), { target: { files: null } });
    expect(onFiles).toHaveBeenCalledOnce();
  });

  it('ignores clicks while it uploads and says so (WCAG 4.1.3)', () => {
    render(
      <AvatarUpload
        busy
        busyReason="Uploading the photo"
        name="Ana"
        onFiles={() => undefined}
        uploadLabel="Change"
      />,
    );
    const pick = vi.spyOn(fileInput(), 'click');
    const button = screen.getByRole('button', { name: 'Change' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAccessibleDescription('Uploading the photo');
    fireEvent.click(button);
    expect(pick).not.toHaveBeenCalled();
  });
});
