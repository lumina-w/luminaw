import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { TagInput, type TagInputProps } from '@/components/molecules/tag-input';

function setup({ value = [], ...props }: Partial<TagInputProps> = {}) {
  const onValueChange = vi.fn();
  function Controlled() {
    const [tags, setTags] = useState<readonly string[]>(value);
    return (
      <TagInput
        aria-label="Topics"
        removeLabel={(tag) => `Remove ${tag}`}
        {...props}
        onValueChange={(next) => {
          onValueChange(next);
          setTags(next);
        }}
        value={tags}
      />
    );
  }
  render(<Controlled />);
  return {
    input: screen.getByRole<HTMLInputElement>('textbox', { name: 'Topics' }),
    onValueChange,
  };
}

describe('TagInput', () => {
  it('adds with Enter, with a comma and on leaving (WCAG 2.1.1)', async () => {
    const { input, onValueChange } = setup({ className: 'mt-2', name: 'topics' });
    expect(document.querySelector('[data-tag-input]')).toHaveClass('mt-2');
    expect(input).toHaveAttribute('name', 'topics');
    await userEvent.type(input, 'Finance{Enter}Design,Sales');
    await userEvent.tab();
    expect(onValueChange).toHaveBeenLastCalledWith(['Finance', 'Design', 'Sales']);
    expect(input).toHaveValue('');
  });

  it('does not repeat a tag or add an empty one', async () => {
    const { input, onValueChange } = setup({ value: ['Finance'] });
    await userEvent.type(input, 'finance{Enter}  {Enter}');
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: 'Des' } });
    fireEvent.keyDown(input, { isComposing: true, key: 'Enter' });
    expect(input).toHaveValue('Des');
  });

  it('takes out the last with Backspace and any with its button (WCAG 4.1.2)', async () => {
    const { input, onValueChange } = setup({ value: ['Finance', 'Design', 'Sales'] });
    await userEvent.click(screen.getByRole('button', { name: 'Remove Finance' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['Design', 'Sales']);
    await userEvent.type(input, 'a{Backspace}{Backspace}');
    expect(onValueChange).toHaveBeenLastCalledWith(['Design']);
    await userEvent.type(input, '{Backspace}{Backspace}');
    expect(onValueChange).toHaveBeenCalledTimes(3);
  });

  it('says that no more tags fit (WCAG 3.3.2)', () => {
    const { input } = setup({
      limitText: 'Two at most',
      max: 2,
      placeholder: 'Add one',
      value: ['Finance', 'Design'],
    });
    expect(input).toHaveAttribute('readonly');
    expect(input).not.toHaveAttribute('placeholder');
    expect(input).toHaveAccessibleDescription('Two at most');
  });

  it('offers the tags that are not there yet', () => {
    const { input } = setup({
      id: 'topics',
      suggestions: ['finance', 'Sales'],
      value: ['Finance'],
    });
    expect(input).toHaveAttribute('list', 'topics-suggestions');
    expect(Array.from(document.querySelectorAll('option'), (option) => option.value)).toEqual([
      'Sales',
    ]);
  });

  it('marks a wrong value and keeps its own description (WCAG 3.3.1)', () => {
    const { input } = setup({ 'aria-describedby': 'help', invalid: true });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'help');
  });
});
