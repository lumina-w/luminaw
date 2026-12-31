import type { ComponentProps } from 'react';
import { VisuallyHidden } from '@/components/atoms/visually-hidden/visually-hidden';
import { cn } from '@/lib/cn';

export interface PageLoaderProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Covers the page while it is true, and fades out when it stops. */
  active: boolean;
  /** What is loading, announced while it is active, such as "Loading the page". */
  label: string;
  /** The address of the mark of the brand. */
  mark: string;
  /** Draws a bar under the mark that fills while the page loads. */
  progress?: boolean;
}

/**
 * A cover for the first load and for the change of page: the mark breathes and a bar fills. Render
 * it once, at the start of the page, and drive `active`.
 */
export function PageLoader({
  active,
  className,
  label,
  mark,
  progress = true,
  ...props
}: PageLoaderProps) {
  return (
    <>
      <div
        aria-hidden="true"
        data-page-loader=""
        data-active={active || undefined}
        className={cn(
          'group/loader pointer-events-none invisible fixed inset-0 z-(--w-z-index-loader) flex flex-col items-center justify-center gap-(--w-gap-loader) bg-canvas opacity-0 transition-[opacity,visibility] duration-(--w-duration-slow) ease-exit data-active:pointer-events-auto data-active:visible data-active:opacity-100 data-active:transition-none',
          className,
        )}
        {...props}
      >
        <img
          alt=""
          className="h-auto w-(--w-size-loader-mark) group-data-active/loader:animate-[w-pulse_var(--w-duration-pulse)_var(--w-easing-standard)_infinite]"
          height={48}
          src={mark}
          width={48}
        />
        {progress && (
          <span
            data-page-loader-bar=""
            className="h-(--w-size-progress) w-(--w-size-loader-bar) overflow-hidden bg-(--w-color-border-default)"
          >
            <span className="block h-full w-0 bg-accent group-data-active/loader:animate-[w-fill_var(--w-duration-page)_var(--w-easing-standard)_forwards]" />
          </span>
        )}
      </div>
      <VisuallyHidden role="status">{active ? label : ''}</VisuallyHidden>
    </>
  );
}
