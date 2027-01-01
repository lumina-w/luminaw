import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '@/components/atoms/link';
import { Text } from '@/components/atoms/text';
import { PageHeader } from '@/components/organisms/page-header';
import { Prose } from '@/components/organisms/prose';
import { deviceFrame } from '@/foundations/desktop-frame';
import { LegalPage } from '@/components/templates/legal-page';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/LegalPage',
  component: LegalPage,
  tags: ['beta'],
  args: {
    header: (
      <PageHeader
        title="Privacy policy"
        meta={
          <Text variant="caption" tone="secondary">
            Updated on 9 December 2026
          </Text>
        }
      />
    ),
    children: (
      <Prose>
        <h2>What we keep</h2>
        <p>Only the email and the name you write when you create your account.</p>
        <h2>For how long</h2>
        <p>Until you close your account. Then we delete both within 30 days.</p>
      </Prose>
    ),
  },
  argTypes: {
    children: { control: false },
    footer: { control: false },
    header: { control: false },
  },
  decorators: [
    deviceFrame('relative w-full max-w-sm translate-x-0 p-4', { className: 'p-8', height: 'auto' }),
  ],
} satisfies Meta<typeof LegalPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithContact: Story = {
  tags: ['!dev'],
  args: { footer: <Link href="#contact">Ask about your data</Link> },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { footer: <Link href="#contact">Ask about your data</Link> },
};
