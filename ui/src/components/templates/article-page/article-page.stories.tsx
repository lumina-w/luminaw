import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '@/components/atoms/link';
import { Text } from '@/components/atoms/text';
import { SectionCard } from '@/components/molecules/section-card';
import { AuthorCard } from '@/components/organisms/author-card';
import { PageHeader } from '@/components/organisms/page-header';
import { Prose } from '@/components/organisms/prose';
import { ReadingProgress } from '@/components/organisms/reading-progress';
import { TableOfContents } from '@/components/organisms/table-of-contents';
import { deviceFrame } from '@/foundations/desktop-frame';
import { ArticlePage } from '@/components/templates/article-page';

const body = (
  <Prose>
    <h2 id="write">What writes data</h2>
    <p>Start with every address that writes data, and note who can call it.</p>
    <h2 id="read">What reads data</h2>
    <p>Then check the ones that read the data of other people, and how they filter by owner.</p>
  </Prose>
);

const toc = (
  <TableOfContents
    label="In this article"
    activeId="write"
    items={[
      { id: 'write', label: 'What writes data' },
      { id: 'read', label: 'What reads data' },
    ]}
  />
);

const aside = <AuthorCard label="Written by" name="Ana Torres" headline="Backend developer" />;

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Templates/ArticlePage',
  component: ArticlePage,
  tags: ['beta'],
  args: {
    header: (
      <PageHeader
        size="lg"
        eyebrow="Security"
        title="How to check who can use an API"
        description="A short list for before each release."
        meta={
          <Text variant="caption" tone="secondary">
            9 December 2026, 6 min
          </Text>
        }
      />
    ),
    children: body,
  },
  argTypes: {
    after: { control: false },
    aside: { control: false },
    children: { control: false },
    cover: { control: false },
    header: { control: false },
    progress: { control: false },
    toc: { control: false },
  },
  decorators: [
    deviceFrame('relative w-full max-w-sm translate-x-0 p-4', { className: 'p-8', height: 'auto' }),
  ],
} satisfies Meta<typeof ArticlePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithContents: Story = { tags: ['!dev'], args: { toc } };
export const WithAuthor: Story = { tags: ['!dev'], args: { aside } };
export const WithProgress: Story = {
  tags: ['!dev'],
  args: { progress: <ReadingProgress label="Reading progress" value={40} /> },
};
export const WithMore: Story = {
  tags: ['!dev'],
  args: {
    after: (
      <SectionCard title="Keep reading">
        <Link href="#queues">Queues that lose no message</Link>
      </SectionCard>
    ),
  },
};
export const Desktop: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: { toc, aside },
};
export const DesktopBody: Story = { tags: ['!dev'], parameters: { desktop: true } };
