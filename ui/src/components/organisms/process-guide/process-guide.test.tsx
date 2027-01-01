import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ProcessGuide, type ProcessGuideProps } from '@/components/organisms/process-guide';

const props: ProcessGuideProps = {
  title: 'Course',
  progressLabel: (done, total) => `${done} of ${total}`,
  steps: [
    { id: 'a', name: 'Niche', title: 'Niche', status: 'done' },
    { id: 'b', name: 'Promise', title: 'Promise', status: 'in_progress' },
    { id: 'c', name: 'Price', title: 'Price' },
    { id: 'd', name: 'Teaser', title: 'Teaser', status: 'skipped' },
  ],
};
const statusLabels = {
  pending: 'Pending',
  in_progress: 'In progress',
  done: 'Done',
  skipped: 'Skipped',
};

describe('ProcessGuide', () => {
  it('is a titled, ordered list with its progress (WCAG 1.3.1)', () => {
    render(<ProcessGuide {...props} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Course' })).toBeInTheDocument();
    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByRole('progressbar', { name: '1 of 4' })).toBeInTheDocument();
  });

  it('leaves the title to the card around it', () => {
    const { title, ...untitled } = props;
    render(<ProcessGuide {...untitled} aria-label={String(title)} />);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Course' })).toBeInTheDocument();
  });

  it('is a plain ordered list of instructions with no progress (WCAG 1.3.1)', () => {
    const steps = [
      { id: 'a', name: 'Write', title: 'Write the offer' },
      { id: 'b', name: 'Send', title: 'Send it', meta: 'Needs approval' },
    ];
    render(<ProcessGuide steps={steps} aria-label="Steps" />);
    expect(screen.getByText('Needs approval')).toBeVisible();
    expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });

  it('keeps `done` as short for a done status, and lets `status` win', () => {
    render(
      <ProcessGuide
        {...props}
        steps={[
          { id: 'a', name: 'A', title: 'A', done: true },
          { id: 'b', name: 'B', title: 'B', done: true, status: 'pending' },
        ]}
      />,
    );
    expect(screen.getByRole('checkbox', { name: 'A' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'B' })).not.toBeChecked();
    expect(screen.getByRole('progressbar', { name: '1 of 2' })).toBeInTheDocument();
  });

  it('changes a step to any of the four statuses with the keyboard (WCAG 2.1.1, 4.1.2)', async () => {
    const onStatusChange = vi.fn();
    render(<ProcessGuide {...props} onStatusChange={onStatusChange} statusLabels={statusLabels} />);
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    const list = screen.getByRole('combobox', { name: 'Promise' });
    expect(list).toHaveTextContent('In progress');
    list.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(
      Object.values(statusLabels),
    );
    await userEvent.keyboard('{End}{Enter}');
    expect(onStatusChange).toHaveBeenCalledWith('b', 'skipped');
  });

  it('marks the current step and says each status in words (WCAG 1.4.1)', () => {
    render(<ProcessGuide {...props} statusLabels={statusLabels} />);
    const items = screen.getAllByRole('listitem');
    expect(items.map((item) => item.getAttribute('aria-current'))).toEqual([
      null,
      'step',
      null,
      null,
    ]);
    for (const [index, label] of ['Done', 'In progress', 'Pending', 'Skipped'].entries())
      expect(within(items[index]!).getByText(label)).toBeVisible();
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
  });

  it('falls back to checkboxes when the statuses have no names', async () => {
    const onStatusChange = vi.fn();
    render(<ProcessGuide {...props} onStatusChange={onStatusChange} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Price' }));
    expect(onStatusChange).toHaveBeenLastCalledWith('c', 'done');
    await userEvent.click(screen.getByRole('checkbox', { name: 'Niche' }));
    expect(onStatusChange).toHaveBeenLastCalledWith('a', 'pending');
  });

  it('keeps the checkboxes of a guide that only toggles', async () => {
    const onToggle = vi.fn();
    render(<ProcessGuide {...props} onToggle={onToggle} statusLabels={statusLabels} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Price' }));
    expect(onToggle).toHaveBeenCalledWith('c', true);
  });

  it('shows the link and the actions of a step', () => {
    render(
      <ProcessGuide
        {...props}
        steps={[
          {
            id: 'a',
            name: 'A',
            title: 'A',
            link: { href: 'https://example.com', label: 'Research', externalLabel: '(new tab)' },
            actions: <button type="button">Notes</button>,
          },
        ]}
      />,
    );
    expect(screen.getByRole('link', { name: 'Research (new tab)' })).toHaveAttribute(
      'target',
      '_blank',
    );
    expect(screen.getByRole('button', { name: 'Notes' })).toBeInTheDocument();
  });

  it('says why a read-only checkbox cannot change (WCAG 3.3.2)', () => {
    render(<ProcessGuide {...props} readOnlyReason="Only the owner edits" />);
    expect(screen.getByRole('checkbox', { name: 'Price' })).toHaveAccessibleDescription(
      'Only the owner edits',
    );
  });

  it('takes ref and native attributes, and renders on the server', () => {
    const ref = createRef<HTMLElement>();
    render(<ProcessGuide {...props} className="mt-2" data-testid="guide" ref={ref} steps={[]} />);
    expect(screen.getByTestId('guide')).toBe(ref.current);
    expect(ref.current).toHaveClass('@container', 'mt-2');
    expect(renderToStaticMarkup(<ProcessGuide {...props} statusLabels={statusLabels} />)).toContain(
      'data-status="skipped"',
    );
  });
});
