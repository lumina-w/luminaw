import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Text } from '@/components/atoms/text';
import type { MarkdownEditorProps } from '@/components/organisms/markdown-editor';
import { Prose } from '@/components/organisms/prose';
import { deviceFrame } from '@/foundations/desktop-frame';
import { MarkdownEditor } from '@/components/organisms/markdown-editor';

function Demo(args: MarkdownEditorProps) {
  const [value, setValue] = useState(args.value);
  return <MarkdownEditor {...args} value={value} onValueChange={setValue} />;
}

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/MarkdownEditor',
  component: MarkdownEditor,
  tags: ['beta'],
  args: {
    labels: {
      field: 'Text of the article',
      toolbar: 'Format',
      tabs: 'Editor',
      write: 'Write',
      preview: 'Preview',
      actions: {
        heading: 'Heading',
        subheading: 'Subheading',
        bold: 'Bold',
        italic: 'Italic',
        link: 'Link',
        bullets: 'List',
        numbers: 'Numbered list',
        quote: 'Quote',
        code: 'Code',
      },
    },
    value: 'Each client has its **own menu**.',
    onValueChange: () => undefined,
    renderPreview: () => (
      <Prose>
        <p>
          Each client has its <strong>own menu</strong>.
        </p>
      </Prose>
    ),
    previewEmpty: <Text tone="secondary">Nothing to show yet.</Text>,
    rows: 5,
  },
  render: (args) => <Demo {...args} />,
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'max-w-2xl p-8', height: 'auto' })],
} satisfies Meta<typeof MarkdownEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Preview: Story = {
  tags: ['!dev'],
  parameters: { docs: { story: { autoplay: true } } },
  play: ({ canvas }) => canvas.getByRole('tab', { name: 'Preview' }).click(),
};
export const EmptyPreview: Story = {
  tags: ['!dev'],
  args: { value: '' },
  parameters: { docs: { story: { autoplay: true } } },
  play: ({ canvas }) => canvas.getByRole('tab', { name: 'Preview' }).click(),
};
export const Empty: Story = {
  tags: ['!dev'],
  args: { value: '', placeholder: 'Write the article' },
};
export const Invalid: Story = { tags: ['!dev'], args: { invalid: true, value: '' } };
export const Tall: Story = { tags: ['!dev'], args: { rows: 12 } };
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[role="group"] button:first-child'] } },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
