import type { Meta, StoryObj } from '@storybook/react-vite';
import { CloudUpload, Mail } from 'lucide-react';
import luminaWIcon from '@/brands/lumina-w/generated/icon-192.png';
import { IconButton } from '@/components/atoms/icon-button';
import { Tooltip } from '@/components/atoms/tooltip';
import { Logo } from '@/components/molecules/logo';
import { ModuleSearch } from '@/components/organisms/module-search';
import { moduleSearchExample } from '@/components/organisms/module-search/module-search-example';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Navbar } from '@/components/organisms/navbar';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Navbar',
  component: Navbar,
  tags: ['beta'],
  args: {
    brand: <Logo brand="lumina-w" src={luminaWIcon} href="#home" />,
    label: 'Main navigation',
    openLabel: 'Open the menu',
    closeLabel: 'Close the menu',
    cta: { href: '#contact', label: 'Contact', icon: Mail },
    language: { code: 'EN', language: 'English', lang: 'en', href: '#english' },
    theme: { value: 'light', label: 'Change the theme', onChange: () => undefined },
    links: [
      { href: '#services', label: 'Services', current: true },
      {
        label: 'Products',
        items: [
          { href: '#alpha', label: 'Alpha' },
          { href: '#beta', label: 'Beta' },
        ],
      },
      { href: '#about', label: 'About' },
    ],
  },
  decorators: [deviceFrame('w-full', { height: 'auto' })],
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Open: Story = {
  tags: ['!dev'],
  args: { defaultOpen: true },
  decorators: [
    (Story) => (
      <div className="h-88 w-full">
        <Story />
      </div>
    ),
  ],
};
export const SignedIn: Story = {
  tags: ['!dev'],
  args: {
    links: [],
    cta: undefined,
    account: {
      label: 'Account',
      identity: { name: 'Ana Torres', detail: 'Owner' },
      items: [
        { label: 'Profile', href: '#profile' },
        { label: 'Sign out', danger: true, onSelect: () => undefined },
      ],
    },
  },
};
export const Focus: Story = {
  tags: ['!dev'],
  parameters: { pseudo: { focusVisible: ['[aria-controls]'] } },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
export const DesktopSignedIn: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    links: [],
    cta: undefined,
    account: {
      label: 'Account',
      identity: { name: 'Ana Torres', detail: 'Owner' },
      items: [
        { label: 'Profile', href: '#profile' },
        { label: 'Sign out', danger: true, onSelect: () => undefined },
      ],
    },
  },
};
export const DesktopTools: Story = {
  tags: ['!dev'],
  parameters: { desktop: true },
  args: {
    links: [],
    cta: undefined,
    account: {
      label: 'Account',
      identity: { name: 'Ana Torres', detail: 'Owner' },
      items: [
        { label: 'Profile', href: '#profile' },
        { label: 'Sign out', danger: true, onSelect: () => undefined },
      ],
    },
    search: <ModuleSearch {...moduleSearchExample} shortcut={false} />,
    status: (
      <Tooltip content="3 changes wait to be sent" describeChild={false}>
        <IconButton
          aria-label="Changes wait to be sent"
          count={3}
          icon={CloudUpload}
          variant="secondary"
        />
      </Tooltip>
    ),
  },
};
