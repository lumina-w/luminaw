import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Bento,
  Byline,
  Card,
  ArticleCard,
  ChipList,
  EmptyState,
  FilterBar,
  FloatingActions,
  Footer,
  Marquee,
  ProjectBrief,
  Row,
  Sidebar,
  SocialLinks,
} from '@/.';

describe('section pieces', () => {
  it.each(['Products', 'Inventory'])(
    'keeps the sidebar link named %s when collapsed',
    async (label) => {
      const user = userEvent.setup();
      render(
        <Sidebar
          label="Sidebar"
          groups={[
            {
              label: 'Catalog',
              items: [{ href: '/products', label, icon: 'stack', current: true }],
            },
          ]}
          collapseLabel="Collapse sidebar"
          expandLabel="Expand sidebar"
        />,
      );

      expect(screen.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
      await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', '/products');
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
      await user.click(screen.getByRole('button', { name: 'Expand sidebar' }));
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    },
  );

  it('shows a planned sidebar item as a disabled link with its badge and reason', async () => {
    const user = userEvent.setup();
    render(
      <Sidebar
        label="Sidebar"
        groups={[
          {
            label: 'Business',
            items: [
              { href: '/crm', label: 'CRM', icon: 'users' },
              {
                href: '/marketing',
                label: 'Marketing',
                icon: 'rss',
                badge: 'Planned',
                disabled: true,
                disabledReason: 'Arrives in Phase 5',
              },
            ],
          },
        ]}
        collapseLabel="Collapse sidebar"
        expandLabel="Expand sidebar"
      />,
    );

    const planned = screen.getByRole('link', { name: /Marketing/ });
    expect(planned).toHaveAttribute('aria-disabled', 'true');
    expect(planned).not.toHaveAttribute('href');
    expect(planned).toHaveTextContent('Planned');
    expect(planned).toHaveAccessibleDescription('Arrives in Phase 5');
    expect(screen.getByRole('link', { name: 'CRM' })).toHaveAttribute('href', '/crm');
    await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    const collapsed = screen.getByRole('link', { name: 'Marketing, Planned' });
    expect(collapsed).toHaveAttribute('aria-disabled', 'true');
    expect(collapsed).toHaveAccessibleDescription('Marketing: Arrives in Phase 5');
    collapsed.focus();
    const bubbles = await screen.findAllByText('Marketing: Arrives in Phase 5', {
      selector: '[data-tooltip-content]',
    });
    expect(bubbles).toHaveLength(1);
  });

  it('shows item icons beside the text and collapsed tooltips on the right', async () => {
    const user = userEvent.setup();
    render(
      <Sidebar
        label="Sidebar"
        groups={[
          { label: 'Catalog', items: [{ href: '/products', label: 'Products', icon: 'stack' }] },
        ]}
        collapseLabel="Collapse sidebar"
        expandLabel="Expand sidebar"
      />,
    );

    const link = screen.getByRole('link', { name: 'Products' });
    expect(link.querySelector('[data-nav-label] svg')).not.toBeNull();
    await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    screen.getByRole('link', { name: 'Products' }).focus();
    const bubble = await screen.findByText('Products', { selector: '[data-tooltip-content]' });
    expect(bubble).toHaveAttribute('data-side', 'right');
  });

  it('opens the first group by default and keeps only one group open', async () => {
    const user = userEvent.setup();
    render(
      <Sidebar
        label="Sidebar"
        groups={[
          { label: 'Direction', items: [{ href: '/', label: 'Home', icon: 'squares-four' }] },
          { label: 'Business', items: [{ href: '/crm', label: 'CRM', icon: 'users' }] },
          { label: 'Empty', items: [] },
        ]}
        collapseLabel="Collapse sidebar"
        expandLabel="Expand sidebar"
      />,
    );

    const direction = screen.getByRole('button', { name: 'Direction' });
    const business = screen.getByRole('button', { name: 'Business' });
    expect(direction).toHaveAttribute('aria-expanded', 'true');
    expect(business).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'Empty' })).toBeNull();

    await user.click(business);
    expect(business).toHaveAttribute('aria-expanded', 'true');
    expect(direction).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('link', { name: 'CRM' })).toHaveAttribute('href', '/crm');

    await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(screen.queryByRole('button', { name: 'Direction' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'CRM' })).toHaveAttribute('href', '/crm');
  });

  it('shows the ungrouped home item above the groups in both modes', async () => {
    const user = userEvent.setup();
    render(
      <Sidebar
        label="Sidebar"
        home={{ href: '/', label: 'Home', icon: 'house', current: true }}
        groups={[{ label: 'Team', items: [{ href: '/members', label: 'Members', icon: 'users' }] }]}
        collapseLabel="Collapse sidebar"
        expandLabel="Expand sidebar"
      />,
    );

    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAccessibleName('Home');
    expect(links[0]).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('button', { name: 'Home' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });

  it('renders footer navigation with accessible links', () => {
    render(
      <Footer
        brand={<a href="/">Acme</a>}
        groups={[{ title: 'Company', links: [{ href: '/about', label: 'About', current: true }] }]}
        bottom="Copyright"
      />,
    );
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Company' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Copyright')).toBeInTheDocument();
  });

  it.each([false, true])('renders article metadata items and icons (featured: %s)', (featured) => {
    const { container } = render(
      <ArticleCard
        image={{ src: '/article.png', alt: 'Article cover' }}
        category={{ label: 'News', href: '/news' }}
        title="Article"
        href="/article"
        description="Excerpt"
        author={{ name: 'Author' }}
        meta={[
          { id: 'date', children: 'December 3, 2026' },
          { id: 'time', children: '6 min read', icon: 'clock' },
        ]}
        featured={featured}
        saved={false}
        saveLabel="Save article"
        onSave={() => {}}
      />,
    );
    const metadata = container.querySelector('[data-meta]');
    expect(metadata?.querySelectorAll('[data-meta] > span:not([data-marker])')).toHaveLength(2);
    expect(metadata?.querySelector('.w-icon')).toBeInTheDocument();
    expect(metadata?.textContent).toContain('6 min read');
  });
  it('preserves content semantics and independent actions', () => {
    render(
      <>
        <Bento asChild>
          <ul>
            <li>
              <Card>
                <Byline name="Ana Torres" href="/author" meta="6 min read" />
              </Card>
            </li>
          </ul>
        </Bento>
        <Row label="Status" actions={<button type="button">Edit</button>}>
          Published
        </Row>
        <EmptyState title="No results" description="Try again" />
        <ProjectBrief items={[{ id: 'problem', label: 'Problem', content: 'Slow setup' }]} />
        <FloatingActions label="Shortcuts">
          <button type="button">Help</button>
          <button type="button">Contact</button>
        </FloatingActions>
      </>,
    );
    expect(screen.getByRole('link', { name: 'Ana Torres' })).toHaveAttribute('href', '/author');
    expect(screen.getByRole('button', { name: 'Edit' })).toBeEnabled();
    expect(screen.getByRole('heading', { name: 'No results' })).toBeInTheDocument();
    expect(screen.getByText('Slow setup').tagName).toBe('DD');
    expect(screen.getByRole('group', { name: 'Shortcuts' })).toBeInTheDocument();
    expect(
      screen.getByRole('group', { name: 'Shortcuts' }).querySelectorAll('button'),
    ).toHaveLength(2);
  });
  it('exposes social links in a labelled landmark', () => {
    render(
      <SocialLinks
        label="Profiles"
        links={[{ href: 'https://github.com', label: 'GitHub', icon: 'logo-github' }]}
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Profiles' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com',
    );
  });
  it('displays static chips and toggles independent filters', async () => {
    const onChange = vi.fn();
    const items = [
      { value: 'a', label: 'A' },
      { value: 'b', label: 'B' },
    ];
    const { rerender } = render(
      <>
        <ChipList items={items} label="Topics" />
        <FilterBar items={items} label="Filters" onChange={onChange} selected={['a']} />
      </>,
    );
    expect(screen.getByRole('list', { name: 'Topics' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'B' }));
    expect(onChange).toHaveBeenCalledWith(['a', 'b']);
    rerender(<FilterBar items={items} label="Filters" onChange={onChange} selected={['a', 'b']} />);
    await userEvent.click(screen.getByRole('button', { name: 'A' }));
    expect(onChange).toHaveBeenLastCalledWith(['b']);
  });
});

describe('interactive molecules', () => {
  it('exposes marquee items once and has no pause control', () => {
    render(<Marquee items={['Design', 'Code']} label="Topics" />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
