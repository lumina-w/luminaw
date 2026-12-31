import { ArrowRight, Check } from 'lucide-react';
import { render } from '@testing-library/react';
import type { ReactElement, Ref } from 'react';
import { describe, expect, it } from 'vitest';
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Chip,
  ChoiceChip,
  Code,
  Divider,
  ErrorText,
  FilterChip,
  FloatingButton,
  HelperText,
  IconButton,
  Input,
  Kbd,
  Label,
  LanguageToggle,
  NavLink,
  Radio,
  Slider,
  StatusBadge,
  Switch,
  Tag,
  Textarea,
  Link,
  ThemeToggle,
  VisuallyHidden,
  Eyebrow,
  Heading,
  Icon,
  IndexNumber,
  List,
  Marker,
  Meter,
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
  ['Badge', (native) => <Badge {...native}>New</Badge>],
  ['StatusBadge', (native) => <StatusBadge {...native}>Live</StatusBadge>],
  [
    'Button',
    (native) => (
      <Button icon={Check} {...native}>
        Save
      </Button>
    ),
  ],
  [
    'Button as a link',
    (native) => (
      <Button asChild icon={ArrowRight} {...native}>
        <a href="/plans">Plans</a>
      </Button>
    ),
  ],
  ['IconButton', (native) => <IconButton icon="check" aria-label="Done" {...native} />],
  ['Chip', (native) => <Chip {...native}>Design</Chip>],
  [
    'FilterChip',
    (native) => (
      <FilterChip selected={false} {...native}>
        Design
      </FilterChip>
    ),
  ],
  ['Code', (native) => <Code {...native}>pnpm</Code>],
  ['Kbd', (native) => <Kbd {...native}>K</Kbd>],
  [
    'FloatingButton',
    (native) => (
      <FloatingButton href="/chat" icon="info" aria-label="Chat" target="_self" {...native} />
    ),
  ],
  [
    'NavLink',
    (native) => (
      <NavLink href="/home" {...native}>
        Home
      </NavLink>
    ),
  ],
  [
    'Tag',
    (native) => (
      <Tag href="/tags/design" {...native}>
        Design
      </Tag>
    ),
  ],
  [
    'Link',
    (native) => (
      <Link href="/about" {...native}>
        About
      </Link>
    ),
  ],
  [
    'LanguageToggle',
    (native) => <LanguageToggle code="EN" lang="en" language="English" {...native} />,
  ],
  [
    'ThemeToggle',
    (native) => (
      <ThemeToggle label="Dark mode" onThemeChange={() => {}} theme="light" {...native} />
    ),
  ],
  ['Label', (native) => <Label {...native}>Email</Label>],
  [
    'HelperText',
    (native) => (
      <HelperText {...native} id="root-id">
        Hint
      </HelperText>
    ),
  ],
  [
    'ErrorText',
    (native) => (
      <ErrorText {...native} id="root-id">
        Wrong
      </ErrorText>
    ),
  ],
  ['VisuallyHidden', (native) => <VisuallyHidden {...native}>Hidden</VisuallyHidden>],
  ['Avatar with a photo', (native) => <Avatar name="Ana Torres" src="/ana.png" {...native} />],
  ['Avatar with initials', (native) => <Avatar name="Ana Torres" {...native} />],
  ['Bento', (native) => <Bento {...native}>Cells</Bento>],
  ['Card', (native) => <Card {...native}>Content</Card>],
  ['Divider', (native) => <Divider {...native} />],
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
  ['IndexNumber', (native) => <IndexNumber value={1} {...native} />],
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
  ['Skeleton line', (native) => <Skeleton {...native} />],
  ['Skeleton block', (native) => <Skeleton shape="block" {...native} />],
  [
    'Meter',
    (native) => (
      <Meter high={8} label="Sent" low={4} max={10} value={5} valueText="5 sent" {...native} />
    ),
  ],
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

/*
 * Form controls render a wrapper around the native control (the label of a switch, the field
 * of a password input). `ref` and the native attributes reach the control, which is what a
 * form library binds to; `className` styles the wrapper the consumer lays out.
 */
type Control = Omit<Native, 'ref'> & { ref: Ref<never> };

const controls: Array<[string, string, (native: Control) => ReactElement]> = [
  ['Input', 'input', (native) => <Input aria-label="Email" {...native} />],
  [
    'Input of a password',
    'input',
    (native) => <Input aria-label="Password" type="password" revealLabel="Show" {...native} />,
  ],
  ['Textarea', 'textarea', (native) => <Textarea aria-label="Message" {...native} />],
  ['Checkbox', 'input', (native) => <Checkbox {...native}>Terms</Checkbox>],
  ['Radio', 'input', (native) => <Radio {...native}>Monthly</Radio>],
  ['Switch', 'input', (native) => <Switch {...native}>Email</Switch>],
  ['ChoiceChip', 'input', (native) => <ChoiceChip {...native}>Design</ChoiceChip>],
  ['Slider', 'input', (native) => <Slider aria-label="Budget" {...native} />],
];

describe('native element contract of form controls', () => {
  it.each(controls)('%s takes ref and native attributes on its %s', (_name, tag, build) => {
    const ref = { current: null as Element | null };
    const { container } = render(
      build({
        ref: ref as Ref<never>,
        className: 'from-consumer',
        id: 'control-id',
        'data-testid': 'control',
      }),
    );
    const control = container.querySelector(tag);
    expect(container.childElementCount).toBe(1);
    expect(ref.current).toBe(control);
    expect(control).toHaveAttribute('id', 'control-id');
    expect(control).toHaveAttribute('data-testid', 'control');
    expect(container.querySelector('.from-consumer')).toBe(container.firstElementChild);
  });
});
