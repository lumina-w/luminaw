import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '@/components/molecules/field';
import { SearchField } from '@/components/molecules/search-field';

describe('SearchField', () => {
  it('shows the shortcut while empty and the clear button once there is text', async () => {
    const onValueChange = vi.fn();
    const onClear = vi.fn();
    const ref = createRef<HTMLInputElement>();
    render(
      <SearchField
        aria-label="Search"
        onClear={onClear}
        onValueChange={onValueChange}
        ref={ref}
        shortcut="/"
      />,
    );
    const input = screen.getByRole('searchbox', { name: 'Search' });
    expect(ref.current).toBe(input);
    expect(screen.getByText('/')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
    await userEvent.type(input, 'ana');
    expect(onValueChange).toHaveBeenLastCalledWith('ana');
    expect(screen.queryByText('/')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
    expect(onClear).toHaveBeenCalledOnce();
    expect(onValueChange).toHaveBeenLastCalledWith('');
  });

  it('searches with Enter and empties with Escape (WCAG 2.1.1)', async () => {
    const onSearch = vi.fn();
    const onClear = vi.fn();
    render(
      <SearchField aria-label="Search" defaultValue="ana" onClear={onClear} onSearch={onSearch} />,
    );
    const input = screen.getByRole('searchbox');
    await userEvent.click(input);
    await userEvent.keyboard('{Enter}');
    expect(onSearch).toHaveBeenCalledWith('ana');
    await userEvent.keyboard('{Escape}');
    expect(input).toHaveValue('');
    await userEvent.keyboard('{Escape}');
    expect(onClear).toHaveBeenCalledOnce();
  });

  it('leaves the key to the product when it handles it, and waits for a composition', () => {
    const onSearch = vi.fn();
    const { rerender } = render(
      <SearchField
        aria-label="Search"
        onKeyDown={(event) => event.preventDefault()}
        onSearch={onSearch}
      />,
    );
    fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Enter' });
    rerender(<SearchField aria-label="Search" onSearch={onSearch} />);
    fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Enter', isComposing: true });
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('follows the text of the product and calls a function ref', () => {
    const onChange = vi.fn();
    const ref = vi.fn();
    render(<SearchField aria-label="Search" onChange={onChange} ref={ref} value="a" />);
    const input = screen.getByRole('searchbox');
    expect(ref).toHaveBeenCalledWith(input);
    fireEvent.change(input, { target: { value: 'ab' } });
    expect(onChange).toHaveBeenCalledOnce();
    expect(input).toHaveValue('a');
  });

  it('takes its name and its error from Field (WCAG 3.3.2)', () => {
    render(
      <Field error="Too short" label="Clients">
        {(control) => <SearchField {...control} />}
      </Field>,
    );
    const input = screen.getByRole('searchbox', { name: 'Clients' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Too short');
  });

  it('cannot be emptied while read only or disabled, and says why (WCAG 4.1.2)', () => {
    const { rerender } = render(<SearchField aria-label="Search" defaultValue="ana" readOnly />);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(
      <SearchField
        aria-label="Search"
        defaultValue="ana"
        disabled
        disabledReason="No clients yet"
      />,
    );
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('searchbox')).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('searchbox')).toHaveAccessibleDescription('No clients yet');
  });
});
