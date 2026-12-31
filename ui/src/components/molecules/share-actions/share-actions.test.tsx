import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ShareActions, shareHref } from '@/components/molecules/share-actions';

const page = { label: 'Share', title: 'Secure an API', url: 'https://a.co/x' };
const clipboard = (writeText: () => Promise<void>) =>
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

afterEach(() => {
  vi.useRealTimers();
  Reflect.deleteProperty(navigator, 'share');
});

describe('ShareActions', () => {
  it('is a named group of named links (WCAG 2.4.4)', () => {
    render(
      <ShareActions
        {...page}
        className="mt-2"
        targets={[
          { network: 'x', label: 'Share on X' },
          { network: 'email', label: 'Send by email' },
        ]}
      />,
    );
    expect(screen.getByRole('group', { name: 'Share' })).toHaveClass('mt-2');
    const link = screen.getByRole('link', { name: 'Share on X' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    expect(screen.getByRole('link', { name: 'Send by email' })).not.toHaveAttribute('target');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('names the copied state for two seconds (WCAG 4.1.2)', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    clipboard(writeText);
    vi.useFakeTimers();
    render(<ShareActions {...page} copiedLabel="Link copied" copyLabel="Copy link" />);
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copy link' })));
    expect(writeText).toHaveBeenCalledWith('https://a.co/x');
    expect(screen.getByRole('button', { name: 'Link copied' })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByRole('button', { name: 'Copy link' })).toBeInTheDocument();
  });

  it('stays the same when the browser refuses to copy', async () => {
    clipboard(vi.fn().mockRejectedValue(new Error('denied')));
    render(<ShareActions {...page} copyLabel="Copy link" />);
    await act(async () => fireEvent.click(screen.getByRole('button')));
    expect(screen.getByRole('button', { name: 'Copy link' })).toBeInTheDocument();
  });

  it('opens the menu of the system only where there is one', async () => {
    const { unmount } = render(<ShareActions {...page} nativeLabel="Share it" />);
    expect(screen.queryByRole('button')).toBeNull();
    unmount();
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', { value: share, configurable: true });
    render(<ShareActions {...page} nativeLabel="Share it" />);
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Share it' })));
    expect(share).toHaveBeenCalledWith({ title: 'Secure an API', url: 'https://a.co/x' });
  });

  it.each([
    ['x', 'https://x.com/intent/post?url=u%2F&text=A%20b'],
    ['linkedin', 'https://www.linkedin.com/sharing/share-offsite/?url=u%2F'],
    ['facebook', 'https://www.facebook.com/sharer/sharer.php?u=u%2F'],
    ['whatsapp', 'https://wa.me/?text=A%20b%20u%2F'],
    ['email', 'mailto:?subject=A%20b&body=u%2F'],
  ] as const)('writes the address of %s', (network, address) => {
    expect(shareHref(network, 'u/', 'A b')).toBe(address);
  });
});
