import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Pagination } from '@/components/molecules/pagination';
import { Row } from '@/components/molecules/row';
import { SearchField } from '@/components/molecules/search-field';
import { SectionCard } from '@/components/molecules/section-card';
import { PageHeader } from '@/components/organisms/page-header';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ListDetailPage } from '@/components/templates/list-detail-page';

const pagination = (
  <Pagination
    page={1}
    pageCount={3}
    onPageChange={() => undefined}
    label="Pages"
    previousLabel="Previous"
    nextLabel="Next"
    firstPageReason="This is the first page"
    lastPageReason="This is the last page"
    pageLabel={(page) => `Page ${page}`}
    status="Page 1 of 3"
  />
);

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/ListDetailPage',
  component: ListDetailPage,
  tags: ['beta'],
  args: {
    header: (
      <PageHeader
        title="Clients"
        description="Who buys, and since when."
        actions={<Button icon={Plus}>New client</Button>}
      />
    ),
    toolbar: <SearchField aria-label="Search clients" placeholder="Name or city" />,
    children: (
      <SectionCard title="All clients">
        <Row label="La Espiga">Medellín</Row>
        <Row label="El Faro">Cartagena</Row>
        <Row label="El Roble">Bogotá</Row>
      </SectionCard>
    ),
  },
  argTypes: {
    children: { control: false },
    detail: { control: false },
    header: { control: false },
    pagination: { control: false },
    toolbar: { control: false },
  },
  decorators: [
    deviceFrame('relative w-full max-w-sm translate-x-0 p-4', { className: 'p-8', height: 'auto' }),
  ],
} satisfies Meta<typeof ListDetailPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithDetail: Story = {
  tags: ['!dev'],
  args: {
    detail: (
      <SectionCard title="La Espiga">
        <Row label="City">Medellín</Row>
        <Row label="Last call">2 days ago</Row>
      </SectionCard>
    ),
    detailLabel: 'Client chosen',
  },
};
export const WithPages: Story = { tags: ['!dev'], args: { pagination } };
export const ListOnly: Story = { tags: ['!dev'], args: { header: undefined, toolbar: undefined } };
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    detail: (
      <SectionCard title="La Espiga">
        <Row label="City">Medellín</Row>
        <Row label="Last call">2 days ago</Row>
      </SectionCard>
    ),
    detailLabel: 'Client chosen',
    pagination,
  },
};
export const DesktopList: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { pagination },
};
