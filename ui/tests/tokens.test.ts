import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { colorCatalog, groupDescription, scaleCatalog, type ScaleGroup } from '@/tokens/catalog';
import { modes, nonTextPairs, pairContrast, textPairs } from '@/tokens/contrast';
import { primitiveCustomProperties, semanticCustomProperties } from '@/tokens/token-names';
import source from '@/tokens/tokens.tokens.json';

const root = resolve(__dirname, '..');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');

const NAMESPACE = 'co.luminaw';
type Node = Record<string, unknown>;
type Flat = { path: string; token: Node; type?: string; tier?: string };

const extensionOf = (node: Node) =>
  ((node.$extensions as Record<string, Node> | undefined)?.[NAMESPACE] ?? {}) as Node;

const flatten = (node: Node, path: string[] = [], type?: string, tier?: string): Flat[] => {
  const scope = {
    type: (node.$type as string | undefined) ?? type,
    tier: (extensionOf(node).tier as string | undefined) ?? tier,
  };
  if ('$value' in node) return [{ path: path.join('.'), token: node, ...scope }];
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([key, child]) => flatten(child as Node, [...path, key], scope.type, scope.tier));
};

const all = flatten(source as unknown as Node);
const paths = new Set(all.map((entry) => entry.path));

const aliasesIn = (value: unknown): string[] =>
  typeof value === 'string'
    ? [...value.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]!)
    : typeof value === 'object' && value !== null
      ? Object.values(value).flatMap(aliasesIn)
      : [];

describe('token source (DTCG 2025.10)', () => {
  it('gives every token a value, a type, a tier and a description', () => {
    const types = [
      'color',
      'dimension',
      'fontFamily',
      'fontWeight',
      'duration',
      'cubicBezier',
      'number',
      'shadow',
      'typography',
    ];
    for (const { path, token, type, tier } of all) {
      expect(types, `${path} $type`).toContain(type);
      expect(['primitive', 'semantic', 'component'], `${path} tier`).toContain(tier);
      expect(String(token.$description ?? '').length, `${path} $description`).toBeGreaterThan(8);
      expect(path, `${path} is kebab-case`).toMatch(
        /^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+(-[a-z0-9]+)*)*$/,
      );
    }
  });

  it('resolves every alias, and only towards a lower tier', () => {
    const order = ['primitive', 'semantic', 'component'];
    const tierOf = new Map(all.map((entry) => [entry.path, entry.tier!]));
    for (const { path, token, tier } of all) {
      const modeValues = Object.values((extensionOf(token).modes as Node | undefined) ?? {});
      for (const target of aliasesIn([token.$value, ...modeValues])) {
        expect(paths, `${path} -> {${target}}`).toContain(target);
        expect(
          order.indexOf(tierOf.get(target)!),
          `${path} (${tier}) aliases ${target} (${tierOf.get(target)})`,
        ).toBeLessThanOrEqual(order.indexOf(tier!));
      }
    }
  });

  it('keeps modes on semantic colours only, one dark value per role', () => {
    for (const { path, token, tier } of all) {
      const hasModes = extensionOf(token).modes !== undefined;
      if (path.startsWith('color.')) expect(hasModes, `${path} has a dark value`).toBe(true);
      else expect(hasModes, `${path} must not change with the mode`).toBe(false);
      if (hasModes) expect(tier, path).toBe('semantic');
    }
  });

  it('names semantic colours by purpose, never by appearance', () => {
    const appearance =
      /(^|-)(white|black|gr[ae]y|slate|blue|green|red|orange|amber|yellow|purple|pink|light|dark|big|small)(-|$)/;
    for (const { name } of colorCatalog) expect(name).not.toMatch(appearance);
  });
});

