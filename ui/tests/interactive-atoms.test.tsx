import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Breadcrumbs,
  IconButton,
  PageLoader,
  Tooltip,
  internalNavigation,
  pageLoaderTiming,
} from '@/.';

describe('Tooltip', () => {
  it('describes its trigger, opens on focus and closes with Escape', async () => {
    render(
      <Tooltip content="Takes two minutes">
        <button type="button">Quote</button>
      </Tooltip>,
    );
    const button = screen.getByRole('button', { name: 'Quote' });
    expect(button).toHaveAccessibleDescription('Takes two minutes');
    act(() => button.focus());
    expect(
      await screen.findByText('Takes two minutes', { selector: '[data-tooltip-content]' }),
    ).toBeVisible();
    // Open, the trigger is still described once.
    expect(button).toHaveAccessibleDescription('Takes two minutes');
    await userEvent.keyboard('{Escape}');
    expect(document.querySelector('[data-tooltip-content]')).toBeNull();
  });

  it('follows a controlled open state', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Tooltip content="Saved" open={false} onOpenChange={onOpenChange}>
        <button type="button">Save</button>
      </Tooltip>,
    );
    expect(document.querySelector('[data-tooltip-content]')).toBeNull();
    act(() => screen.getByRole('button', { name: 'Save' }).focus());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    rerender(
      <Tooltip content="Saved" open onOpenChange={onOpenChange}>
        <button type="button">Save</button>
      </Tooltip>,
    );
    expect(document.querySelector('[data-tooltip-content]')).toHaveTextContent('Saved');
  });

  it('hides a label tooltip from screen readers', () => {
    render(
      <Tooltip content="Share" defaultOpen describeChild={false} side="bottom">
        <IconButton icon="share-network" aria-label="Share" />
      </Tooltip>,
    );
    expect(screen.getByRole('button', { name: 'Share' })).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByRole('tooltip')).toBeNull();
    expect(document.querySelector('[data-tooltip-content]')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('Breadcrumbs', () => {
  it('links every step and marks the last one as the current page', () => {
    render(
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Section' }, { label: 'Post', href: '/p' }]}
        label="Breadcrumb"
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.queryByRole('link', { name: 'Section' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Post' })).toBeNull();
    expect(screen.getByText('Post')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Section')).not.toHaveAttribute('aria-current');
  });
});

describe('PageLoader', () => {
  it('covers the page while active and announces it', () => {
    const { container, rerender } = render(<PageLoader active mark="/mark.png" />);
    const loader = container.querySelector('.w-page-loader')!;
    expect(loader).toHaveAttribute('data-active');
    expect(loader).not.toHaveAttribute('data-surface');
    expect(container.querySelector('.w-page-loader__bar')).not.toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('Loading page');
    rerender(<PageLoader active={false} mark="/mark.png" />);
    expect(loader).not.toHaveAttribute('data-active');
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('uses the theme canvas and supports hiding the bar', () => {
    const { container } = render(
      <PageLoader active label="Please wait" mark="/mark.png" progress={false} tone="canvas" />,
    );
    expect(container.querySelector('.w-page-loader')).not.toHaveAttribute('data-surface');
    expect(container.querySelector('.w-page-loader__bar')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('Please wait');
  });
});

describe('internalNavigation', () => {
  const location = { href: 'https://example.com/blog?page=1' };
  function click(html: string, init: Partial<MouseEvent> = {}) {
    document.body.innerHTML = html;
    const target = document.body.querySelector('[data-target]') ?? document.body.firstChild;
    return internalNavigation(
      {
        defaultPrevented: false,
        button: 0,
        metaKey: false,
        ctrlKey: false,
        shiftKey: false,
        altKey: false,
        target,
        ...init,
      },
      location,
    );
  }

  it('returns the destination of a click to another page of the site', () => {
    expect(click('<a href="/services"><span data-target>Go</span></a>')?.pathname).toBe(
      '/services',
    );
    expect(click('<a href="/blog?page=2">Next</a>')?.search).toBe('?page=2');
    expect(click('<a href="/about" target="_self">Go</a>')).not.toBeNull();
  });

  it('ignores clicks that do not leave the page or the site', () => {
    expect(click('<a href="#top">Top</a>')).toBeNull();
    expect(click('<a href="/blog?page=1#c">Same</a>')).toBeNull();
    expect(click('<a href="https://github.com">Out</a>')).toBeNull();
    expect(click('<a href="/x" target="_blank">New tab</a>')).toBeNull();
    expect(click('<a href="/file.pdf" download>File</a>')).toBeNull();
    expect(click('<button>Not a link</button>')).toBeNull();
    expect(click('<a href="/x">Go</a>', { metaKey: true })).toBeNull();
    expect(click('<a href="/x">Go</a>', { ctrlKey: true })).toBeNull();
    expect(click('<a href="/x">Go</a>', { shiftKey: true })).toBeNull();
    expect(click('<a href="/x">Go</a>', { altKey: true })).toBeNull();
    expect(click('<a href="/x">Go</a>', { button: 1 })).toBeNull();
    expect(click('<a href="/x">Go</a>', { defaultPrevented: true })).toBeNull();
    expect(click('<a href="/x">Go</a>', { target: null })).toBeNull();
  });

  it('reads window.location by default and exposes the shared timings', () => {
    document.body.innerHTML = '<a href="/elsewhere">Go</a>';
    const event = new MouseEvent('click', { button: 0 });
    Object.defineProperty(event, 'target', { value: document.body.firstChild });
    expect(internalNavigation(event)?.pathname).toBe('/elsewhere');
    expect(pageLoaderTiming).toEqual({ showDelay: 150, minimum: 400, maxVisible: 6000 });
  });
});
