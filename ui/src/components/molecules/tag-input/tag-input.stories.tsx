import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { TagInput } from '@/components/molecules/tag-input';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Molecules/TagInput',
  component: TagInput,
  tags: ['beta'],
  args: {
    'aria-label': 'Topics',
    value: ['Finance', 'Design'],
    placeholder: 'Add a topic',
    removeLabel: (tag: string) => `Remove ${tag}`,
    onValueChange: () => undefined,
  },
  render: function Controlled(args) {
    const [value, setValue] = useState(args.value);
    return <TagInput {...args} onValueChange={setValue} value={value} />;
  },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TagInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Empty: Story = {
  tags: ['!dev'],
  args: { value: [] },
};
export const WithSuggestions: Story = {
  tags: ['!dev'],
  args: { suggestions: ['Finance', 'Sales', 'Support'] },
};
export const Full: Story = {
  tags: ['!dev'],
  args: { max: 2, limitText: 'Two at most' },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['textbox'] } },
};
export const Invalid: Story = {
  tags: ['!dev'],
  args: { invalid: true },
};
export const LongText: Story = {
  tags: ['!dev'],
  args: { value: ['Finance', 'Design', 'Customer support', 'Recruitment', 'Search engines'] },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
