import { AnchorMdx, Story, useOf } from '@storybook/addon-docs/blocks';
import {
  Fragment,
  useEffect,
  useRef,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Icon, iconNames } from '@/components/atoms/icon/icon';
import { type BrandFile, brandFiles, brands } from '@/brands';
import { cn } from '@/lib/cn';
import themeCss from '@/styles/theme.css?raw';
import tokenCss from '@/styles/tokens.css?raw';
import {
  colorCatalog,
  groupDescription,
  paletteCatalog,
  scaleCatalog,
  textStyleCatalog,
  type ScaleGroup,
} from '@/tokens/catalog';
import { modes, pairContrast, type ContrastPair } from '@/tokens/contrast';
import { brandFileUsage } from '@/tokens/usage';

/*
 * Blocks of the Foundations pages in Storybook. Every value they print comes from the token
 * source through the catalog, so a page cannot drift from the tokens. Not part of the package.
 */

/** Opts a block out of the Storybook docs typography, so it shows the library's own. */
function Block({ children }: { children: ReactNode }) {
  return <div className="sb-unstyled my-6 font-body text-fg">{children}</div>;
}

const cell = 'border-b border-border px-3 py-2 text-center align-middle text-caption';
const head = `${cell} text-label-sm uppercase text-fg-muted`;

