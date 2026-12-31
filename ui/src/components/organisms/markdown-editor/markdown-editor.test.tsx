import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { applyMarkdown, MarkdownEditor } from '@/components/organisms/markdown-editor';

const labels = {
  field: 'Body',
  toolbar: 'Formatting',
  tabs: 'Editor',
  write: 'Write',
  preview: 'Preview',
  actions: {
    heading: 'Heading',
    subheading: 'Subheading',
    bold: 'Bold',
    italic: 'Italic',
    link: 'Link',
    bullets: 'Bullets',
    numbers: 'Numbers',
    quote: 'Quote',
    code: 'Code',
  },
};
const props = {
  labels,
  value: 'hi',
  onValueChange: () => undefined,
  renderPreview: (value: string) => <p>Preview of {value}</p>,
};

describe('MarkdownEditor', () => {
  it('applies markdown actions to the selection', () => {
    expect(applyMarkdown('a word', 2, 6, 'bold')).toEqual({ text: 'a **word**', start: 4, end: 8 });
    expect(applyMarkdown('one\ntwo', 0, 7, 'numbers').text).toBe('1. one\n2. two');
    expect(applyMarkdown('one\ntwo', 4, 7, 'bullets').text).toBe('one\n- two');
    expect(applyMarkdown('x', 0, 1, 'heading').text).toBe('## x');
    expect(applyMarkdown('a\nb', 0, 3, 'code').text).toBe('```\na\nb\n```');
    expect(applyMarkdown('site', 0, 4, 'link').text).toBe('[site](https://)');
  });

  it('formats what is selected from a named group of buttons (WCAG 1.3.1, 4.1.2)', () => {
    const onValueChange = vi.fn();
    render(
      <MarkdownEditor
        value="hi"
        onValueChange={onValueChange}
        labels={labels}
        renderPreview={(value) => <p>Preview of {value}</p>}
      />,
    );
    const field = screen.getByRole('textbox', { name: 'Body' }) as HTMLTextAreaElement;
    field.setSelectionRange(0, 2);
    fireEvent.click(screen.getByRole('button', { name: 'Italic' }));
    expect(onValueChange).toHaveBeenCalledWith('_hi_');
    fireEvent.change(field, { target: { value: 'new' } });
    expect(onValueChange).toHaveBeenLastCalledWith('new');
    expect(screen.getByRole('group', { name: 'Formatting' })).toBeInTheDocument();
  });

  it('gives the focus back with the same words selected (WCAG 2.1.1)', async () => {
    render(<MarkdownEditor {...props} value="**hi**" />);
    const field = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Body' });
    field.setSelectionRange(2, 4);
    fireEvent.click(screen.getByRole('button', { name: 'Italic' }));
    await vi.waitFor(() => expect(field).toHaveFocus());
    expect([field.selectionStart, field.selectionEnd]).toEqual([3, 5]);
  });

  it('shows the text drawn, or what goes with no text', () => {
    const { rerender } = render(<MarkdownEditor {...props} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Preview' }));
    expect(screen.getByText('Preview of hi')).toBeInTheDocument();
    rerender(<MarkdownEditor {...props} value=" " previewEmpty="Nothing" />);
    expect(screen.getByText('Nothing')).toBeInTheDocument();
  });

  it('takes ref and native attributes', () => {
    const ref = vi.fn();
    const { container } = render(
      <MarkdownEditor {...props} ref={ref} className="extra" data-testid="root" />,
    );
    expect(ref).toHaveBeenCalledWith(container.firstElementChild);
    expect(screen.getByTestId('root')).toHaveClass('extra');
  });
});
