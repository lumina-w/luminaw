import type { Meta, StoryObj } from '@storybook/react-vite';
import { authCopy } from '@/components/auth-example';
import { fireEvent } from 'storybook/test';
import { SignUpForm } from '@/components/organisms/sign-up-form';

const copy = authCopy.en;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/SignUpForm',
  component: SignUpForm,
  tags: ['beta'],
  args: { labels: copy.signUp, onSubmit: () => undefined, terms: copy.terms },
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SignUpForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoTerms: Story = { tags: ['!dev'], args: { terms: undefined } };
export const WithSignIn: Story = { tags: ['!dev'], args: { onSignIn: () => undefined } };
export const WithProviders: Story = {
  tags: ['!dev'],
  args: { providers: ['google', 'github'], socialLabels: copy.social, onProvider: () => undefined },
};
export const Invalid: Story = {
  tags: ['!dev'],
  parameters: { docs: { story: { autoplay: true } } },
  args: { terms: undefined },
  play: ({ canvas }) => {
    fireEvent.change(canvas.getByLabelText(/^Full name/), { target: { value: 'Ana Torres' } });
    fireEvent.change(canvas.getByLabelText(/^Email/), { target: { value: 'ana' } });
    fireEvent.change(canvas.getByLabelText(/^Password/), { target: { value: 'short' } });
    fireEvent.change(canvas.getByLabelText(/^Repeat/), { target: { value: 'other' } });
    fireEvent.click(canvas.getByRole('button', { name: 'Create account' }));
  },
};
export const Pending: Story = { tags: ['!dev'], args: { pending: true } };
