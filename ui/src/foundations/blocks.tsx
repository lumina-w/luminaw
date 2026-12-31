import { AnchorMdx, Story, useOf } from '@storybook/addon-docs/blocks';
import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bell,
  Briefcase,
  Calculator,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Circle,
  CircleAlert,
  CircleCheck,
  CircleDot,
  CircleMinus,
  Clock,
  CloudUpload,
  Code,
  Copy,
  CornerDownRight,
  Cpu,
  EllipsisVertical,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  LifeBuoy,
  Link,
  List,
  ListOrdered,
  LoaderCircle,
  Lock,
  LogOut,
  Heading2,
  Heading3,
  Info,
  Mail,
  Menu,
  Moon,
  Package,
  Pencil,
  Play,
  Plus,
  Quote,
  RefreshCw,
  Save,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  User,
  UserPlus,
  Users,
  ChevronRight,
  Share2,
  TriangleAlert,
  ChevronLeft,
  Ellipsis,
  Italic,
  LayoutGrid,
  CreditCard,
  Settings,
  Bold,
  Bookmark,
  BookmarkCheck,
  Archive,
  X,
} from 'lucide-react';
import { brandFiles, brands, type BrandFile, type BrandName } from '@/brands';
import { Icon } from '@/components/atoms/icon/icon';
import { brandNames } from '@/components/molecules/logo/logo';
import { SegmentedFilter } from '@/components/molecules/segmented-filter/segmented-filter';
import { markColors } from '@/foundations/mark-colors';
import { brandIcons } from '@/icons/brand-icons';
import { cn } from '@/lib/cn';
import componentCss from '@/styles/components.css?raw';
import themeCss from '@/styles/theme.css?raw';
import tokenCss from '@/styles/tokens.css?raw';
import {
  colorCatalog,
  paletteCatalog,
  scaleCatalog,
  textStyleCatalog,
  type ScaleGroup,
} from '@/tokens/catalog';
import {
  contrast,
  decorativePairs,
  modes,
  nonTextPairs,
  pairContrast,
  textPairs,
  type ContrastPair,
  type Mode,
} from '@/tokens/contrast';
import { brandFileUsage } from '@/tokens/usage';

/*
 * Blocks of the Guides and Foundations pages. Every value they print is read from the token
 * source or the generated stylesheets, so a page cannot drift from the tokens. Not part of the
 * package.
 */

const byName = (a: string, b: string) => a.localeCompare(b, 'en');

/** Storybook clamps an image to its column, which would squash a mark drawn at a set height. */
const unclamped = { maxWidth: 'none' };

/** The frame every generated table shares. */
function DocsTable({ columns, children }: { columns: ReactNode[]; children: ReactNode }) {
  return (
    <div className="max-w-full overflow-x-auto">
      <table>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column}</th>
            ))}
          </tr>
        </thead>
        {children}
      </table>
    </div>
  );
}

/**
 * A mode value under its sample. It reads on one line when the column has room; otherwise it
 * wraps only between its parts (the layers of a shadow, its color).
 */
function InlineValue({
  text,
  at = /(?<=,)\s+(?![^(]*\))|\s+(?=#|rgb\()/,
}: {
  text: string;
  at?: RegExp;
}) {
  return (
    <code style={{ whiteSpace: 'normal' }}>
      {text.split(at).map((part, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span style={{ whiteSpace: 'nowrap', font: 'inherit' }}>{part}</span>
        </Fragment>
      ))}
    </code>
  );
}

function Utilities({ utilities }: { utilities: string[] }) {
  if (utilities.length === 0) return <span>CSS variable</span>;
  return (
    <div className="grid gap-1">
      {utilities.map((utility) => (
        <BreakableCode key={utility} text={utility} />
      ))}
    </div>
  );
}

/**
 * A published value as a number at a viewport width: pixels for a length (`1.5rem`, a `clamp()`
 * with a `vw` middle), milliseconds for a duration, the number itself for a layer or a weight.
 * NaN for anything that is not a measure (a color, a curve).
 */
export function measureAt(value: string, viewport: number): number {
  const fluid = value.match(/^clamp\(([^,]+),\s*([\d.]+)vw,\s*([^)]+)\)$/);
  if (fluid)
    return Math.min(
      Math.max(measureAt(fluid[1]!, viewport), (parseFloat(fluid[2]!) * viewport) / 100),
      measureAt(fluid[3]!, viewport),
    );
  const single = value.trim().match(/^(-?[\d.]+)(px|rem|ms)?$/);
  if (!single) return NaN;
  return parseFloat(single[1]!) * (single[2] === 'rem' ? 16 : 1);
}

/** The viewport the fluid previews are drawn at: a phone. */
const PHONE = 360;
/** The viewport fluid tokens are ordered at: wide enough for every one to reach its maximum. */
const WIDE = 1600;

/**
 * The factor every horizontal ruler of a table is drawn at: 1 (actual size) while the longest one
 * fits the column, less in a narrower column, the same for every row so the rulers still compare.
 */
const RulerScale = createContext(1);

/** The ruler factor for a row `available` px wide whose longest ruler is `longest` px. */
export function rulerScale(available: number, longest: number): number {
  return longest > 0 && available > 0 ? Math.min(1, available / longest) : 1;
}

