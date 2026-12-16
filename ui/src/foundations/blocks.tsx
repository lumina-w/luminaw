import type { CSSProperties, ReactNode } from 'react';
import { Icon, iconNames } from '@/components/atoms/icon/icon';
import { type BrandFile, brandFiles, brands } from '@/brands';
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

const cell = 'border-b border-border px-3 py-2 text-left align-top text-caption';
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
