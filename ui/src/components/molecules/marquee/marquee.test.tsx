import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Marquee } from '@/components/molecules/marquee';

describe('Marquee', () => {
  it('reads the words once, in a named group (WCAG 1.3.1)', () => {
    render(<Marquee className="mt-2" items={['Design', 'Code']} label="What we do" />);
    const group = screen.getByRole('group', { name: 'What we do' });
    expect(group).toHaveClass('mt-2', 'flex');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(group.querySelectorAll('li')).toHaveLength(4);
  });

  it('stands still in one copy under reduced motion (WCAG 2.3.3)', () => {
    const { container } = render(<Marquee items={['Design']} label="What we do" />);
    expect(container.querySelector('.w-marquee')).toHaveClass('motion-reduce:min-w-0');
    expect(container.querySelector('ul[aria-hidden="true"]')).toHaveClass('motion-reduce:hidden');
    expect(screen.getByRole('button')).toHaveClass('motion-reduce:hidden');
  });

  it('stops and moves again with its button (WCAG 2.2.2)', async () => {
    const { container } = render(<Marquee items={['Design']} label="What we do" />);
    const track = container.querySelector('.w-marquee');
    expect(track).not.toHaveClass('[animation-play-state:paused]');
    await userEvent.click(screen.getByRole('button', { name: 'Pause the moving text' }));
    expect(track).toHaveClass('[animation-play-state:paused]');
    await userEvent.click(screen.getByRole('button', { name: 'Play the moving text' }));
    expect(track).not.toHaveClass('[animation-play-state:paused]');
  });

  it('stops from the keyboard, with its own names (WCAG 2.1.1)', async () => {
    render(<Marquee items={['Design']} label="Temas" pauseLabel="Pausar" playLabel="Mover" />);
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Pausar' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Mover' })).toHaveFocus();
  });
});
