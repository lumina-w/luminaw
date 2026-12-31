import type { Meta, StoryObj } from '@storybook/react-vite';
import { Save } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Input } from '@/components/atoms/input';
import { Field } from '@/components/molecules/field';
import { Form } from '@/components/organisms/form';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Form',
  component: Form,
  tags: ['beta'],
  args: {
    title: 'New client',
    description: 'You can add the rest later.',
    submitLabel: 'Save the client',
    submitIcon: Save,
    children: (
      <>
        <Field label="Name" placeholder="La Espiga" required>
          {(control) => <Input {...control} name="name" />}
        </Field>
        <Field label="City" placeholder="Medellín">
          {(control) => <Input {...control} name="city" />}
        </Field>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OnlyFields: Story = {
  tags: ['!dev'],
  args: { title: undefined, description: undefined },
};
export const WithCancel: Story = {
  tags: ['!dev'],
  args: { cancel: <Button variant="ghost">Cancel</Button> },
};
export const Pending: Story = { tags: ['!dev'], args: { pending: true, pendingLabel: 'Saving' } };
