import type { Meta, StoryObj } from '@storybook/react-vite';
import { authCopy } from '@/components/auth-example';
import { fireEvent } from 'storybook/test';
import { SignInForm } from '@/components/organisms/sign-in-form';

const copy = authCopy.en;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/SignInForm',
  component: SignInForm,
  tags: ['beta'],
  args: { labels: copy.signIn, onSubmit: () => undefined },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SignInForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithMore: Story = {
  tags: ['!dev'],
  args: { onCreateAccount: () => undefined, onForgotPassword: () => undefined },
};
export const WithProviders: Story = {
  tags: ['!dev'],
  args: {
    providers: ['google', 'github', 'linkedin'],
    socialLabels: copy.social,
    onProvider: () => undefined,
  },
};
export const Invalid: Story = {
  tags: ['!dev'],
  parameters: { docs: { story: { autoplay: true } } },
  play: ({ canvas }) => {
    fireEvent.change(canvas.getByLabelText(/^Email/), { target: { value: 'ana' } });
    fireEvent.change(canvas.getByLabelText(/^Password/), { target: { value: 'secret' } });
    fireEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
  },
};
export const Pending: Story = {
  tags: ['!dev'],
  args: { pending: true, defaultEmail: 'ana@example.com' },
};
