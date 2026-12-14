import { render } from '@testing-library/react';
import type { ReactElement, Ref } from 'react';
import { describe, expect, it } from 'vitest';
import {
  Avatar,
  Divider,
  Eyebrow,
  Heading,
  Icon,
  Index,
  List,
  Marker,
  Numeral,
  Price,
  ProgressBar,
  Skeleton,
  Spinner,
  StatusDot,
  Text,
} from '@/components/atoms/index';
import { Bento } from '@/components/molecules/bento/bento';
import { Card } from '@/components/molecules/card/card';

/*
 * Native element contract (design system standard, section 5): a component takes `ref`,
 * spreads the other native attributes on its one root element and merges `className`.
 * A component joins this list when it is aligned; docs/roadmap.md tracks the rest.
 */
type Native = { ref: Ref<never>; className: string; id: string; 'data-testid': string };

const cases: Array<[string, (native: Native) => ReactElement]> = [
  ['Avatar with a photo', (native) => <Avatar alt="Ana" src="/ana.png" {...native} />],
  ['Avatar with initials', (native) => <Avatar name="Ana Torres" {...native} />],
  ['Bento', (native) => <Bento {...native}>Cells</Bento>],
  ['Card', (native) => <Card {...native}>Content</Card>],
  ['Divider', (native) => <Divider {...native} />],
  ['Divider with text', (native) => <Divider {...native}>or</Divider>],
  ['Eyebrow', (native) => <Eyebrow {...native}>Services</Eyebrow>],
  [
    'Heading',
    (native) => (
      <Heading level={2} {...native}>
        Title
      </Heading>
    ),
  ],
  ['Icon', (native) => <Icon name="check" {...native} />],
  ['Index', (native) => <Index value={1} {...native} />],
  [
    'List',
    (native) => (
      <List {...native}>
        <li>One</li>
      </List>
    ),
  ],
  ['Marker', (native) => <Marker {...native} />],
  ['Numeral', (native) => <Numeral value={1} {...native} />],
  ['Price', (native) => <Price amount={10} currency="USD" {...native} />],
  ['ProgressBar', (native) => <ProgressBar label="Progress" value={40} {...native} />],
  ['Skeleton text', (native) => <Skeleton {...native} />],
  ['Skeleton block', (native) => <Skeleton shape="block" {...native} />],
  ['Spinner', (native) => <Spinner {...native} />],
  ['Spinner with a label', (native) => <Spinner label="Loading" {...native} />],
  ['StatusDot', (native) => <StatusDot {...native}>Live</StatusDot>],
  ['Text', (native) => <Text {...native}>Copy</Text>],
];

describe('native element contract', () => {
  it.each(cases)('%s takes ref, native attributes and className on its root', (_name, build) => {
    const ref = { current: null as Element | null };
    const { container } = render(
      build({
        ref: ref as Ref<never>,
        className: 'from-consumer',
        id: 'root-id',
        'data-testid': 'root',
      }),
    );
    const root = container.firstElementChild;
    expect(container.childElementCount).toBe(1);
    expect(ref.current).toBe(root);
    expect(root).toHaveAttribute('id', 'root-id');
    expect(root).toHaveAttribute('data-testid', 'root');
    expect(root?.getAttribute('class')?.split(' ')).toContain('from-consumer');
  });
});
