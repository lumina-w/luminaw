'use client';

import { Upload } from 'lucide-react';
import { type ChangeEvent, useRef } from 'react';
import { Avatar, type AvatarProps } from '@/components/atoms/avatar/avatar';
import { IconButton } from '@/components/atoms/icon-button/icon-button';
import { cn } from '@/lib/cn';

/** An upload in progress says what it does. */
export type AvatarUploadBusyProps =
  | {
      /** Shows a spinner on the button and ignores clicks while the photo uploads. */
      busy?: false;
      /** What is running, such as "Uploading the photo", in the tooltip of the button. */
      busyReason?: string;
    }
  | {
      /** Shows a spinner on the button and ignores clicks while the photo uploads. */
      busy: true;
      /** What is running, such as "Uploading the photo", in the tooltip of the button. */
      busyReason: string;
    };

export type AvatarUploadProps = AvatarProps &
  AvatarUploadBusyProps & {
    /**
     * The files it takes, as in a native file input: types (`image/png`, `image/*`) and
     * extensions (`.webp`) with commas between them.
     */
    accept?: string;
    /** The name of the file in a form; `name` is that of the person. */
    inputName?: string;
    /** Called with the files that match `accept`. */
    onFiles: (files: File[]) => void;
    /** Called with the files that do not match, so the product says why. */
    onReject?: (files: File[]) => void;
    /** The name of the button, such as "Change the photo". */
    uploadLabel: string;
  };

/** Whether the type or the extension of a file is one of those accepted. */
export function matchesAccept(file: File, accept: string) {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .some((token) => {
      if (token.startsWith('.')) return name.endsWith(token);
      if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
      return type === token;
    });
}

/**
 * The photo of a person with a button to change it. It only picks the file and checks `accept`: the
 * product uploads it and checks its content, since a file can lie about its type.
 */
export function AvatarUpload({
  accept = 'image/*',
  busy = false,
  busyReason,
  className,
  inputName,
  onFiles,
  onReject,
  size = 'xl',
  uploadLabel,
  ...avatar
}: AvatarUploadProps) {
  const input = useRef<HTMLInputElement>(null);
  const change = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    const accepted = files.filter((file) => matchesAccept(file, accept));
    const rejected = files.filter((file) => !accepted.includes(file));
    if (rejected.length > 0) onReject?.(rejected);
    if (accepted.length > 0) onFiles(accepted);
    // The same file can be chosen again after a failed upload.
    event.currentTarget.value = '';
  };
  return (
    <span data-avatar-upload="" className={cn('relative inline-flex flex-none', className)}>
      <Avatar {...avatar} size={size} />
      <span className="absolute end-0 bottom-0 inline-flex">
        <IconButton
          aria-label={uploadLabel}
          className="size-(--w-size-control-sm) shadow-(--w-shadow-floating)"
          icon={Upload}
          loading={busy}
          loadingReason={busyReason ?? ''}
          onClick={() => input.current?.click()}
          shape="circle"
          variant="secondary"
        />
      </span>
      <input
        ref={input}
        type="file"
        accept={accept}
        // The button is the control; the native one only opens the picker of the device.
        aria-hidden="true"
        className="sr-only"
        name={inputName}
        onChange={change}
        tabIndex={-1}
      />
    </span>
  );
}
