import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterBar } from '@/components/molecules/filter-bar';
import { Pagination } from '@/components/molecules/pagination';
import { Row } from '@/components/molecules/row';
import { SectionCard } from '@/components/molecules/section-card';
import { PageHeader } from '@/components/organisms/page-header';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ListingPage } from '@/components/templates/listing-page';

const featured = <SectionCard title="This week">Five questions before each release</SectionCard>;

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
  title: 'Templates/ListingPage',
  component: ListingPage,
  tags: ['beta'],
  args: {
    header: <PageHeader size="lg" title="Blog" description="Notes on backend and security." />,
    toolbar: (
      <FilterBar
        label="Topics"
        items={[
          { value: 'security', label: 'Security' },
          { value: 'backend', label: 'Backend' },
        ]}
        selected={['security']}
        onChange={() => undefined}
      />
    ),
    children: (
      <SectionCard title="Articles">
        <Row label="Security">How to check who can use an API</Row>
        <Row label="Backend">Queues that lose no message</Row>
      </SectionCard>
    ),
  },
  argTypes: {
    after: { control: false },
    children: { control: false },
    featured: { control: false },
    header: { control: false },
    pagination: { control: false },
    toolbar: { control: false },
  },
  decorators: [
    deviceFrame('relative w-full max-w-sm translate-x-0 p-4', { className: 'p-8', height: 'auto' }),
  ],
} satisfies Meta<typeof ListingPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithFeatured: Story = { tags: ['!dev'], args: { featured } };
export const WithPages: Story = { tags: ['!dev'], args: { pagination } };
export const WithAfter: Story = {
  tags: ['!dev'],
  args: {
    after: <SectionCard title="News by email">One letter a month, with no ads.</SectionCard>,
  },
};
export const StickyFilters: Story = { tags: ['!dev'], args: { stickyToolbar: true } };
export const ItemsOnly: Story = { tags: ['!dev'], args: { header: undefined, toolbar: undefined } };
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { featured, pagination },
};
