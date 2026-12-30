import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@/components/atoms/text';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Atoms/Text',
  component: Text,
  tags: ['beta'],
  args: { children: 'We build software for growing teams.' },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Display: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="display-2xl">Display 2xl</Text>
      <Text variant="display-xl">Display xl</Text>
      <Text variant="display-lg">Display lg</Text>
      <Text variant="display-md">Display md</Text>
      <Text variant="display-sm">Display sm</Text>
    </div>
  ),
};
export const Headings: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="heading-xl">Heading xl</Text>
      <Text variant="heading-lg">Heading lg</Text>
      <Text variant="heading-md">Heading md</Text>
      <Text variant="heading-sm">Heading sm</Text>
      <Text variant="heading-xs">Heading xs</Text>
    </div>
  ),
};
export const Body: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="lead">Lead</Text>
      <Text variant="body-lg">Body lg</Text>
      <Text variant="body-md">Body md</Text>
      <Text variant="body-sm">Body sm</Text>
    </div>
  ),
};
export const Captions: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="caption">Caption</Text>
      <Text variant="caption-sm">Caption sm</Text>
      <Text variant="meta">Meta</Text>
    </div>
  ),
};
export const Labels: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="label-md">Label md</Text>
      <Text variant="label-sm">Label sm</Text>
      <Text variant="nav">Nav</Text>
      <Text variant="button">Button</Text>
      <Text variant="button-sm">Button sm</Text>
      <Text variant="chip">Chip</Text>
      <Text variant="status">Status</Text>
    </div>
  ),
};
export const Quotes: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="quote-lg">Quote lg</Text>
      <Text variant="quote-md">Quote md</Text>
      <Text variant="quote-sm">Quote sm</Text>
    </div>
  ),
};
export const Figures: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="stat-lg">Stat lg</Text>
      <Text variant="stat-md">Stat md</Text>
      <Text variant="stat-sm">Stat sm</Text>
      <Text variant="numeral">Numeral</Text>
      <Text variant="index">Index</Text>
    </div>
  ),
};
export const Codes: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-3">
      <Text variant="code">Code</Text>
      <Text variant="code-entry">Code entry</Text>
    </div>
  ),
};
export const Supporting: Story = {
  tags: ['!dev'],
  args: { tone: 'secondary' },
};
export const Accents: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-2">
      <Text tone="link">Link</Text>
      <Text tone="accent">Accent</Text>
    </div>
  ),
};
export const States: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="grid gap-2">
      <Text tone="success">Success</Text>
      <Text tone="warning">Warning</Text>
      <Text tone="danger">Danger</Text>
      <Text tone="info">Info</Text>
    </div>
  ),
};
export const Inverse: Story = {
  tags: ['!dev'],
  args: { tone: 'inverse' },
  decorators: [
    (Story) => (
      <div className="bg-inverse p-4">
        <Story />
      </div>
    ),
  ],
};
export const OnAction: Story = {
  tags: ['!dev'],
  args: { tone: 'on-action' },
  decorators: [
    (Story) => (
      <div className="bg-action p-4">
        <Story />
      </div>
    ),
  ],
};
export const LongText: Story = {
  tags: ['!dev'],
  args: {
    children:
      'We build software for growing teams, from the first idea to the version their clients use every day.',
  },
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};
