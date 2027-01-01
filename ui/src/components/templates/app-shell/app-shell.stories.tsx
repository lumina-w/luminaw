import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import luminaWIcon from '@/brands/lumina-w/generated/icon-192.png';
import { Button } from '@/components/atoms/button';
import { Breadcrumbs } from '@/components/molecules/breadcrumbs';
import { Logo } from '@/components/molecules/logo';
import { Notice } from '@/components/molecules/notice';
import { Row } from '@/components/molecules/row';
import { SectionCard } from '@/components/molecules/section-card';
import { Navbar } from '@/components/organisms/navbar';
import { PageHeader } from '@/components/organisms/page-header';
import { Sidebar } from '@/components/organisms/sidebar';
import { ModulePage } from '@/components/templates/module-page';
import { deviceFrame } from '@/foundations/desktop-frame';
import { AppShell } from '@/components/templates/app-shell';

const brand = <Logo brand="lumina-w" product="App" src={luminaWIcon} href="#home" />;

const header = (
  <Navbar
    brand={brand}
    label="Pages"
    openLabel="Open the menu"
    closeLabel="Close the menu"
    links={[]}
    language={{ code: 'EN', language: 'English', lang: 'en', href: '#english' }}
    theme={{ value: 'light', label: 'Change the theme', onChange: () => undefined }}
  />
);

const sidebar = (
  <Sidebar
    label="Modules"
    collapseLabel="Fold the menu"
    expandLabel="Open the menu"
    home={{ href: '#home', label: 'Home', icon: 'house' }}
    groups={[
      {
        label: 'Sales',
        items: [
          { href: '#clients', label: 'Clients', icon: 'users', current: true },
          { href: '#products', label: 'Products', icon: 'stack' },
        ],
      },
    ]}
  />
);

const breadcrumbs = (
  <Breadcrumbs label="Path" items={[{ label: 'Home', href: '#home' }, { label: 'Clients' }]} />
);

const page = (
  <ModulePage
    header={
      <PageHeader
        title="Clients"
        description="Who buys, and since when."
        actions={<Button icon={Plus}>New client</Button>}
      />
    }
  >
    <SectionCard title="This month">
      <Row label="La Espiga">Since 2 December</Row>
      <Row label="El Faro">Since 9 December</Row>
    </SectionCard>
  </ModulePage>
);

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/AppShell',
  component: AppShell,
  tags: ['beta'],
  args: { layout: 'mobile', className: 'min-h-160', header, children: page },
  argTypes: {
    breadcrumbs: { control: false },
    children: { control: false },
    footer: { control: false },
    header: { control: false },
    notices: { control: false },
    sidebar: { control: false },
  },
  decorators: [deviceFrame('relative w-full max-w-sm translate-x-0 overflow-hidden')],
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithNotice: Story = {
  tags: ['!dev'],
  args: { notices: <Notice tone="info">3 changes wait for the network.</Notice>, breadcrumbs },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    layout: 'desktop',
    sidebar,
    notices: <Notice tone="info">3 changes wait for the network.</Notice>,
    breadcrumbs,
    className: 'min-h-full',
  },
};
export const DesktopWithoutMenu: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { layout: 'desktop', className: 'min-h-full' },
};
