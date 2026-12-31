import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@/components/atoms/button';
import {
  SchemaForm,
  type SchemaField,
  type SchemaFormProps,
} from '@/components/organisms/schema-form';

/** Keeps the values of the example, as the product would. */
function Example({ values: initial, ...props }: SchemaFormProps) {
  const [values, setValues] = useState(initial);
  return <SchemaForm {...props} values={values} onChange={setValues} />;
}

const labels = { open: 'Choose date', previousMonth: 'Previous month', nextMonth: 'Next month' };
const timeLabels = { hour: 'Hour', minute: 'Minutes' };

const prospect: SchemaField[] = [
  { name: 'name', label: 'Name', kind: 'text', required: true },
  { name: 'email', label: 'Email', kind: 'email', placeholder: 'name@example.com' },
  {
    name: 'stage',
    label: 'Stage',
    kind: 'select',
    emptyText: 'No stages',
    placeholder: 'Choose a stage',
    options: [
      { value: 'new', label: 'New' },
      { value: 'talking', label: 'In conversation' },
    ],
  },
  { name: 'next', label: 'Next contact', kind: 'date', locale: 'en-US', labels },
  { name: 'value', label: 'Estimated value', kind: 'money', currency: 'COP', locale: 'es-CO' },
  {
    name: 'niches',
    label: 'Niches',
    kind: 'tags',
    max: 3,
    limitText: 'Three at most.',
    removeLabel: (tag) => `Remove ${tag}`,
  },
  { name: 'notes', label: 'Notes', kind: 'textarea', wide: true },
  {
    name: 'consent',
    label: 'Consent',
    kind: 'checkbox',
    text: 'Agreed to be contacted',
    wide: true,
  },
];

const direction: SchemaField = {
  name: 'direction',
  label: 'Direction',
  kind: 'radio',
  inline: true,
  required: true,
  options: [
    { value: 'out', label: 'I wrote' },
    { value: 'in', label: 'They wrote' },
  ],
};
const when: SchemaField = {
  name: 'when',
  label: 'When',
  kind: 'datetime',
  locale: 'en-US',
  labels,
  timeLabels,
  placeholder: 'Choose a date',
  helper: 'Colombia time',
};
const face: SchemaField = {
  name: 'face',
  label: 'Face of the machine',
  kind: 'radio',
  helper: 'Who appears in the videos.',
  options: [
    { value: 'creator', label: 'A creator' },
    { value: 'me', label: 'Me' },
    { value: 'avatar', label: 'An avatar' },
  ],
};
const callAt: SchemaField = {
  name: 'at',
  label: 'Call at',
  kind: 'time',
  locale: 'en-US',
  timeLabels,
  helper: 'Colombia time',
};
const summary: SchemaField = { name: 'summary', label: 'Summary', kind: 'textarea' };

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/SchemaForm',
  component: SchemaForm,
  tags: ['beta'],
  args: {
    title: 'New prospect',
    fields: prospect,
    values: { niches: ['Savings'] },
    optionalText: 'Optional',
    submitLabel: 'Save prospect',
    cancel: <Button variant="ghost">Cancel</Button>,
    onChange: () => {},
    onSubmit: () => {},
  },
  render: (args) => (
    <div className="w-full max-w-2xl">
      <Example {...args} />
    </div>
  ),
} satisfies Meta<typeof SchemaForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const TwoColumns: Story = { tags: ['!dev'], args: { columns: 2 } };
export const Radio: Story = {
  tags: ['!dev'],
  args: { title: 'New machine', fields: [face], values: { face: 'me' }, submitLabel: 'Create' },
};
export const RadioInline: Story = {
  tags: ['!dev'],
  args: {
    title: 'Log a touch',
    fields: [direction, summary],
    values: { direction: 'out' },
    submitLabel: 'Log touch',
  },
};
export const DateAndTime: Story = {
  tags: ['!dev'],
  args: {
    title: 'Schedule a call',
    fields: [when],
    values: { when: '2026-12-15T14:30' },
    submitLabel: 'Schedule',
  },
};
export const Time: Story = {
  tags: ['!dev'],
  args: {
    title: 'Daily call',
    fields: [callAt],
    values: { at: '09:00' },
    submitLabel: 'Save time',
  },
};
export const Errors: Story = {
  tags: ['!dev'],
  args: {
    title: 'Log a touch',
    fields: [direction, when, summary],
    values: {},
    errors: { direction: 'Choose who wrote.', when: 'Choose a date.', summary: 'Write a line.' },
    submitLabel: 'Log touch',
  },
};
export const Pending: Story = {
  tags: ['!dev'],
  args: {
    title: 'Log a touch',
    fields: [summary],
    values: { summary: 'Sent the demo' },
    pending: true,
    pendingLabel: 'Saving the touch',
    submitLabel: 'Log touch',
  },
};
export const Phone: Story = {
  tags: ['!dev'],
  args: {
    title: 'Log a touch',
    fields: [direction, when, summary],
    values: { direction: 'in' },
    submitLabel: 'Log touch',
  },
  render: (args) => (
    <div className="w-72">
      <Example {...args} />
    </div>
  ),
};