describe('generated files', () => {
  it('are in sync with their sources', () => {
    const files = [
      'src/styles/tokens.css',
      'src/styles/typography.css',
      'src/styles/theme.css',
      'src/tokens/token-names.ts',
      'src/icons/icon-data.ts',
    ];
    const before = files.map(read);
    execFileSync('node', ['scripts/generate-tokens.mjs'], { cwd: root });
    execFileSync('node', ['scripts/generate-icons.mjs'], { cwd: root });
    expect(files.map(read)).toEqual(before);
  });

  it('define every custom property the stylesheets use', () => {
    const defined = new Set(read('src/styles/tokens.css').match(/--w-[a-z0-9-]+(?=:)/g));
    for (const file of [
      'src/styles/theme.css',
      'src/styles/components.css',
      'src/styles/typography.css',
    ]) {
      for (const used of read(file).match(/var\((--w-[a-z0-9-]+)\)/g) ?? []) {
        expect(defined, `${file} uses ${used}`).toContain(used.slice(4, -1));
      }
    }
  });

  it('keep the avatar upload button on the surface colour and fade dialogs out as well as in', () => {
    const css = read('src/styles/components.css');
    const button = css.slice(css.indexOf('.w-avatar-upload__button {'));
    expect(button.slice(0, button.indexOf('}'))).toContain(
      'background-color: var(--w-color-bg-surface);',
    );
    expect(css).toMatch(/\.w-dialog::backdrop \{\s*background-color: transparent;/);
    expect(css).toMatch(
      /\.w-dialog\[open\]::backdrop \{\s*background-color: var\(--w-color-scrim\);/,
    );
  });

  it('keep the media-query breakpoint literal equal to the token', () => {
    const nav = source.breakpoint.nav.$value as { value: number; unit: string };
    expect(read('src/styles/theme.css')).toContain(`--breakpoint-nav: ${nav.value}${nav.unit};`);
  });

  it('set color-scheme with every mode, so native controls follow', () => {
    const css = read('src/styles/tokens.css');
    for (const selector of [
      ':root,\n[data-theme="light"]',
      '.dark,\n[data-theme="dark"]',
      '[data-surface="dark"]',
      '[data-surface="light"]',
      '[data-theme="system"]',
    ]) {
      const block = css.slice(css.indexOf(`${selector} {`));
      expect(block.slice(0, block.indexOf(';')), selector).toMatch(/color-scheme: (light|dark)/);
    }
  });

  it('remove movement under prefers-reduced-motion instead of slowing it', () => {
    const css = read('src/styles/tokens.css');
    const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    for (const name of Object.keys(source.motion.duration).filter((key) => !key.startsWith('$')))
      expect(reduced).toContain(`--w-duration-${name}: 0ms;`);
  });

  it('keep the focus outline in system colours under forced-colors', () => {
    const css = read('src/styles/theme.css');
    const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
    expect(forced).toMatch(/:focus-visible \{\s*outline-color: Highlight;/);
  });
});

describe('token tiers', () => {
  const sourceFiles = (directory: string): string[] =>
    readdirSync(resolve(root, directory), { withFileTypes: true }).flatMap((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return sourceFiles(path);
      return /\.(ts|tsx|css)$/.test(entry.name) && !/\.stories\.tsx?$/.test(entry.name)
        ? [path]
        : [];
    });

  // Everything a component is made of: its markup, its helpers and its stylesheet. The
  // foundations themselves (tokens.css, typography.css, theme.css) are where primitives belong.
  const componentSources = [
    ...sourceFiles('src/components'),
    ...sourceFiles('src/lib'),
    'src/styles/components.css',
  ];

  const references = (properties: readonly string[]) => {
    const wanted = new Set<string>(properties);
    const found: Record<string, number> = {};
    for (const file of componentSources) {
      for (const [property] of read(file).matchAll(/--w-[a-z0-9-]+/g)) {
        if (!wanted.has(property)) continue;
        const family = property.replace(/^--w-((?:font-)?[a-z]+)-.*$/, '$1');
        found[family] = (found[family] ?? 0) + 1;
      }
    }
    return found;
  };

  it('lists every custom property in exactly one tier', () => {
    const defined = new Set(read('src/styles/tokens.css').match(/--w-[a-z0-9-]+(?=:)/g));
    const listed = [...primitiveCustomProperties, ...semanticCustomProperties];
    expect(new Set(listed).size).toBe(listed.length);
    expect([...defined].sort()).toEqual([...listed].sort());
  });

  /*
   * Components read semantic tokens, never a primitive (design system standard, section 4).
   * The palette and the spacing scale are already clean. The families below are the uses that predate the rule:
   * each number only goes down, and reaches zero as the component layers are migrated
   * (docs/roadmap.md, "Design system standard").
   */
  const knownPrimitiveUses: Record<string, number> = {
    radius: 29,
    'font-family': 8,
    'font-weight': 13,
  };

  it('never lets a component read a primitive token beyond the known uses', () => {
    const found = references(primitiveCustomProperties);
    expect(found.palette ?? 0, 'components must not read the palette').toBe(0);
    // Exact, so the number is lowered in the same change that removes the uses.
    expect(found).toEqual(knownPrimitiveUses);
  });
});

describe('WCAG 2.2 AA contrast', () => {
  for (const mode of modes) {
    it(`text pairs reach 4.5:1 (${mode})`, () => {
      for (const pair of textPairs) {
        const ratio = pairContrast(pair, mode);
        expect(
          ratio,
          `${pair.foreground} on ${pair.background}: ${ratio.toFixed(2)}`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    });

    it(`non-text pairs reach 3:1 (${mode})`, () => {
      for (const pair of nonTextPairs) {
        const ratio = pairContrast(pair, mode);
        expect(
          ratio,
          `${pair.foreground} on ${pair.background}: ${ratio.toFixed(2)}`,
        ).toBeGreaterThanOrEqual(3);
      }
    });
  }

  it('checks roles that exist', () => {
    const names = new Set(colorCatalog.map((entry) => entry.name));
    for (const { foreground, background } of [...textPairs, ...nonTextPairs]) {
      expect(names).toContain(foreground);
      expect(names).toContain(background);
    }
  });
});

describe('token catalog', () => {
  it('prints a value and a description for every token of every group', () => {
    const groups: ScaleGroup[] = [
      'font.family',
      'font.weight',
      'space',
      'layout',
      'size',
      'radius',
      'border',
      'shadow',
      'blur',
      'opacity',
      'focus',
      'motion.duration',
      'motion.easing',
      'breakpoint',
      'z-index',
    ];
    const defined = new Set(read('src/styles/tokens.css').match(/--w-[a-z0-9-]+(?=:)/g));
    for (const group of groups) {
      expect(groupDescription(group).length, group).toBeGreaterThan(8);
      for (const token of scaleCatalog(group)) {
        expect(defined, token.property).toContain(token.property);
        expect(token.value, token.property).not.toMatch(/undefined|\[object/);
        expect(token.value.length, token.property).toBeGreaterThan(0);
      }
    }
    expect(scaleCatalog('shadow').find((token) => token.name === 'featured')!.value).toBe(
      'inset 0 3px 0 #407bff',
    );
    expect(scaleCatalog('layout').find((token) => token.name === 'gutter')!.value).toBe(
      'clamp(20px, 4vw, 48px)',
    );
  });
});

describe('usage descriptions', () => {
  it('describe every brand file', async () => {
    const { brandFileUsage } = await import('@/tokens/usage');
    const { brandFiles } = await import('@/brands');
    expect(Object.keys(brandFileUsage).sort()).toEqual([...brandFiles].sort());
  });
});
