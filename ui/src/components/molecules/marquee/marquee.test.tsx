import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Marquee } from '@/components/molecules/marquee';

describe('Marquee', () => {
  it('reads the words once, in a named group (WCAG 1.3.1)', () => {
    render(<Marquee className="mt-2" items={['Design', 'Code']} label="What we do" />);
    const group = screen.getByRole('group', { name: 'What we do' });
    expect(group).toHaveClass('mt-2', 'overflow-hidden');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(group.querySelectorAll('li')).toHaveLength(4);
  });

  it('stands still in one copy under reduced motion (WCAG 2.3.3)', () => {
    const { container } = render(<Marquee items={['Design']} label="What we do" />);
    expect(container.querySelector('.w-marquee')).toHaveClass('motion-reduce:min-w-0');
    expect(container.querySelector('ul[aria-hidden="true"]')).toHaveClass('motion-reduce:hidden');
  });
});