/** Measures its box and scales every ruler inside it to fit, leaving room for the cell padding. */
function RulerBox({
  longest,
  className,
  children,
  ...props
}: ComponentProps<'div'> & { longest: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [factor, setFactor] = useState(1);
  useLayoutEffect(() => {
    const element = box.current;
    if (!element || longest === 0) return;
    const observer = new ResizeObserver(() =>
      setFactor(rulerScale(element.clientWidth - 48, longest)),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [longest]);
  return (
    <div {...props} className={cn('max-w-full', className)} ref={box}>
      <RulerScale.Provider value={factor}>{children}</RulerScale.Provider>
    </div>
  );
}

function SpacingRuler({ length, vertical = false }: { length: number; vertical?: boolean }) {
  const scale = useContext(RulerScale);
  const tick = 'var(--w-space-3)';
  const line = 'var(--w-border-width-thin) solid var(--w-color-accent)';
  return (
    <div
      aria-hidden="true"
      data-spacing-ruler=""
      style={{
        width: vertical ? tick : length * scale,
        height: vertical ? length : tick,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          ...(vertical
            ? { top: 0, bottom: 0, left: '50%', borderLeft: line }
            : { left: 0, right: 0, top: '50%', borderTop: line }),
        }}
      />
      {(['start', 'end'] as const).map((end) => (
        <span
          key={end}
          style={{
            position: 'absolute',
            ...(vertical
              ? {
                  left: 0,
                  right: 0,
                  [end === 'start' ? 'top' : 'bottom']: 0,
                  borderTop: line,
                  transform: end === 'start' ? 'translateY(-50%)' : 'translateY(50%)',
                }
              : {
                  top: 0,
                  bottom: 0,
                  [end === 'start' ? 'left' : 'right']: 0,
                  borderLeft: line,
                  transform: end === 'start' ? 'translateX(-50%)' : 'translateX(50%)',
                }),
          }}
        />
      ))}
    </div>
  );
}

function SpacingMeasure(props: { length: number; vertical?: boolean }) {
  return (
    <div style={{ width: 'max-content', padding: 'var(--w-space-1)' }}>
      <SpacingRuler {...props} />
    </div>
  );
}

const MOTION_PREVIEW_HOLD_MS = 700;
const MotionPaused = createContext(false);

// One control per table pauses every looping preview in it (WCAG 2.2.2). It reads as a link, not
// a button, so it stays quieter than the table; it is still a button, because it acts in place.
function MotionPauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      data-motion-pause=""
      className="min-h-6 cursor-pointer text-link underline underline-offset-2 hover:text-link-hover"
    >
      {paused ? 'Play animations' : 'Pause animations'}
    </button>
  );
}

function DurationGraph({ duration, longest }: { duration: number; longest: number }) {
  return (
    <div
      role="img"
      aria-label={`${duration}ms on a ${longest} ms timeline`}
      style={{ display: 'grid', gap: 'var(--w-gap-xs)' }}
    >
      <div className="h-2 rounded-full bg-border">
        <span
          className="block h-full rounded-full bg-accent"
          style={{ width: `${(duration / longest) * 100}%` }}
        />
      </div>
      <div className="flex justify-between text-caption text-fg-muted">
        <span>0 ms</span>
        <span>{longest} ms</span>
      </div>
    </div>
  );
}

function EasingGraph({ name, easing }: { name: string; easing: string }) {
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = (easing.match(/-?\d*\.?\d+/g) ?? []).map(Number);
  const path = `M 0 100 C ${x1 * 100} ${100 - y1 * 100}, ${x2 * 100} ${100 - y2 * 100}, 100 0`;
  return (
    <div
      role="img"
      aria-label={`${name} easing: ${easing}. Horizontal axis is elapsed time and vertical axis is completion.`}
    >
      <div className="text-caption text-fg-muted">Progress</div>
      <svg
        aria-hidden="true"
        viewBox="-4 -4 108 108"
        className="block w-full"
        style={{ maxHeight: 'calc(var(--w-space-12) * 3)' }}
      >
        <path
          d="M 0 0 V 100 H 100"
          fill="none"
          stroke="var(--w-color-border-strong)"
          strokeWidth={1}
        />
        <path
          d="M 0 50 H 100 M 50 0 V 100"
          fill="none"
          stroke="var(--w-color-border-default)"
          strokeWidth={0.75}
          strokeDasharray="3 3"
        />
        <path
          d={path}
          fill="none"
          stroke="var(--w-color-accent)"
          strokeWidth={2}
          strokeLinecap="round"
        />
        <circle cx={0} cy={100} r={2} fill="var(--w-color-accent)" />
        <circle cx={100} cy={0} r={2} fill="var(--w-color-accent)" />
      </svg>
      <div className="flex justify-between text-caption text-fg-muted">
        <span>0%</span>
        <span>Time</span>
        <span>100%</span>
      </div>
    </div>
  );
}

function MotionPreview({
  duration,
  easing,
  children,
}: {
  duration: number;
  easing: string;
  children: ReactNode;
}) {
  const [phase, setPhase] = useState<'start' | 'moving'>('start');
  const paused = useContext(MotionPaused);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Each cycle plays start to end with the token, holds, then snaps back without a transition.
    const delay = phase === 'start' ? MOTION_PREVIEW_HOLD_MS : duration + MOTION_PREVIEW_HOLD_MS;
    const timer = window.setTimeout(() => setPhase(phase === 'start' ? 'moving' : 'start'), delay);
    return () => window.clearTimeout(timer);
  }, [phase, duration, paused]);

  const shown = paused ? 'start' : phase;
  const moving = shown === 'moving';
  return (
    <div
      style={{ display: 'grid', gap: 'var(--w-gap-md)', minWidth: 'calc(var(--w-space-12) * 4)' }}
    >
      {children}
      <div aria-hidden="true" className="relative h-6 rounded-full bg-border">
        <span
          data-motion-preview={shown}
          className="absolute top-0 size-6 rounded-full bg-accent"
          style={{
            left: moving ? 'calc(100% - var(--w-space-6))' : 0,
            transitionProperty: moving ? 'left' : 'none',
            transitionDuration: `${duration}ms`,
            transitionTimingFunction: easing,
          }}
        />
      </div>
    </div>
  );
}

type PreviewKind =
  | 'border'
  | 'breakpoint'
  | 'duration'
  | 'easing'
  | 'font'
  | 'icon'
  | 'layer'
  | 'layout'
  | 'opacity'
  | 'radius'
  | 'shadow'
  | 'size'
  | 'space'
  | 'weight';

type CatalogToken = ReturnType<typeof scaleCatalog>[number] & { group: ScaleGroup };

const published = (token: { property: string }, mode: Mode = 'light') =>
  resolveVariable(token.property, mode);

const isVertical = (kind: PreviewKind, name: string) =>
  kind === 'size' ? !name.includes('width') : /^(header|scroll|section)/.test(name);

function LayerPreview({ name }: { name: string }) {
  return (
    <div aria-hidden="true" className="relative isolate size-13">
      {scaleCatalog('z-index').map((layer, index) => (
        <span
          key={layer.name}
          className={cn(
            'absolute size-6 border border-border-strong',
            layer.name === name ? 'bg-accent' : 'bg-surface',
          )}
          style={{
            left: `calc(var(--w-space-1) * ${index})`,
            top: `calc(var(--w-space-1) * ${index})`,
            zIndex: `var(${layer.property})`,
          }}
        />
      ))}
    </div>
  );
}

function TokenPreview({
  kind,
  token,
  longest,
  mode = 'light',
}: {
  kind: PreviewKind;
  token: CatalogToken;
  /** The longest duration of the table, the end of its timeline. */
  longest: number;
  mode?: Mode;
}) {
  const { name, property } = token;
  const value = `var(${property})`;
  const length = measureAt(published(token), PHONE);
  switch (kind) {
    case 'icon':
      return (
        <Search
          aria-hidden="true"
          className="text-fg"
          strokeWidth={1.75}
          style={{ width: value, height: value }}
        />
      );
    case 'font':
    case 'weight':
      return (
        <span
          className="text-heading-sm"
          style={{
            // Only Raleway ships the bold weights; Poppins stops at 600.
            fontFamily:
              kind === 'font' ? value : `var(--w-font-family-${length > 600 ? 'display' : 'body'})`,
            fontWeight: kind === 'weight' ? value : 'var(--w-font-weight-semibold)',
          }}
        >
          Aa 123
        </span>
      );
    case 'duration':
      return (
        <MotionPreview duration={length} easing="var(--w-easing-standard)">
          <DurationGraph duration={length} longest={longest} />
        </MotionPreview>
      );
    case 'easing':
      return (
        <MotionPreview
          duration={measureAt(resolveVariable('--w-duration-page', 'light'), PHONE)}
          easing={value}
        >
          <EasingGraph name={name} easing={published(token)} />
        </MotionPreview>
      );
    case 'layer':
      return <LayerPreview name={name} />;
    case 'breakpoint':
    case 'space':
      return <SpacingMeasure length={length} />;
    case 'layout':
    case 'size':
      return <SpacingMeasure length={length} vertical={isVertical(kind, name)} />;
    case 'border':
      // The offset is the gap of the focus outline, so it is drawn as one.
      return token.group === 'focus' ? (
        <span
          aria-hidden="true"
          className="block h-6 w-12 bg-subtle"
          style={{
            outline: 'var(--w-focus-ring-width) solid var(--w-color-focus-ring)',
            outlineOffset: 'var(--w-focus-ring-offset)',
          }}
        />
      ) : (
        <span
          aria-hidden="true"
          className="block h-6 w-12 border-solid border-border-strong bg-surface"
          style={{ borderWidth: value }}
        />
      );
    case 'shadow':
      return (
        <div data-theme={mode} className="bg-canvas p-4">
          <span
            aria-hidden="true"
            className="block h-6 w-12 bg-surface"
            style={{ boxShadow: value }}
          />
        </div>
      );
    default:
      return (
        <span
          aria-hidden="true"
          className="block h-6 w-12 bg-accent"
          style={kind === 'radius' ? { borderRadius: value } : { opacity: value }}
        />
      );
  }
}

