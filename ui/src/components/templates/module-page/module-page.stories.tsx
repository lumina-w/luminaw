import type { Meta, StoryObj } from '@storybook/react-vite';
import { Briefcase, Plus, Users } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Link } from '@/components/atoms/link';
import { Notice } from '@/components/molecules/notice';
import { Row } from '@/components/molecules/row';
import { SectionCard } from '@/components/molecules/section-card';
import { Tabs } from '@/components/molecules/tabs';
import { PageHeader } from '@/components/organisms/page-header';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ModulePage } from '@/components/templates/module-page';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/ModulePage',
  component: ModulePage,
  tags: ['beta'],
  args: {
    header: (
      <PageHeader
        title="Sales"
        description="From the first call to the contract."
        actions={<Button icon={Plus}>New sale</Button>}
      />
    ),
    children: (
      <Tabs
        label="Parts of sales"
        items={[
          {
            value: 'open',
            label: 'Open',
            icon: Briefcase,
            content: (
              <SectionCard title="Open sales">
                <Row label="La Espiga">Proposal sent</Row>
                <Row label="El Faro">First call</Row>
              </SectionCard>
            ),
          },
          {
            value: 'clients',
            label: 'Clients',
            icon: Users,
            content: (
              <SectionCard title="Clients">
                <Row label="El Roble">Since 2025</Row>
              </SectionCard>
            ),
          },
        ]}
      />
    ),
  },
  argTypes: {
    children: { control: false },
    footer: { control: false },
    header: { control: false },
    notices: { control: false },
  },
  decorators: [
    deviceFrame('relative w-full max-w-sm translate-x-0 p-4', { className: 'p-8', height: 'auto' }),
  ],
} satisfies Meta<typeof ModulePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Alone: Story = {
  tags: ['!dev'],
  args: {
    header: undefined,
    children: (
      <SectionCard title="Open sales">
        <Row label="La Espiga">Proposal sent</Row>
      </SectionCard>
    ),
  },
};
export const WithNotice: Story = {
  tags: ['!dev'],
  args: { notices: <Notice tone="warning">Two calls are late since yesterday.</Notice> },
};
export const WithHelp: Story = {
  tags: ['!dev'],
  args: { footer: <Link href="#help">How sales work</Link> },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    notices: <Notice tone="warning">Two calls are late since yesterday.</Notice>,
    footer: <Link href="#help">How sales work</Link>,
  },
};
