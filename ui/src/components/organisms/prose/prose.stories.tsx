import type { Meta, StoryObj } from '@storybook/react-vite';
import cover from '@/brands/lumina-w/generated/og-image.png';
import { deviceFrame } from '@/foundations/desktop-frame';
import { Prose } from '@/components/organisms/prose';

// Only Docs and Playground are listed; the other stories are tested and shown by the Docs page.
const meta = {
  title: 'Organisms/Prose',
  component: Prose,
  tags: ['beta'],
  args: {
    children: (
      <>
        <h2>Three limits</h2>
        <p>
          A limit says how many calls a person may make. It keeps the service{' '}
          <strong>up for everyone</strong>, and <a href="#more">there are three kinds</a>.
        </p>
        <ul>
          <li>By address</li>
          <li>By person</li>
          <li>By the cost of the call</li>
        </ul>
        <blockquote>
          <p>A limit is a promise to the rest of the people.</p>
        </blockquote>
      </>
    ),
  },
  decorators: [deviceFrame('w-full max-w-2xl', { className: 'p-8', height: 'auto' })],
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Small: Story = { tags: ['!dev'], args: { size: 'sm' } };
export const Headings: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <>
        <h2>Three limits</h2>
        <p>What each one does.</p>
        <h3>By address</h3>
        <p>The simplest one.</p>
        <h4>Its problem</h4>
        <p>An office shares one address.</p>
      </>
    ),
  },
};
export const CodeBlocks: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <>
        <p>
          Set <code>LIMIT_PER_MINUTE</code> in the service:
        </p>
        <pre>
          <code>{'limit = 60\nwindow = "1m"'}</code>
        </pre>
      </>
    ),
  },
};
export const TableAndRule: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <>
        <table>
          <thead>
            <tr>
              <th>Limit</th>
              <th>Calls</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>By address</td>
              <td>60 a minute</td>
            </tr>
            <tr>
              <td>By person</td>
              <td>600 an hour</td>
            </tr>
          </tbody>
        </table>
        <hr />
        <p>The figures of a small service.</p>
      </>
    ),
  },
};
export const Picture: Story = {
  tags: ['!dev'],
  args: {
    children: (
      <>
        <p>What the person sees:</p>
        <img src={cover} alt="The page of the limit" />
      </>
    ),
  },
};
export const Desktop: Story = { tags: ['!dev'], parameters: { desktop: true } };