function Table({ columns, children }: { columns: string[]; children: ReactNode }) {
  return (
    <div className="border border-border bg-surface">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map((column) => (
              <th className={head} key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** Every colour role with its light and dark value, painted on that mode's canvas. */
export function ColorRoles({ filter }: { filter?: (name: string) => boolean }) {
  const roles = filter ? colorCatalog.filter((role) => filter(role.name)) : colorCatalog;
  return (
    <Block>
      <ul className="grid gap-4 md:grid-cols-2">
        {roles.map((role) => (
          <li className="grid gap-3 border border-border bg-surface p-4" key={role.name}>
            <div className="grid grid-cols-2 gap-3">
              {modes.map((mode) => (
                <div className="grid gap-1" key={mode}>
                  <span
                    aria-hidden="true"
                    className="block h-12 border border-border bg-canvas"
                    data-surface={mode}
                    style={{
                      backgroundImage: `linear-gradient(var(--w-color-${role.name}), var(--w-color-${role.name}))`,
                    }}
                  />
                  <span className="font-mono text-caption-sm text-fg-muted">
                    {mode}: {role[mode].alias?.replace('palette.', '') ?? role[mode].css}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <p className="font-mono text-caption text-fg">--w-color-{role.name}</p>
              <p className="text-caption text-fg-muted">{role.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  );
}

/** The raw palette. It feeds the colour roles; components never read it. */
export function Palette() {
  return (
    <Block>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {paletteCatalog.map((entry) => (
          <li className="grid content-start gap-2 text-caption" key={entry.name}>
            <span
              aria-hidden="true"
              className="block h-14 border border-border"
              style={{ background: entry.hex }}
            />
            <span className="font-mono text-fg">
              {entry.name} {entry.hex}
            </span>
            <span className="text-fg-muted">{entry.description}</span>
          </li>
        ))}
      </ul>
    </Block>
  );
}

/** The pairs the tests check, with the ratio each one reaches in light and dark. */
export function ContrastPairs({ pairs, minimum }: { pairs: ContrastPair[]; minimum: number }) {
  return (
    <Block>
      <Table columns={['Foreground', 'Background', 'Light', 'Dark', 'Minimum']}>
        {pairs.map((pair) => (
          <tr key={`${pair.foreground}/${pair.background}`}>
            <td className={`${cell} font-mono`}>{pair.foreground}</td>
            <td className={`${cell} font-mono`}>{pair.background}</td>
            {modes.map((mode) => (
              <td className={cell} key={mode}>
                <span
                  className="inline-block border border-border px-2 py-1 font-mono"
                  data-surface={mode}
                  style={{
                    backgroundColor: `var(--w-color-bg-canvas)`,
                    backgroundImage: `linear-gradient(var(--w-color-${pair.background}), var(--w-color-${pair.background}))`,
                    color: `var(--w-color-${pair.foreground})`,
                  }}
                >
                  {pairContrast(pair, mode).toFixed(2)}:1
                </span>
              </td>
            ))}
            <td className={cell}>{minimum}:1</td>
          </tr>
        ))}
      </Table>
    </Block>
  );
}

/** Every text style, set in itself, with its specification and where it goes. */
export function TypeSpecimens() {
  return (
    <Block>
      <div className="grid gap-8">
        {textStyleCatalog.map((style) => (
          <section className="grid gap-2 border-b border-border pb-6" key={style.name}>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-caption text-fg">{style.name}</span>
              <span className="font-mono text-caption-sm text-fg-muted">
                {style.family} {style.weight} · {style.size} · line {style.lineHeight} · tracking{' '}
                {style.letterSpacing}
                {style.textTransform !== 'none' && ` · ${style.textTransform}`}
              </span>
            </div>
            <p className="text-caption text-fg-muted">{style.description}</p>
            <p className={`w-text--${style.name} text-fg`}>
              The quick brown fox jumps over the lazy dog
            </p>
          </section>
        ))}
      </div>
    </Block>
  );
}

type Preview = 'bar' | 'box' | 'radius' | 'border' | 'shadow' | 'duration' | 'easing' | 'none';

const previewStyle = (preview: Preview, property: string): CSSProperties | undefined => {
  const value = `var(${property})`;
  switch (preview) {
    case 'bar':
      return { width: value, height: 'var(--w-size-skeleton-line)' };
    case 'box':
      return { width: value, height: value };
    case 'radius':
      return { width: '3rem', height: '3rem', borderRadius: value };
    case 'border':
      return { width: '3rem', height: '0', borderTopWidth: value, borderTopStyle: 'solid' };
    case 'shadow':
      return { width: '4rem', height: '3rem', boxShadow: value };
    default:
      return undefined;
  }
};

/** A token group as a table: custom property, value, a drawing of it and what it is for. */
export function TokenTable({
  group,
  preview = 'none',
  only,
}: {
  group: ScaleGroup;
  preview?: Preview;
  /** Keeps the tokens whose name starts with this. */
  only?: string;
}) {
  const drawn = preview !== 'none' && preview !== 'duration' && preview !== 'easing';
  return (
    <Block>
      <p className="mb-3 text-caption text-fg-muted">{groupDescription(group)}</p>
      <Table columns={['Token', 'Value', ...(drawn ? ['Preview'] : []), 'Tier', 'Use']}>
        {scaleCatalog(group)
          .filter((token) => !only || token.name.startsWith(only))
          .map((token) => (
            <tr key={token.name}>
              <td className={`${cell} font-mono`}>{token.property}</td>
              <td className={`${cell} font-mono`}>{token.value}</td>
              {drawn && (
                <td className={cell}>
                  {/* A measure wider than the column is clipped; the value column says how wide. */}
                  <span className="block w-40 overflow-hidden p-1">
                    <span
                      aria-hidden="true"
                      className={
                        preview === 'shadow' || preview === 'radius'
                          ? 'block border border-border bg-surface'
                          : preview === 'border'
                            ? 'block border-border-emphasis'
                            : 'block bg-accent'
                      }
                      style={previewStyle(preview, token.property)}
                    />
                  </span>
                </td>
              )}
              <td className={cell}>{token.tier}</td>
              <td className={cell}>{token.description}</td>
            </tr>
          ))}
      </Table>
    </Block>
  );
}

/** Every icon of the set with its name, in the three sizes components use. */
export function IconCatalog() {
  return (
    <Block>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {iconNames.map((name) => (
          <li className="flex items-center gap-3 border border-border bg-surface p-3" key={name}>
            <Icon name={name} size="lg" />
            <span className="font-mono text-caption-sm text-fg">{name}</span>
          </li>
        ))}
      </ul>
    </Block>
  );
}

const brandBoxes: Partial<Record<BrandFile, { height: number; width: number }>> = {
  'favicon-16x16.png': { height: 32, width: 32 },
  'favicon-32x32.png': { height: 32, width: 32 },
  'favicon.ico': { height: 48, width: 48 },
  'og-image.png': { height: 101, width: 192 },
};

// Each brand's master, the one file every published file is generated from.
const brandMasters = import.meta.glob<string>('@/brands/*/source/mark.*', {
  eager: true,
  import: 'default',
});
const masterOf = (brand: string) =>
  Object.entries(brandMasters).find(([path]) => path.includes(`/brands/${brand}/source/`))?.[1];

/** Each mark from its master, with the clear space of half its height drawn around it. */
export function BrandMarks() {
  return (
    <Block>
      <ul className="flex flex-wrap items-end gap-10">
        {brands.map((brand) => (
          <li className="flex flex-col items-center gap-2 text-caption" key={brand}>
            <span className="border border-dashed border-border p-6">
              <img alt={brand} className="block h-12 w-auto" src={masterOf(brand)} />
            </span>
            <span className="font-mono text-fg">{brand}</span>
          </li>
        ))}
      </ul>
    </Block>
  );
}

/** The files each brand publishes, generated from its master and served by Storybook. */
export function BrandAssets() {
  return (
    <Block>
      <div className="grid gap-10">
        {brands.map((brand) => (
          <section className="grid gap-4" key={brand}>
            <h3 className="w-text--heading-sm">{brand}</h3>
            <ul className="flex flex-wrap items-end gap-6">
              {brandFiles.map((file) => (
                <li className="flex w-48 flex-col items-center gap-2 text-caption" key={file}>
                  <img
                    alt={`${brand} ${file}`}
                    className="object-contain"
                    src={`brands/${brand}/${file}`}
                    style={brandBoxes[file] ?? { height: 96, width: 96 }}
                  />
                  <span className="font-mono text-fg">{file}</span>
                  <span className="text-center text-fg-muted">{brandFileUsage[file]}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Block>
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
  return themeAliases
    .filter((entry) => entry.variable === variable)
    .flatMap(({ alias }) => {
      if (alias.startsWith('color-')) {
        const color = alias.slice('color-'.length);
        if (color.startsWith('border')) return [`border-${color}`];
        if (/^(fg|on-|link)|-text$/.test(color)) return [`text-${color}`];
        return [`bg-${color}`, `text-${color}`];
      }
      if (alias.startsWith('radius-')) return [`rounded-${alias.slice('radius-'.length)}`];
      if (alias.startsWith('spacing-')) return [`size-${alias.slice('spacing-'.length)}`];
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

/** A color swatch with its value. */
function ColorValue({ value }: { value: string }) {
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-2">
      <span
        aria-hidden="true"
        className="inline-block size-6 shrink-0 border border-border-strong"
        style={{ backgroundColor: value }}
      />
      <BreakableCode text={value} />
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
  const utilities = tailwindUtilities(variable);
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
