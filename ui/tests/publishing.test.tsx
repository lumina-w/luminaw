import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Invitation, MarkdownEditor, applyMarkdown } from '@/.';

describe('Prose and MarkdownEditor', () => {
  it('applies markdown actions to the selection', () => {
    expect(applyMarkdown('a word', 2, 6, 'bold')).toEqual({ text: 'a **word**', start: 4, end: 8 });
    expect(applyMarkdown('one\ntwo', 0, 7, 'numbers').text).toBe('1. one\n2. two');
    expect(applyMarkdown('one\ntwo', 4, 7, 'bullets').text).toBe('one\n- two');
    expect(applyMarkdown('x', 0, 1, 'heading').text).toBe('## x');
    expect(applyMarkdown('a\nb', 0, 3, 'code').text).toBe('```\na\nb\n```');
    expect(applyMarkdown('site', 0, 4, 'link').text).toBe('[site](https://)');
  });

  it('formats from the toolbar and previews', () => {
    const onValueChange = vi.fn();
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
    expect(screen.getByRole('toolbar', { name: 'Formatting' })).toBeInTheDocument();
  });
});

describe('Newsletter, ContactBand and Invitation', () => {
  it('shows the invitation or why it cannot be used', () => {
    const { rerender } = render(
      <Invitation
        status="valid"
        title="Ana invited you"
        inviter={{ name: 'Ana' }}
        facts={[{ id: 'r', label: 'Role', value: 'Sales' }]}
      >
        <form aria-label="Accept" />
      </Invitation>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Ana invited you' })).toBeInTheDocument();
    expect(screen.getByText('Sales')).toBeInTheDocument();
    rerender(
      <Invitation status="expired" title="Invite" unavailable={{ title: 'Expired' }}>
        <form aria-label="Accept" />
      </Invitation>,
    );
    expect(screen.getByRole('heading', { name: 'Expired' })).toBeInTheDocument();
    expect(screen.queryByRole('form', { name: 'Accept' })).toBeNull();
  });
});
