import type { Meta, StoryObj } from '@storybook/react-vite';
import luminaWIcon from '@/brands/lumina-w/generated/icon-192.png';
import { Link } from '@/components/atoms/link';
import { Text } from '@/components/atoms/text';
import { authCopy } from '@/components/auth-example';
import { Logo } from '@/components/molecules/logo';
import { CodeVerification } from '@/components/organisms/code-verification';
import { SignInForm } from '@/components/organisms/sign-in-form';
import { deviceFrame } from '@/foundations/desktop-frame';
import { AuthPanel } from '@/components/templates/auth-panel';

const copy = authCopy.en;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/AuthPanel',
  component: AuthPanel,
  tags: ['beta'],
  args: {
    title: copy.titles.signIn,
    description: copy.descriptions.signIn,
    header: <Logo brand="lumina-w" src={luminaWIcon} />,
    children: <SignInForm labels={copy.signIn} onSubmit={() => undefined} />,
  },
  argTypes: {
    children: { control: false },
    footer: { control: false },
    header: { control: false },
  },
  decorators: [
    deviceFrame('grid w-full max-w-lg justify-items-center p-4', {
      className: 'grid min-h-full place-items-center p-8',
    }),
  ],
} satisfies Meta<typeof AuthPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Compact: Story = {
  tags: ['!dev'],
  args: {
    width: 'compact',
    title: copy.titles.twoFactor,
    description: copy.descriptions.twoFactor,
    children: <CodeVerification labels={copy.twoFactor} onSubmit={() => undefined} />,
  },
};
export const WithFooter: Story = {
  tags: ['!dev'],
  args: {
    footer: (
      <Text variant="caption" tone="secondary">
        Do you need help? <Link href="#contact">Write to us</Link>
      </Text>
    ),
  },
};
export const FormOnly: Story = {
  tags: ['!dev'],
  args: { header: undefined, description: undefined },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const DesktopCompact: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    width: 'compact',
    title: copy.titles.twoFactor,
    description: copy.descriptions.twoFactor,
    children: <CodeVerification labels={copy.twoFactor} onSubmit={() => undefined} />,
  },
};
