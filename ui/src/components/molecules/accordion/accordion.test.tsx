import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Accordion } from '@/components/molecules/accordion';

const items = [
  { id: 'a', summary: 'Alpha', content: 'Body A' },
  { id: 'b', summary: 'Beta', content: 'Body B', disabled: true, disabledReason: 'Not yet' },
  { id: 'c', summary: 'Gamma', content: 'Body C', meta: '2' },
];
const button = (name: RegExp) => screen.getByRole('button', { name });

describe('Accordion', () => {
  it('opens one item at a time (WCAG 4.1.2)', async () => {
    const onValueChange = vi.fn();
    render(
      <Accordion
        className="mt-2"
        data-testid="list"
        defaultValue="a"
        items={items}
        onValueChange={onValueChange}
      />,
    );
    expect(screen.getByTestId('list')).toHaveClass('mt-2');
    expect(button(/Alpha/)).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(button(/Gamma/));
    expect(button(/Alpha/)).toHaveAttribute('aria-expanded', 'false');
    expect(button(/Gamma/)).toHaveAttribute('aria-expanded', 'true');
    expect(onValueChange).toHaveBeenLastCalledWith(['c']);
    await userEvent.click(button(/Gamma/));
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });

  it('keeps several open with multiple, in the order they were opened', async () => {
    const onValueChange = vi.fn();
    render(<Accordion defaultValue={['c']} items={items} multiple onValueChange={onValueChange} />);
    await userEvent.click(button(/Alpha/));
    expect(onValueChange).toHaveBeenLastCalledWith(['c', 'a']);
    await userEvent.click(button(/Gamma/));
    expect(onValueChange).toHaveBeenLastCalledWith(['a']);
  });

  it('follows the state of the product', async () => {
    render(<Accordion items={items} value="c" />);
    await userEvent.click(button(/Alpha/));
    expect(button(/Alpha/)).toHaveAttribute('aria-expanded', 'false');
    expect(button(/Gamma/)).toHaveAttribute('aria-expanded', 'true');
  });

  it('moves between the buttons with the arrows, Home and End (WCAG 2.1.1)', async () => {
    render(<Accordion headingLevel={3} indicator="plus" items={items} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    expect(button(/Beta/)).toHaveFocus();
    expect(button(/Beta/)).toHaveAccessibleDescription('Not yet');
    await userEvent.keyboard('{End}');
    expect(button(/Gamma/)).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(button(/Alpha/)).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}{Home}x');
    expect(button(/Alpha/)).toHaveFocus();
  });
});