/**
 * A token group as a table: custom property, Tailwind utility, value, what it is for and a
 * drawing. The wide previews (layout, breakpoints) take the row under their token.
 */
export function TokenTable({
  group,
  only,
  preview,
  scale = false,
  byMode = false,
  uses = true,
}: {
  group: ScaleGroup | ScaleGroup[];
  /** Keeps these tokens, by name. */
  only?: string[];
  preview: PreviewKind;
  /** Orders the rows by value instead of by name. */
  scale?: boolean;
  /** Shows the light and the dark value apart, each with its sample. */
  byMode?: boolean;
  /** Prints the description of each token; off for a scale whose steps have no use of their own. */
  uses?: boolean;
}) {
  const [paused, setPaused] = useState(false);
  const rows: CatalogToken[] = [group]
    .flat()
    .flatMap((path) => scaleCatalog(path).map((token) => ({ ...token, group: path })))
    .filter(({ name }) => !only || only.includes(name))
    .sort((a, b) =>
      scale
        ? measureAt(published(a), WIDE) - measureAt(published(b), WIDE)
        : byName(a.property, b.property),
    );
  const wide = preview === 'layout' || preview === 'breakpoint';
  const loops = preview === 'duration' || preview === 'easing';
  const lengths = rows.map((token) => measureAt(published(token), PHONE)).filter(Number.isFinite);
  const longest = Math.max(0, ...lengths);
  // Type samples read from the start of their cell, like the Typography tables.
  const typographic = preview === 'font' || preview === 'weight';
  const columns = [
    'CSS custom property',
    'Tailwind',
    ...(byMode ? ['Light', 'Dark'] : ['Value']),
    ...(uses ? ['Use'] : []),
    ...(wide || byMode
      ? []
      : [
          loops ? (
            <div key="preview" className="flex flex-wrap items-center justify-center gap-2">
              Preview
              <MotionPauseButton paused={paused} onToggle={() => setPaused(!paused)} />
            </div>
          ) : (
            'Preview'
          ),
        ]),
  ];
  // Storybook styles the bare elements of a docs page; sb-unstyled keeps each sample's own type.
  const sample = (token: CatalogToken, mode?: Mode) => (
    <div className="sb-unstyled">
      <TokenPreview kind={preview} token={token} longest={longest} mode={mode} />
    </div>
  );

  return (
    <RulerBox longest={wide ? longest : 0}>
      <MotionPaused.Provider value={paused}>
        <DocsTable columns={columns}>
          <tbody>
            {rows.map((token) => (
              <Fragment key={token.property}>
                <tr>
                  <td>
                    <BreakableCode text={token.property} />
                  </td>
                  <td>
                    <Utilities utilities={tailwindUtilities(token.property)} />
                  </td>
                  {byMode ? (
                    modes.map((mode) => (
                      // The sample sits above its value, so a long shadow never widens the
                      // table past the column.
                      <PreviewCell key={mode}>
                        {sample(token, mode)}
                        <InlineValue text={published(token, mode)} />
                      </PreviewCell>
                    ))
                  ) : (
                    <td>
                      <BreakableCode text={published(token)} />
                    </td>
                  )}
                  {uses && <td>{token.description}</td>}
                  {!wide &&
                    !byMode &&
                    (typographic ? (
                      <td>{sample(token)}</td>
                    ) : (
                      <PreviewCell>{sample(token)}</PreviewCell>
                    ))}
                </tr>
                {wide && (
                  <tr>
                    <td colSpan={columns.length}>{sample(token)}</td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </DocsTable>
      </MotionPaused.Provider>
    </RulerBox>
  );
}

const devices = [
  { label: 'Mobile', width: PHONE },
  { label: 'Tablet', width: 768 },
  { label: 'Desktop', width: 1440 },
];
const responsiveRoles = [
  'container',
  'reading',
  'panel-narrow',
  'rail',
  'gutter',
  'section',
  'section-compact',
  'header-height',
];
const rounded = (length: number) => Math.round(length * 10) / 10;

/** Every layout role resolved at the width of a phone, a tablet and a desktop. */
export function ResponsiveSpacing() {
  const [selected, setSelected] = useState(0);
  const [role, setRole] = useState('gutter');
  const { label, width } = devices[selected]!;
  const layout = scaleCatalog('layout');
  const lengthOf = (name: string) => {
    const token = layout.find((entry) => entry.name === name)!;
    // A maximum width shrinks to the room there is.
    return Math.min(width, measureAt(published(token), width));
  };
  const property = (name: string) => `--w-layout-${name}`;
  return (
    <div data-spacing-document="">
      <div className="sb-unstyled flex flex-wrap items-center gap-2 pb-3 text-body-sm">
        <span aria-hidden="true">Preview</span>
        <SegmentedFilter
          label="Preview"
          value={String(selected)}
          onValueChange={(value) => setSelected(Number(value))}
          options={devices.map((device, index) => ({ label: device.label, value: String(index) }))}
        />
      </div>
      <RulerBox
        longest={isVertical('layout', role) ? 0 : lengthOf(role)}
        className="mb-3 border border-border p-3"
        data-responsive-spacing-preview=""
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <BreakableCode text={property(role)} />
          <span>{rounded(lengthOf(role))} px</span>
        </div>
        <SpacingMeasure length={lengthOf(role)} vertical={isVertical('layout', role)} />
      </RulerBox>
      <DocsTable columns={['Role', `${label} (${width}px)`]}>
        <tbody>
          {responsiveRoles.map((name) => (
            <tr key={name}>
              <td>
                <button
                  type="button"
                  aria-pressed={role === name}
                  className={cn(
                    'min-h-6 cursor-pointer rounded-control border px-2 py-1',
                    role === name
                      ? 'border-accent bg-surface text-link'
                      : 'border-transparent text-fg',
                  )}
                  onClick={() => setRole(name)}
                >
                  <BreakableCode text={property(name)} />
                </button>
              </td>
              <td>{rounded(lengthOf(name))} px</td>
            </tr>
          ))}
        </tbody>
      </DocsTable>
    </div>
  );
}

const productColor = (name: string) => name.startsWith('chart-');

/** Every color role with its utilities and its light and dark value. */
export function ColorRoles({ product = false }: { product?: boolean }) {
  return (
    <DocsTable columns={['CSS custom property', 'Tailwind', 'Light', 'Dark']}>
      <tbody>
        {colorCatalog
          .filter(({ name }) => productColor(name) === product)
          .sort((a, b) => byName(a.name, b.name))
          .map(({ name, light, dark }) => (
            <tr key={name}>
              <td>
                <BreakableCode text={`--w-color-${name}`} />
              </td>
              <td>
                <Utilities utilities={tailwindUtilities(`--w-color-${name}`)} />
              </td>
              {[light, dark].map(({ css }, index) => (
                <PreviewCell key={modes[index]} inline>
                  <ColorValue value={css} inline />
                </PreviewCell>
              ))}
            </tr>
          ))}
      </tbody>
    </DocsTable>
  );
}

/** The raw palette the roles point at. Components never read it. */
export function Palette() {
  return (
    <DocsTable columns={['CSS custom property', 'Tailwind', 'Value']}>
      <tbody>
        {paletteCatalog.map(({ name, hex }) => (
          <tr key={name}>
            <td>
              <BreakableCode text={`--w-palette-${name}`} />
            </td>
            <td>
              <Utilities utilities={tailwindUtilities(`--w-palette-${name}`)} />
            </td>
            <td>
              <ColorValue value={hex} />
            </td>
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

type TextStyle = (typeof textStyleCatalog)[number];
const numericStyles = new Set(['stat-lg', 'stat-md', 'stat-sm', 'numeral', 'index', 'code-entry']);
const stylePart = (style: TextStyle, part: string) => `--w-font-${style.name}-${part}`;
const styleValue = (style: TextStyle, part: string) =>
  resolveVariable(stylePart(style, part), 'light');
const textStyles = (numeric: boolean) =>
  textStyleCatalog
    .filter(({ name }) => numericStyles.has(name) === numeric)
    .sort(
      (a, b) =>
        measureAt(styleValue(a, 'size'), WIDE) - measureAt(styleValue(b, 'size'), WIDE) ||
        byName(a.name, b.name),
    );

/** Every text style that is not a figure: its composition, its use and a sample at its size. */
export function TextStyles() {
  const columns = ['CSS custom property', 'Tailwind', 'Value', 'Use'];
  return (
    <DocsTable columns={columns}>
      <tbody>
        {textStyles(false).map((style) => (
          <Fragment key={style.name}>
            <tr>
              <td>
                <BreakableCode text={`--w-font-${style.name}-*`} />
              </td>
              <td>
                <BreakableCode text={`text-${style.name}`} />
              </td>
              <td>
                <span className="grid gap-1">
                  <BreakableCode text={`${style.family} ${style.weight}`} />
                  <BreakableCode text={`${styleValue(style, 'size')} / ${style.lineHeight}`} />
                  {style.textTransform !== 'none' && <code>{style.textTransform}</code>}
                </span>
              </td>
              <td>{style.description}</td>
            </tr>
            <tr>
              <td colSpan={columns.length}>
                {/* An inline sample would sit on the line of the cell, taller than a small style. */}
                <span className={`sb-unstyled block text-fg w-text--${style.name}`}>Lúmina W</span>
              </td>
            </tr>
          </Fragment>
        ))}
      </tbody>
    </DocsTable>
  );
}

function TextSizeTable({ numeric = false }: { numeric?: boolean }) {
  return (
    <DocsTable columns={['CSS custom property', 'Tailwind', 'Size', 'Line height', 'Preview']}>
      <tbody>
        {textStyles(numeric).map((style) => (
          <tr key={style.name}>
            <td>
              <div className="grid gap-1">
                <BreakableCode text={stylePart(style, 'size')} />
                <BreakableCode text={stylePart(style, 'line-height')} />
              </div>
            </td>
            <td>
              <BreakableCode text={`text-${style.name}`} />
            </td>
            <td>
              <BreakableCode text={styleValue(style, 'size')} />
            </td>
            <td>
              <code>{style.lineHeight}</code>
            </td>
            <td>
              <span
                className={`sb-unstyled block text-fg w-text--${style.name}`}
                data-type-sample=""
              >
                {numeric ? '128' : 'Aa'}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

export function TypeSpecimens() {
  return <TextSizeTable />;
}

export function NumericSpecimens() {
  return <TextSizeTable numeric />;
}

/** The letter spacing each text style carries, from the tightest to the widest. */
export function LetterSpacings() {
  const spacing = (style: TextStyle) => parseFloat(style.letterSpacing);
  return (
    <DocsTable columns={['CSS custom property', 'Tailwind', 'Value', 'Preview']}>
      <tbody>
        {[...textStyleCatalog]
          .sort((a, b) => spacing(a) - spacing(b) || byName(a.name, b.name))
          .map((style) => (
            <tr key={style.name}>
              <td>
                <BreakableCode text={stylePart(style, 'letter-spacing')} />
              </td>
              <td>
                <BreakableCode text={`text-${style.name}`} />
              </td>
              <td>
                <code>{style.letterSpacing}</code>
              </td>
              <td>
                <span
                  className="sb-unstyled text-body-lg text-fg"
                  style={{
                    fontFamily: `var(${stylePart(style, 'family')})`,
                    letterSpacing: `var(${stylePart(style, 'letter-spacing')})`,
                  }}
                >
                  Aa 123
                </span>
              </td>
            </tr>
          ))}
      </tbody>
    </DocsTable>
  );
}

const PLAYS_ONCE = 'Duration 0 ms, plays once';
const REDUCED_MOTION = '@media (prefers-reduced-motion: reduce)';

/** The body of every reduced-motion block of a stylesheet, joined. */
function reducedMotionRules(css: string): string {
  return css
    .split(REDUCED_MOTION)
    .slice(1)
    .map((rest) => {
      let depth = 0;
      for (let index = 0; index < rest.length; index += 1) {
        if (rest[index] === '{') depth += 1;
        if (rest[index] === '}' && (depth -= 1) === 0) return rest.slice(0, index);
      }
      return rest;
    })
    .join('\n');
}

/** The source of each component, by its path. */
const componentSources = import.meta.glob<string>(
  ['@/components/**/*.tsx', '!@/components/**/*.{stories,test}.tsx'],
  { eager: true, import: 'default', query: '?raw' },
);

/** Every animation a component runs through its classes, with the name of the component. */
function classAnimations(sources: Record<string, string>) {
  return Object.entries(sources).flatMap(([path, source]) =>
    Array.from(
      source.matchAll(/animate-\[(w-[a-z-]+)_([^\]]+)\]/g),
      ([, keyframes = '', timing = '']) => ({
        keyframes,
        part: /export function (\w+)/.exec(source)?.[1] ?? path,
        value: timing.replaceAll('_', ' '),
        reduced: source.includes('motion-reduce:animate-none') ? 'Stopped' : PLAYS_ONCE,
      }),
    ),
  );
}

/** Every animation the components run, in the stylesheet or in their classes. */
export function componentAnimations(source: string, sources = componentSources) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const reduced = reducedMotionRules(css);
  const rules = css.matchAll(/([^{};]+)\{([^{}]*?\banimation:\s*(w-[a-z-]+)([^;]*);[^{}]*)\}/g);
  const styled = Array.from(rules, ([, selector = '', , keyframes = '', timing = '']) => {
    const part = selector.replace(/\s+/g, ' ').trim();
    const stopped = new RegExp(`\\${part.split(' ').at(-1)} \\{[^}]*animation: none`);
    return {
      keyframes,
      part,
      value: timing.replace(/\s+/g, ' ').trim(),
      reduced: stopped.test(reduced) ? 'Stopped' : PLAYS_ONCE,
    };
  });
  return [...styled, ...classAnimations(sources)].sort(
    (a, b) => byName(a.keyframes, b.keyframes) || byName(a.part, b.part),
  );
}

export function AnimationTable({ uses }: { uses: Record<string, string> }) {
  return (
    <DocsTable columns={['Keyframes', 'Component or selector', 'Value', 'Reduced motion', 'Use']}>
      <tbody>
        {componentAnimations(componentCss).map(({ keyframes, part, value, reduced }) => (
          <tr key={`${keyframes} ${part}`}>
            <td>
              <BreakableCode text={keyframes} />
            </td>
            <td>
              <BreakableCode text={part} />
            </td>
            <td>
              <InlineValue text={value} at={/\s+(?![^(]*\))/} />
            </td>
            <td>{reduced}</td>
            <td>{uses[keyframes]}</td>
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

export function IconCatalog() {
  const icons = {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    Bell,
    Briefcase,
    Calculator,
    Calendar,
    Check,
    ChevronDown,
    ChevronUp,
    ChevronsUpDown,
    Circle,
    CircleAlert,
    CircleCheck,
    CircleDot,
    CircleMinus,
    Clock,
    CloudUpload,
    Code,
    Copy,
    CornerDownRight,
    Cpu,
    EllipsisVertical,
    ExternalLink,
    Eye,
    EyeOff,
    FileText,
    LifeBuoy,
    Link,
    List,
    ListOrdered,
    LoaderCircle,
    Lock,
    LogOut,
    Heading2,
    Heading3,
    Info,
    Mail,
    Menu,
    Moon,
    Package,
    Pencil,
    Play,
    Plus,
    Quote,
    RefreshCw,
    Save,
    Search,
    Send,
    ShieldCheck,
    Sparkles,
    Sun,
    Trash2,
    Upload,
    User,
    UserPlus,
    Users,
    ChevronRight,
    Share2,
    TriangleAlert,
    ChevronLeft,
    Ellipsis,
    Italic,
    LayoutGrid,
    CreditCard,
    Settings,
    Bold,
    Bookmark,
    BookmarkCheck,
    Archive,
    X,
  };
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {Object.entries(icons).map(([name, icon]) => (
        <li className="flex min-w-0 items-center gap-2" key={name}>
          <Icon icon={icon} size="lg" />
          {/* A long name such as CornerDownRight wraps between its words on a phone. */}
          <BreakableCode className="min-w-0" text={name} />
        </li>
      ))}
    </ul>
  );
}

/** The company marks the package publishes, which Lucide does not have. */
export function ProductIcons({ uses }: { uses: Record<keyof typeof brandIcons, string> }) {
  return (
    <DocsTable columns={['Export', 'File', 'Use', 'Preview']}>
      <tbody>
        {(Object.keys(brandIcons) as (keyof typeof brandIcons)[]).map((name) => (
          <tr key={name}>
            <td>
              <BreakableCode text={`brandIcons.${name}`} />
            </td>
            <td>
              <BreakableCode text={`icons/logo-${name}.svg`} />
            </td>
            <td>{uses[name]}</td>
            <PreviewCell>
              <Icon icon={brandIcons[name]} size="lg" />
            </PreviewCell>
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

type ContrastKind = 'decorative' | 'non-text' | 'text';
const minimumContrast = { 'non-text': 3, text: 4.5 };

function PairPreview({
  foreground,
  background,
  mode,
  kind,
}: ContrastPair & { mode: Mode; kind: ContrastKind }) {
  const fill = `var(--w-color-${background})`;
  return (
    <div
      data-theme={mode}
      data-contrast-pair=""
      className="sb-unstyled grid min-h-10 place-items-center border border-border bg-canvas p-2"
      // A translucent role is painted over the canvas of its mode, as on a page.
      style={{
        backgroundImage: `linear-gradient(${fill}, ${fill})`,
        color: `var(--w-color-${foreground})`,
      }}
    >
      {kind === 'text' ? (
        <span aria-hidden="true" className="text-body-lg">
          Aa
        </span>
      ) : kind === 'non-text' ? (
        <Icon icon={Search} size="lg" />
      ) : (
        <span aria-hidden="true" className="block size-6 bg-current" />
      )}
    </div>
  );
}

const iconVariants: [label: string, foreground: string, background: string][] = [
  ['Default', 'text-primary', 'bg-canvas'],
  ['Default', 'text-primary', 'bg-surface'],
  ['Default', 'text-primary', 'bg-subtle'],
  ['Default, in a field', 'text-primary', 'bg-input'],
  ['Muted', 'text-secondary', 'bg-surface'],
  ['Link', 'text-link', 'bg-canvas'],
  ['Link', 'text-link', 'bg-surface'],
  ['Accent', 'accent', 'bg-surface'],
  ['Selected', 'text-accent', 'accent-subtle'],
  ['Inverse', 'text-inverse', 'bg-inverse'],
  ['On action', 'text-on-action', 'action-primary'],
  ['On danger action', 'text-on-action', 'action-danger'],
  ['Success', 'status-success', 'bg-surface'],
  ['Success message', 'status-success', 'status-success-subtle'],
  ['Warning', 'status-warning', 'bg-surface'],
  ['Warning message', 'status-warning', 'status-warning-subtle'],
  ['Danger', 'status-danger', 'bg-surface'],
  ['Danger message', 'status-danger', 'status-danger-subtle'],
  ['Information', 'status-info', 'bg-surface'],
  ['Information message', 'status-info', 'status-info-subtle'],
];

export function IconColors() {
  return (
    <DocsTable columns={['Use', 'Icon / background', 'Light', 'Dark']}>
      <tbody>
        {iconVariants.map(([label, foreground, background]) => (
          <tr key={`${foreground}/${background}`}>
            <td>{label}</td>
            <td>
              <BreakableCode className="block" text={foreground} />
              <BreakableCode className="block" text={background} />
            </td>
            {modes.map((mode) => (
              <PreviewCell key={mode} inline>
                <PairPreview {...{ foreground, background, mode }} kind="non-text" />
                <span>{pairContrast({ foreground, background }, mode).toFixed(2)}:1</span>
              </PreviewCell>
            ))}
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

const contrastLabel: Record<ContrastKind, string> = {
  decorative: 'Decorative',
  'non-text': '3:1',
  text: '4.5:1',
};

/** The pairs the tests check, with the ratio each one reaches in light and dark. */
export function ContrastPairs() {
  const pairs = [
    ...textPairs.map((pair) => ({ ...pair, kind: 'text' as const })),
    ...nonTextPairs.map((pair) => ({ ...pair, kind: 'non-text' as const })),
    ...decorativePairs.map((pair) => ({ ...pair, kind: 'decorative' as const })),
  ].sort((a, b) => byName(a.foreground, b.foreground) || byName(a.background, b.background));
  return (
    <DocsTable columns={['Foreground / background', 'Minimum', 'Light', 'Dark']}>
      <tbody>
        {pairs.map(({ foreground, background, kind }) => (
          <tr key={`${foreground}/${background}`}>
            <td>
              <BreakableCode className="block" text={`--w-color-${foreground}`} />
              <BreakableCode className="block" text={`--w-color-${background}`} />
            </td>
            <td>{contrastLabel[kind]}</td>
            {modes.map((mode) => {
              const ratio = pairContrast({ foreground, background }, mode);
              const result =
                kind === 'decorative'
                  ? 'not required'
                  : ratio >= minimumContrast[kind]
                    ? 'Pass'
                    : 'Below minimum';
              return (
                <PreviewCell key={mode} inline>
                  <PairPreview {...{ foreground, background, mode, kind }} />
                  <span>
                    {ratio.toFixed(2)}:1 ({result})
                  </span>
                </PreviewCell>
              );
            })}
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

const canvasLabel: Record<Mode, string> = { light: 'Light canvas', dark: 'Dark canvas' };
const brandModes = brands.flatMap((brand) => modes.map((mode) => ({ brand, mode })));

/** A mark on the canvas of a mode, drawn with the same theme tokens as the interface. */
export function MarkTile({
  brand,
  mode,
  alt = '',
}: {
  brand: BrandName;
  mode: Mode;
  alt?: string;
}) {
  return (
    <div data-theme={mode} className="grid place-items-center border border-border bg-canvas p-4">
      <img
        src={`brands/${brand}/logo-256.webp`}
        alt={alt}
        className="h-12 w-auto"
        style={unclamped}
      />
    </div>
  );
}

export function BrandMarks() {
  return (
    <DocsTable columns={['Mark', 'Export', 'Surface', 'Preview']}>
      <tbody>
        {brandModes.map(({ brand, mode }) => (
          <tr key={`${brand} ${mode}`}>
            <td>{brandNames[brand]}</td>
            <td>
              <BreakableCode text={`brands/${brand}/logo-256.webp`} />
            </td>
            <td>{canvasLabel[mode]}</td>
            <PreviewCell>
              <MarkTile brand={brand} mode={mode} alt={brandNames[brand]} />
            </PreviewCell>
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

export function BrandContrast() {
  const canvas = colorCatalog.find(({ name }) => name === 'bg-canvas')!;
  const ratio = (color: string, mode: Mode) => `${contrast(color, canvas[mode].hex).toFixed(2)}:1`;
  return (
    <DocsTable
      columns={['Mark', 'Background', 'Lightest part', 'Main part', 'Darkest part', 'Preview']}
    >
      <tbody>
        {brandModes.map(({ brand, mode }) => (
          <tr key={`${brand} ${mode}`}>
            <td>{brandNames[brand]}</td>
            <td>{canvasLabel[mode]}</td>
            <td>{ratio(markColors[brand].lightest, mode)}</td>
            <td>{ratio(markColors[brand].main, mode)}</td>
            <td>{ratio(markColors[brand].darkest, mode)}</td>
            <PreviewCell>
              <MarkTile brand={brand} mode={mode} />
            </PreviewCell>
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

const px = (side: number) => `${side} × ${side}`;
const brandFormats: Record<BrandFile, string> = {
  'apple-touch-icon.png': `PNG, ${px(180)}`,
  'favicon-16x16.png': `PNG, ${px(16)}`,
  'favicon-32x32.png': `PNG, ${px(32)}`,
  'favicon.ico': `ICO, ${[16, 32, 48].map(px).join(', ')}`,
  'icon-192.png': `PNG, ${px(192)}`,
  'icon-512.png': `PNG, ${px(512)}`,
  'icon-maskable-192.png': `PNG, ${px(192)}`,
  'icon-maskable-512.png': `PNG, ${px(512)}`,
  'logo-128.webp': 'WebP, longest side 128',
  'logo-256.webp': 'WebP, longest side 256',
  'logo-512.png': 'PNG, longest side 512',
  'logo-512.webp': 'WebP, longest side 512',
  'og-image.png': 'PNG, 1200 × 630',
};

/** Every file a brand publishes, with the artwork of each brand. */
export function BrandFiles() {
  return (
    <DocsTable columns={['File', 'Format and size', 'Use', 'Preview']}>
      <tbody>
        {brandFiles.map((file) => (
          <tr key={file}>
            <td>
              <span className="block">{file}</span>
              <BreakableCode className="block" text={`@luminaw/ui/brands/<brand>/${file}`} />
            </td>
            <td>{brandFormats[file]}</td>
            <td>{brandFileUsage[file]}</td>
            <PreviewCell>
              {brands.map((brand) => (
                <a href={`brands/${brand}/${file}`} key={brand}>
                  <img
                    src={`brands/${brand}/${file}`}
                    alt={`${brandNames[brand]}, ${file}`}
                    className={cn('w-auto', file.startsWith('favicon') ? 'h-6' : 'h-12')}
                    style={unclamped}
                  />
                </a>
              ))}
            </PreviewCell>
          </tr>
        ))}
      </tbody>
    </DocsTable>
  );
}

/*
 * Blocks of the component pages. The token names come from the page and every value they print
 * is read from the generated stylesheets.
 */

/**
 * The table cell of a preview column: it wraps its example and centers it both ways.
 * `inline` (the Light and Dark columns of Foundations) keeps the example and its value side by
 * side on one row, never wrapped.
 */
export function PreviewCell({
  children,
  label,
  inline = false,
}: {
  children: ReactNode;
  label?: string;
  inline?: boolean;
}) {
  return (
    <td data-preview-cell="" data-label={label} data-inline-cell={inline ? '' : undefined}>
      <div
        className={
          inline
            ? 'flex flex-row flex-nowrap items-center justify-center gap-2 whitespace-nowrap text-center'
            : 'flex flex-col items-center justify-center gap-2 text-center'
        }
      >
        {children}
      </div>
    </td>
  );
}

export function PracticeExample({
  children,
  mode,
}: {
  children: ReactNode;
  mode?: 'light' | 'dark';
}) {
  return (
    // Inert: a sample is shown, not used, so its controls are neither focusable nor announced.
    <div
      inert
      data-practice-example=""
      data-theme={mode}
      // Owner rule: everything in a Do and don't example is centered both ways.
      className="sb-unstyled mt-2 flex flex-wrap items-center justify-center rounded-sm border border-border bg-surface p-3 text-center text-fg"
    >
      {children}
    </div>
  );
}

const publishedVariables = new Set(
  Array.from(tokenCss.matchAll(/(--w-[a-z0-9-]+):/g), ([, name]) => name),
);
const themeAliases = Array.from(
  themeCss.matchAll(/--([a-z0-9-]+):\s*var\((--w-[a-z0-9-]+)\)/g),
  ([, alias = '', variable = '']) => ({ alias, variable }),
);

/** The Tailwind utilities the theme maps a token to; none when only the custom property exists. */
function tailwindUtilities(variable: string): string[] {
  // The breakpoints other than `nav` equal Tailwind's own, so their variants exist without an alias.
  if (variable.startsWith('--w-breakpoint-'))
    return [`${variable.slice('--w-breakpoint-'.length)}:`];
  return themeAliases
    .filter((entry) => entry.variable === variable)
    .flatMap(({ alias }) => {
      if (alias.startsWith('color-')) {
        const color = alias.slice('color-'.length);
        if (color === 'focus') return ['outline-focus'];
        if (color.startsWith('border')) return [`border-${color}`];
        if (/^(fg|on-|link)|-text$/.test(color)) return [`text-${color}`];
        if (/^(canvas|surface|subtle|header|inverse|scrim|action)|-subtle$/.test(color))
          return [`bg-${color}`];
        return [`bg-${color}`, `text-${color}`];
      }
      if (alias.startsWith('radius-')) return [`rounded-${alias.slice('radius-'.length)}`];
      if (alias.startsWith('container-')) return [`max-w-${alias.slice('container-'.length)}`];
      if (alias.startsWith('spacing-')) {
        const size = alias.slice('spacing-'.length);
        if (size === 'gutter') return ['px-gutter'];
        if (size.startsWith('section')) return [`py-${size}`];
        return [`${/^(control|header)/.test(size) ? 'h' : 'size'}-${size}`];
      }
      return [alias];
    });
}

/**
 * The pieces of a code token split after each separator (`-`, `_`, `.`, `/`, `:`, and the `<` that opens
 * a type argument) that follows a word, and before each capital that follows a lower-case letter,
 * so `--w-color-action-hover` breaks only at its dashes, `approved_target` after its underscore, `ReactElement<{ … }>` after its `<`, an
 * arbitrary value such as `w-[calc(100%-2*var(--w-space-4))]` before its `[` and after each `(`, and a
 * long type name such as `BacklogItemRowRenameField` between its words, never inside one.
 */
export function separatorBreaks(text: string): string[] {
  return text.split(
    /(?<=[A-Za-z0-9*][-_./:<]+)(?=[A-Za-z0-9*{'"])|(?<=[a-z])(?=[A-Z])|(?<=[A-Za-z0-9*][-_]+)(?=\[)|(?<=[A-Za-z0-9]\()(?=[A-Za-z0-9-])/,
  );
}

/** Code in a docs table: it wraps only at its separators, through a `<wbr>` after each one. */
export function BreakableCode({ text, className }: { text: string; className?: string }) {
  return (
    <code className={className} data-breakable-code="">
      {separatorBreaks(text).map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <wbr />}
          {part}
        </Fragment>
      ))}
    </code>
  );
}

/** A color swatch with its value; `inline` (Foundations Light and Dark cells) keeps both on one line. */
function ColorValue({ value, inline = false }: { value: string; inline?: boolean }) {
  return (
    <span
      className={cn('inline-flex items-center justify-center gap-2', inline ? '' : 'flex-wrap')}
    >
      <span
        aria-hidden="true"
        className="inline-block size-6 shrink-0 border border-border-strong"
        style={{ backgroundColor: value }}
      />
      {inline ? (
        <code style={{ whiteSpace: 'nowrap' }}>{value}</code>
      ) : (
        <BreakableCode text={value} />
      )}
    </span>
  );
}

function modeVariables(selector: string): Map<string, string> {
  const block = tokenCss.split(selector)[1]?.split('}')[0] ?? '';
  return new Map(
    Array.from(block.matchAll(/(--w-[a-z0-9-]+):\s*([^;]+);/g), ([, name = '', value = '']) => [
      name,
      value.trim(),
    ]),
  );
}

const lightVariables = modeVariables('[data-theme="light"] {');
const darkVariables = modeVariables('[data-theme="dark"] {');

function resolveVariable(variable: string, mode: 'light' | 'dark'): string {
  const value =
    (mode === 'dark' ? darkVariables.get(variable) : undefined) ?? lightVariables.get(variable);
  if (value === undefined) throw new Error(`Unpublished token: ${variable}`);
  return value.replace(/var\((--w-[a-z0-9-]+)\)/g, (_, inner: string) =>
    resolveVariable(inner, mode),
  );
}

/** A text style is one token in the source and one custom property per part in CSS. */
const isTextStyle = (variable: string) =>
  !publishedVariables.has(variable) && publishedVariables.has(`${variable}-size`);

function TokenValue({ variable, mode }: { variable: string; mode: 'light' | 'dark' }) {
  if (isTextStyle(variable)) {
    const part = (name: string) => resolveVariable(`${variable}-${name}`, mode);
    return <BreakableCode text={`${part('size')}/${part('line-height')}, ${part('weight')}`} />;
  }
  const value = resolveVariable(variable, mode);
  return variable.startsWith('--w-color-') ? (
    <ColorValue value={value} />
  ) : (
    <BreakableCode text={value} />
  );
}

function ComponentTokenUtilities({ variable }: { variable: string }) {
  if (isTextStyle(variable))
    return <BreakableCode text={`text-${variable.slice('--w-font-'.length)}`} />;
  if (!publishedVariables.has(variable)) throw new Error(`Unpublished token: ${variable}`);
  return <Utilities utilities={tailwindUtilities(variable)} />;
}

/**
 * One row of a ComponentTokens table: a token the part reads, a value written in the component
 * (`utility` and `value`, no token), or neither when the linked `component` draws the part.
 */
export type ComponentTokenRow = {
  /** The part of the component, as Anatomy names it. */
  part: string;
  /** The Storybook title of the library component that makes the part, such as `Atoms/Icon`. */
  component?: string;
  /** The `--w-*` token the part reads. */
  token?: string;
  /** The Tailwind class the component writes, in place of the utilities of the token. */
  utility?: string;
  /** The value of a part with no token, the same in both modes. */
  value?: string;
};

/**
 * The docs link of a library component from its Storybook title (`Atoms/Icon`); a long name such
 * as SegmentedControl wraps between its words.
 */
function ComponentLink({ title }: { title: string }) {
  const id = title.toLowerCase().replace(/\s+/g, '').replace(/\//g, '-');
  return (
    <AnchorMdx href={`?path=/docs/${id}--docs`} target="_self">
      {separatorBreaks(title.split('/').pop() ?? title).map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <wbr />}
          {part}
        </Fragment>
      ))}
    </AnchorMdx>
  );
}

function RowValue({ row, mode }: { row: ComponentTokenRow; mode: 'light' | 'dark' }) {
  if (row.token) return <TokenValue variable={row.token} mode={mode} />;
  return row.value ? <BreakableCode text={row.value} /> : null;
}

/**
 * The column widths of every ComponentTokens table, the same on every page, sized so the longest
 * real content (a `--w-color-*` property, two utilities, a swatch and its hex) fits.
 */
const componentTokenWidths = {
  plain: ['18%', '26%', '22%', '17%', '17%'],
  withComponent: ['14%', '15%', '22%', '17%', '16%', '16%'],
};

/**
 * The tokens a component part reads, with both mode values read from tokens.css. With
 * `componentColumn`, a Component column after Part links the library component of each part.
 */
export function ComponentTokens({
  rows,
  componentColumn = false,
}: {
  rows: ComponentTokenRow[];
  componentColumn?: boolean;
}) {
  return (
    <div className="max-w-full" data-component-tokens="">
      <table className="w-full" data-table-kind="component-tokens">
        <colgroup>
          {(componentColumn ? componentTokenWidths.withComponent : componentTokenWidths.plain).map(
            (width, index) => (
              <col key={index} style={{ width }} />
            ),
          )}
        </colgroup>
        <thead>
          <tr>
            <th>Part</th>
            {componentColumn && <th>Component</th>}
            <th>CSS custom property</th>
            <th>Tailwind</th>
            <th>Light</th>
            <th>Dark</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.part}-${row.token ?? row.utility ?? row.component ?? ''}`}>
              <td data-label="Part">{row.part}</td>
              {componentColumn && (
                <td data-label="Component">
                  {row.component && <ComponentLink title={row.component} />}
                </td>
              )}
              <td data-label="CSS custom property">
                {row.token && <BreakableCode text={row.token} />}
              </td>
              <td data-label="Tailwind">
                {row.utility ? (
                  <BreakableCode text={row.utility} />
                ) : (
                  row.token && <ComponentTokenUtilities variable={row.token} />
                )}
              </td>
              <PreviewCell label="Light">
                <RowValue row={row} mode="light" />
              </PreviewCell>
              <PreviewCell label="Dark">
                <RowValue row={row} mode="dark" />
              </PreviewCell>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type StoryExport = ComponentProps<typeof Story>['of'];

type PropArgType = {
  description?: string;
  name: string;
  table?: {
    defaultValue?: { summary?: string };
    disable?: boolean;
    type?: { summary?: string };
  };
  type?: { required?: boolean };
};

/** A prop description from its JSDoc, with each `backtick` span drawn as inline code. */
function WithInlineCode({ text }: { text: string }) {
  return text
    .split(/(`[^`]+`)/)
    .map((part, index) =>
      part.startsWith('`') && part.endsWith('`') && part.length > 1 ? (
        <BreakableCode key={index} text={part.slice(1, -1)} />
      ) : (
        part
      ),
    );
}

/**
 * What to show for props docgen leaves without a description or type: native HTML attributes and
 * the shared state props. A component's own JSDoc always wins.
 */
const propFallbacks: Record<string, { description: string; type: string }> = {
  'aria-label': {
    description: 'The accessible name when no visible text names it.',
    type: 'string',
  },
  'aria-labelledby': { description: 'The id of the visible text that names it.', type: 'string' },
  autoComplete: {
    description: 'The autofill hint, such as `email` or `current-password`.',
    type: 'string',
  },
  children: {
    description: 'The content, passed by the product in its language.',
    type: 'ReactNode',
  },
  className: {
    description:
      'Extra classes for layout, such as width or margin; never to restyle the component.',
    type: 'string',
  },
  defaultValue: {
    description: 'The starting value when the component is uncontrolled.',
    type: 'string',
  },
  disabled: {
    description: 'Keeps the control focusable but inert; it then needs `disabledReason`.',
    type: 'boolean',
  },
  disabledReason: {
    description: 'Why the control is disabled, shown in a tooltip on hover and on focus.',
    type: 'string',
  },
  fullWidth: { description: 'Stretches it to the width of its container.', type: 'boolean' },
  href: { description: 'The address the link opens.', type: 'string' },
  id: { description: 'The id a visible Label points at with `htmlFor`.', type: 'string' },
  loading: {
    description:
      'Shows a spinner and blocks the action while it runs; it then needs `loadingReason`.',
    type: 'boolean',
  },
  loadingReason: {
    description: 'Why the control is waiting, shown in a tooltip on hover and on focus.',
    type: 'string',
  },
  name: { description: 'The form field name sent with the value.', type: 'string' },
  placeholder: {
    description: 'An example of the value; never a replacement for the label.',
    type: 'string',
  },
  readOnly: {
    description: 'Shows the value without letting it change; it then needs `readOnlyReason`.',
    type: 'boolean',
  },
  readOnlyReason: {
    description: 'Why the value cannot be edited, shown in a tooltip on hover and on focus.',
    type: 'string',
  },
};

/**
 * The props of a component, with a Required column. `requiredWhen` names the props a type union
 * makes required only in some cases, which react-docgen reports as optional.
 */
export function PropsTable({
  of,
  requiredWhen = {},
}: {
  of: ComponentProps<typeof Story>['of'] | Record<string, unknown>;
  requiredWhen?: Record<string, string>;
}) {
  const resolved = useOf(of as Parameters<typeof useOf>[0], ['meta']);
  const argTypes = (resolved.preparedMeta.argTypes ?? {}) as Record<string, PropArgType>;
  const rows = Object.values(argTypes)
    .filter((argType) => !argType.table?.disable)
    .map((argType) => {
      const fallback = propFallbacks[argType.name];
      const type = argType.table?.type?.summary;
      return {
        ...argType,
        description: argType.description?.trim() || fallback?.description,
        required: Boolean(argType.type?.required),
        typeSummary: type && type !== 'unknown' ? type : (fallback?.type ?? type),
      };
    })
    .sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name));
  return (
    <div className="max-w-full" data-props-table="">
      <table className="w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Required</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td data-label="Name">
                <BreakableCode text={row.name} />
              </td>
              <td data-label="Required">
                {row.required ? 'Required' : (requiredWhen[row.name] ?? 'Optional')}
              </td>
              <td data-label="Type">
                <BreakableCode text={row.typeSummary ?? 'unknown'} />
              </td>
              <td data-label="Default">
                {row.table?.defaultValue?.summary ? (
                  <BreakableCode text={row.table.defaultValue.summary} />
                ) : (
                  'None'
                )}
              </td>
              <td data-label="Description">
                <WithInlineCode text={row.description ?? ''} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const pseudoStates: Record<string, string> = {
  active: 'active',
  focus: 'focus',
  focusVisible: 'focus-visible',
  focusWithin: 'focus-within',
  hover: 'hover',
};

/**
 * The pseudo-states addon marks only the first render of a story, so each card marks the
 * elements its story names (`pseudo: { hover: ['button'] }`) itself, in both themes.
 */
function usePseudoStates(of: StoryExport) {
  const ref = useRef<HTMLDivElement>(null);
  const pseudo = (of as { parameters?: { pseudo?: Record<string, unknown> } } | undefined)
    ?.parameters?.pseudo;
  useEffect(() => {
    const card = ref.current;
    if (!card || !pseudo) return;
    const apply = () => {
      for (const [state, selectors] of Object.entries(pseudo)) {
        const name = pseudoStates[state];
        if (!name) continue;
        const list =
          typeof selectors === 'string' ? [selectors] : Array.isArray(selectors) ? selectors : [];
        for (const selector of list)
          for (const element of card.querySelectorAll(String(selector)))
            element.classList.add(`pseudo-${name}`);
      }
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(card, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pseudo]);
  return ref;
}

function ThemeCard({ of, mode }: { of: StoryExport; mode: 'light' | 'dark' }) {
  const ref = usePseudoStates(of);
  // The card scopes the theme, so every token inside resolves to this mode's value.
  return (
    <div
      ref={ref}
      data-theme={mode}
      data-theme-preview={mode}
      className="sb-unstyled overflow-hidden rounded-surface border border-border bg-canvas text-fg"
    >
      <Story of={of} />
    </div>
  );
}

/** The light rendering, then the dark one below it, each the full width. */
function StackedThemes({ of }: { of: StoryExport }) {
  return (
    <div data-desktop-preview="" className="grid gap-3">
      <ThemeFigures of={of} />
    </div>
  );
}

function ThemeFigures({ of }: { of: StoryExport }) {
  return (['light', 'dark'] as const).map((mode) => (
    <figure key={mode} className="m-0 grid content-start gap-1">
      <figcaption className="text-caption text-fg-muted">
        {mode === 'light' ? 'Light' : 'Dark'}
      </figcaption>
      <ThemeCard of={of} mode={mode} />
    </figure>
  ));
}

/**
 * A story rendered in the light and the dark theme. `cards` puts them side by side; `rows` puts
 * them one above the other, each the full width (organisms, templates and wide molecules);
 * `light` is the light one alone, with no caption (Anatomy).
 */
export function ThemePreview({
  of,
  layout = 'cards',
}: {
  of: StoryExport;
  layout?: 'cards' | 'rows' | 'light';
}) {
  if (layout === 'light')
    return (
      <div className="my-4" data-light-preview="">
        <ThemeCard of={of} mode="light" />
      </div>
    );
  // Cards sit side by side only when the docs column is at least 640 px wide; below it they stack,
  // light above dark, so no card is narrower than its story and nothing is clipped.
  return (
    <div className="@container my-4">
      <div className={cn('grid gap-3', layout === 'cards' && '@min-[40rem]:grid-cols-2')}>
        <ThemeFigures of={of} />
      </div>
    </div>
  );
}

/** A desktop layout, drawn on the DesktopFrame: the full width of the page, light above dark. */
export function DesktopPreview({ of }: { of: StoryExport }) {
  return (
    <div className="my-4">
      <StackedThemes of={of} />
    </div>
  );
}
