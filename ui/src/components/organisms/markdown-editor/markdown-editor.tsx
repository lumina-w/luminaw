'use client';

import {
  Bold,
  Code,
  Eye,
  Heading2,
  Heading3,
  Italic,
  Link,
  List,
  ListOrdered,
  type LucideIcon,
  Pencil,
  Quote,
} from 'lucide-react';
import { type ComponentProps, type ReactNode, useRef, useState } from 'react';
import { IconButton } from '@/components/atoms/icon-button';
import { Textarea } from '@/components/atoms/textarea';
import { Tabs } from '@/components/molecules/tabs/tabs';
import { cn } from '@/lib/cn';

export type MarkdownAction =
  'bold' | 'italic' | 'heading' | 'subheading' | 'link' | 'bullets' | 'numbers' | 'quote' | 'code';

export interface MarkdownEdit {
  /** The whole text after the edit. */
  text: string;
  /** Where the selection starts. */
  start: number;
  /** Where the selection ends. */
  end: number;
}

const wraps: Partial<Record<MarkdownAction, [string, string]>> = {
  bold: ['**', '**'],
  italic: ['_', '_'],
  link: ['[', '](https://)'],
  code: ['`', '`'],
};
const prefixes: Partial<Record<MarkdownAction, string>> = {
  heading: '## ',
  subheading: '### ',
  bullets: '- ',
  numbers: '1. ',
  quote: '> ',
};

/** Applies a toolbar action to the selection of a markdown text. */
export function applyMarkdown(
  text: string,
  start: number,
  end: number,
  action: MarkdownAction,
): MarkdownEdit {
  const selected = text.slice(start, end);
  if (action === 'code' && selected.includes('\n')) {
    const block = `\`\`\`\n${selected}\n\`\`\``;
    return {
      text: text.slice(0, start) + block + text.slice(end),
      start: start + 4,
      end: start + 4 + selected.length,
    };
  }
  const wrap = wraps[action];
  if (wrap) {
    const [open, close] = wrap;
    return {
      text: text.slice(0, start) + open + selected + close + text.slice(end),
      start: start + open.length,
      end: end + open.length,
    };
  }
  const prefix = prefixes[action] ?? '';
  const lineStart = text.lastIndexOf('\n', start - 1) + 1;
  const lines = text.slice(lineStart, end).split('\n');
  const changed = lines
    .map((line, index) => (action === 'numbers' ? `${index + 1}. ${line}` : `${prefix}${line}`))
    .join('\n');
  return {
    text: text.slice(0, lineStart) + changed + text.slice(end),
    start: start + (action === 'numbers' ? 3 : prefix.length),
    end: lineStart + changed.length,
  };
}

const toolbar: { action: MarkdownAction; icon: LucideIcon }[] = [
  { action: 'heading', icon: Heading2 },
  { action: 'subheading', icon: Heading3 },
  { action: 'bold', icon: Bold },
  { action: 'italic', icon: Italic },
  { action: 'link', icon: Link },
  { action: 'bullets', icon: List },
  { action: 'numbers', icon: ListOrdered },
  { action: 'quote', icon: Quote },
  { action: 'code', icon: Code },
];

export interface MarkdownEditorLabels {
  /** Names the field ("Article body"). */
  field: string;
  /** Names the group of buttons ("Formatting"). */
  toolbar: string;
  /** Names the tabs ("Editor"). */
  tabs: string;
  /** The tab to write ("Write"). */
  write: string;
  /** The tab to read ("Preview"). */
  preview: string;
  /** One name per toolbar action ("Bold"). */
  actions: Record<MarkdownAction, string>;
}

export interface MarkdownEditorProps extends Omit<
  ComponentProps<'div'>,
  'aria-describedby' | 'children' | 'id' | 'placeholder'
> {
  /** The help or the error of the field; Field gives it. */
  'aria-describedby'?: string;
  /** The id of the field; Field gives it. */
  id?: string;
  /** Whether what was written is wrong. */
  invalid?: boolean;
  /** Every text of the editor, in the language of the product. */
  labels: MarkdownEditorLabels;
  /** Called with the whole text. */
  onValueChange: (value: string) => void;
  /** An example inside the empty field. */
  placeholder?: string;
  /** What shows in the preview with no text. */
  previewEmpty?: ReactNode;
  /** Draws the text, with the library of the product. */
  renderPreview: (value: string) => ReactNode;
  /** How many lines are in view. */
  rows?: number;
  /** The text in Markdown. */
  value: string;
}

/** A markdown field with a formatting toolbar and a preview tab. */
export function MarkdownEditor({
  value,
  onValueChange,
  labels,
  renderPreview,
  previewEmpty,
  placeholder,
  id,
  invalid,
  'aria-describedby': describedBy,
  rows = 12,
  className,
  ...props
}: MarkdownEditorProps) {
  const [tab, setTab] = useState('write');
  const wrapRef = useRef<HTMLDivElement>(null);

  function run(action: MarkdownAction) {
    const field = wrapRef.current?.querySelector('textarea');
    if (!field) return;
    const edit = applyMarkdown(value, field.selectionStart, field.selectionEnd, action);
    onValueChange(edit.text);
    window.requestAnimationFrame(() => {
      field.focus();
      field.setSelectionRange(edit.start, edit.end);
    });
  }

  return (
    <div {...props} className={cn('min-w-0', className)}>
      <Tabs
        label={labels.tabs}
        value={tab}
        onValueChange={setTab}
        items={[
          {
            value: 'write',
            label: labels.write,
            icon: Pencil,
            content: (
              <div
                className="grid min-w-0 rounded-(--w-radius-control) border border-border bg-input"
                ref={wrapRef}
              >
                <div
                  role="group"
                  aria-label={labels.toolbar}
                  className="flex flex-wrap gap-(--w-gap-3xs) border-b border-border p-(--w-inset-2xs)"
                >
                  {toolbar.map((tool) => (
                    <IconButton
                      key={tool.action}
                      icon={tool.icon}
                      aria-label={labels.actions[tool.action]}
                      onClick={() => run(tool.action)}
                    />
                  ))}
                </div>
                <Textarea
                  id={id}
                  aria-label={labels.field}
                  aria-describedby={describedBy}
                  invalid={invalid}
                  placeholder={placeholder}
                  rows={rows}
                  value={value}
                  className="rounded-t-none border-0 font-mono text-(length:--w-font-code-size) leading-(--w-font-code-line-height)"
                  onChange={(event) => onValueChange(event.target.value)}
                />
              </div>
            ),
          },
          {
            value: 'preview',
            label: labels.preview,
            icon: Eye,
            content: (
              <div className="min-h-(--w-size-editor-preview) overflow-x-auto rounded-(--w-radius-control) border border-border p-(--w-inset-xl)">
                {value.trim() === '' ? previewEmpty : renderPreview(value)}
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
