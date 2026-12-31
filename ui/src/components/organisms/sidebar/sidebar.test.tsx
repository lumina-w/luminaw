import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Sidebar, type SidebarProps } from '@/components/organisms/sidebar';

const props: SidebarProps = {
  label: 'Main',
  collapseLabel: 'Collapse',
  expandLabel: 'Expand',
  groups: [
    {
      label: 'Work',
      items: [
        { href: '#today', label: 'Today', icon: 'check', badge: '3', badgeTone: 'danger' },
        { href: '#people', label: 'People', icon: 'users', badge: '42', current: true },
      ],
    },
    { label: 'Reports', items: [{ href: '#sales', label: 'Sales', icon: 'coin' }] },
    { label: 'Empty', items: [] },
  ],
};

describe('Sidebar', () => {
  it('is a named navigation that marks the current page (WCAG 1.3.1, 4.1.2)', () => {
    render(<Sidebar {...props} />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: /People/ })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.queryByRole('button', { name: 'Empty' })).not.toBeInTheDocument();
  });

  it('colours a badge that has a tone and keeps the others quiet', () => {
    render(<Sidebar {...props} />);
    expect(screen.getByText('3')).toHaveClass('text-danger');
    expect(screen.getByText('42')).not.toHaveClass('text-danger');
  });

  it('reads the badge with the link, open or folded into the rail (WCAG 1.4.1, 2.4.4)', async () => {
    render(<Sidebar {...props} />);
    expect(screen.getByRole('link', { name: /Today\s*3/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(screen.getByRole('link', { name: 'Today, 3' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Expand' })).toBeInTheDocument();
  });

  it('opens one group at a time with the keyboard (WCAG 2.1.1)', async () => {
    render(<Sidebar {...props} />);
    const reports = screen.getByRole('button', { name: 'Reports' });
    expect(reports).toHaveAttribute('aria-expanded', 'false');
    reports.focus();
    await userEvent.keyboard('{Enter}');
    expect(reports).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'Work' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLElement>();
    render(<Sidebar {...props} className="mt-2" data-testid="sidebar" ref={ref} />);
    expect(screen.getByTestId('sidebar')).toBe(ref.current);
    expect(ref.current).toHaveClass('w-sidebar', 'mt-2');
    expect(renderToStaticMarkup(<Sidebar {...props} />)).toContain('text-danger');
  });
});
