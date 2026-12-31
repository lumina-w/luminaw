import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import luminaIcon from '@/brands/lumina-w/generated/icon-192.png';
import { Logo } from '@/components/molecules/logo/logo';
import { Sidebar, type SidebarProps } from '@/components/organisms/sidebar';

const planned = {
  badge: 'Planned',
  disabled: true,
  disabledReason: 'Coming in a later release',
} as const;

const groups: SidebarProps['groups'] = [
  {
    label: 'Workspace',
    items: [
      { href: '#overview', label: 'Overview', icon: 'squares-four' },
      { href: '#projects', label: 'Projects', icon: 'stack' },
      { href: '#tasks', label: 'Tasks', icon: 'check' },
      { href: '#calendar', label: 'Calendar', icon: 'calendar-blank' },
    ],
  },
  {
    label: 'Team',
    items: [
      { href: '#members', label: 'Members', icon: 'users' },
      { href: '#invitations', label: 'Invitations', icon: 'user-plus' },
      { href: '#approvals', label: 'Approvals', icon: 'user-check' },
    ],
  },
  {
    label: 'Reports',
    items: [
      { href: '#activity', label: 'Activity', icon: 'chart-line-up' },
      { href: '#revenue', label: 'Revenue', icon: 'coin' },
      { href: '#forecasts', label: 'Forecasts', icon: 'cpu', ...planned },
    ],
  },
];

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  tags: ['beta'],
  args: {
    label: 'Main',
    collapseLabel: 'Collapse sidebar',
    expandLabel: 'Expand sidebar',
    brand: <Logo brand="lumina-w" product="App" src={luminaIcon} href="/" />,
    home: { href: '#home', label: 'Home', current: true, icon: 'house' },
    groups,
  },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const crm = (badge: object): SidebarProps['groups'] => [
  {
    label: 'Prospecting',
    items: [
      { href: '#today', label: 'Today', icon: 'check', ...badge },
      { href: '#prospects', label: 'Prospects', icon: 'users', badge: '42' },
    ],
  },
];

export const QuietBadge: Story = { tags: ['!dev'], args: { groups: crm({ badge: '3' }) } };
export const ToneBadge: Story = {
  tags: ['!dev'],
  args: { groups: crm({ badge: '3', badgeTone: 'danger' }) },
};
export const DisabledItem: Story = {
  tags: ['!dev'],
  args: { groups: [{ label: 'Reports', items: groups[2]!.items }] },
};
export const Collapsed: Story = {
  tags: ['!dev'],
  args: { groups: crm({ badge: '3', badgeTone: 'danger' }) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse sidebar' }));
    await expect(canvas.getByRole('link', { name: 'Today, 3' })).toBeVisible();
  },
};
