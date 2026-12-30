import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = 'src/tokens/tokens.tokens.json';
const tokens = JSON.parse(readFileSync(resolve(packageRoot, SOURCE), 'utf8'));

const PREFIX = 'w';
const NS = 'co.luminaw';
const HEADER = `/* Generated from ${SOURCE} by scripts/generate-tokens.mjs. Do not edit by hand. */`;

const isToken = (node) => typeof node === 'object' && node !== null && '$value' in node;
const extension = (node) => node.$extensions?.[NS] ?? {};

/** Every token with its path, inheriting `$type` and the tier from the closest group. */
const flatten = (node, path = [], inherited = {}) => {
  const scope = {
    type: node.$type ?? inherited.type,
    tier: extension(node).tier ?? inherited.tier,
  };
  if (isToken(node)) return [{ path, token: node, ...scope }];
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([key, child]) => flatten(child, [...path, key], scope));
};

const all = flatten(tokens);
const byPath = new Map(all.map((entry) => [entry.path.join('.'), entry]));

// `motion.duration.fast` is `--w-duration-fast` and `font.style.lead` is `--w-font-lead-*`:
// the custom property names predate the DTCG source and consumers depend on them.
const cssName = (path) => {
  const parts = path[0] === 'motion' ? path.slice(1) : path;
  const named =
    parts[0] === 'font' && parts[1] === 'style'
      ? ['font', ...parts.slice(2)]
      : parts[0] === 'font'
        ? [`font-${parts[1]}`, ...parts.slice(2)]
        : parts;
  return `--${PREFIX}-${named.join('-')}`;
};

const aliasPath = (value) =>
  typeof value === 'string' ? value.match(/^\{([^}]+)\}$/)?.[1] : undefined;

const aliasVar = (value) => {
  const target = aliasPath(value);
  if (!target) return undefined;
  if (!byPath.has(target)) throw new Error(`Unknown token reference ${value}`);
  return `var(${cssName(target.split('.'))})`;
};

const GENERIC_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'system-ui',
  'ui-monospace',
  'ui-sans-serif',
  'ui-serif',
  '-apple-system',
]);

const dimension = ({ value, unit }) => (value === 0 ? '0' : `${value}${unit}`);

const color = (value) => {
  if (value.alpha === undefined || value.alpha === 1) return value.hex;
  const [r, g, b] = value.components.map((channel) => Math.round(channel * 255));
  return `rgb(${r} ${g} ${b} / ${value.alpha})`;
};

const clamp = ({ min, preferred, max }, unit = dimension) =>
  `clamp(${unit(min)}, ${preferred}, ${unit(max)})`;

// Font sizes are written in px in the source, as designers read them, and reach CSS in rem,
// so text follows the font size the person sets in the browser and not only the zoom
// (WCAG 1.4.4). Spacing stays in px, so the layout does not grow with the text.
const ROOT_FONT_SIZE = 16;
const fontSize = ({ value, unit }) => {
  if (unit !== 'px') throw new Error(`Font sizes are written in px, got ${value}${unit}`);
  return `${value / ROOT_FONT_SIZE}rem`;
};

const shadow = (value) =>
  [
    value.inset ? 'inset' : null,
    dimension(value.offsetX),
    dimension(value.offsetY),
    dimension(value.blur),
    value.spread.value === 0 ? null : dimension(value.spread),
    aliasVar(value.color) ?? color(value.color),
  ]
    .filter((part) => part !== null)
    .join(' ');

const serializers = {
  color,
  dimension,
  fontFamily: (value) =>
    value.map((family) => (GENERIC_FAMILIES.has(family) ? family : `'${family}'`)).join(', '),
  fontWeight: String,
  number: String,
  duration: ({ value, unit }) => `${value}${unit}`,
  cubicBezier: (value) => `cubic-bezier(${value.join(', ')})`,
  shadow,
};

const cssValue = ({ token, type }, value = token.$value) => {
  const data = extension(token);
  if (value === token.$value && data.css) return data.css;
  if (value === token.$value && data.fluid) return clamp(data.fluid);
  const alias = aliasVar(value);
  if (alias) return alias;
  const serialize = serializers[type];
  if (!serialize) throw new Error(`No serializer for $type ${type}`);
  return serialize(value);
};

const group = (prefix) => all.filter(({ path }) => path.join('.').startsWith(`${prefix}.`));
const key = ({ path }) => path.at(-1);

const typographyEntries = (entry) => {
  const { fontFamily, fontWeight, fontSize: size, lineHeight } = entry.token.$value;
  const data = extension(entry.token);
  const name = cssName(entry.path);
  return [
    [`${name}-family`, aliasVar(fontFamily)],
    [`${name}-weight`, aliasVar(fontWeight)],
    [`${name}-size`, data.fluid ? clamp(data.fluid, fontSize) : fontSize(size)],
    [`${name}-line-height`, String(lineHeight)],
    [`${name}-letter-spacing`, data.letterSpacingEm === 0 ? '0' : `${data.letterSpacingEm}em`],
    [`${name}-text-transform`, data.textTransform],
  ];
};

const plainEntries = (prefix) =>
  group(prefix).map((entry) => [cssName(entry.path), cssValue(entry)]);

const staticEntries = [
  ...plainEntries('palette'),
  ...plainEntries('font.family'),
  ...plainEntries('font.weight'),
  ...group('font.style').flatMap(typographyEntries),
  ...plainEntries('typeface'),
  ...plainEntries('weight'),
  ...[
    'space',
    'gap',
    'inset',
    'offset',
    'layout',
    'size',
    'radius',
    'border',
    'shadow',
    'blur',
    'opacity',
    'focus',
    'breakpoint',
    'z-index',
    'motion.duration',
    'motion.easing',
    'timing',
  ].flatMap(plainEntries),
];

const lightColors = group('color').map((entry) => [cssName(entry.path), cssValue(entry)]);
const darkColors = group('color').map((entry) => [
  cssName(entry.path),
  cssValue(entry, extension(entry.token).modes.dark),
]);

const declarations = (entries, indent = '  ') =>
  entries.map(([name, value]) => `${indent}${name}: ${value};`);

const write = (file, lines) => writeFileSync(resolve(packageRoot, file), `${lines.join('\n')}\n`);

write('src/styles/tokens.css', [
  HEADER,
  '',
  ':root,',
  '[data-theme="light"] {',
  '  color-scheme: light;',
  ...declarations(staticEntries),
  ...declarations(lightColors),
  '}',
  '',
  '.dark,',
  '[data-theme="dark"] {',
  '  color-scheme: dark;',
  ...declarations(darkColors),
  '}',
  '',
  '/* Surfaces that keep one mode inside a page of the other (dark nav, footer, CTA band). */',
  '[data-surface="dark"] {',
  '  color-scheme: dark;',
  ...declarations(darkColors),
  '}',
  '',
  '[data-surface="light"] {',
  '  color-scheme: light;',
  ...declarations(lightColors),
  '}',
  '',
  '@media (prefers-color-scheme: dark) {',
  '  [data-theme="system"] {',
  '    color-scheme: dark;',
  ...declarations(darkColors, '    '),
  '  }',
  '}',
  '',
  '@media (prefers-reduced-motion: reduce) {',
  '  :root {',
  ...group('motion.duration').map((entry) => `    ${cssName(entry.path)}: 0ms;`),
  '  }',
  '}',
]);

// One class per text style, so components and plain HTML (Django, Astro) share the scale.
write('src/styles/typography.css', [
  HEADER,
  '@layer components {',
  ...group('font.style').flatMap((entry) => {
    const name = cssName(entry.path);
    return [
      `  .w-text--${key(entry)} {`,
      `    font-family: var(${name}-family);`,
      `    font-weight: var(${name}-weight);`,
      `    font-size: var(${name}-size);`,
      `    line-height: var(${name}-line-height);`,
      `    letter-spacing: var(${name}-letter-spacing);`,
      `    text-transform: var(${name}-text-transform);`,
      '  }',
    ];
  }),
  '}',
]);

// Tailwind v4 mapping. A token joins the theme under the name in its `tailwind` extension;
// every text style joins as `text-<style>` with its line height, tracking and weight.
const themed = (prefix) =>
  group(prefix)
    .filter((entry) => extension(entry.token).tailwind)
    .map((entry) => `  --${extension(entry.token).tailwind}: var(${cssName(entry.path)});`);

const textStyles = group('font.style').flatMap((entry) => {
  const name = cssName(entry.path);
  const data = extension(entry.token);
  const lines = [
    `  --text-${key(entry)}: var(${name}-size);`,
    `  --text-${key(entry)}--line-height: var(${name}-line-height);`,
  ];
  if (data.letterSpacingEm !== 0)
    lines.push(`  --text-${key(entry)}--letter-spacing: var(${name}-letter-spacing);`);
  if (aliasPath(entry.token.$value.fontWeight) !== 'font.weight.regular')
    lines.push(`  --text-${key(entry)}--font-weight: var(${name}-weight);`);
  return lines;
});

const themeBlock = [
  '/*',
  ' * Tailwind v4 mapping of the tokens. `inline` keeps every utility pointing at the',
  ' * runtime custom property, so theme switches (.dark / data-theme) apply without',
  ' * rebuilding. Requires ./tokens.css to be loaded first.',
  ' */',
  '@theme inline {',
  ...themed('color'),
  '',
  ...themed('font.family'),
  '',
  ...textStyles,
  '',
  ...themed('layout'),
  ...themed('size'),
  '',
  ...themed('radius'),
  '',
  ...themed('shadow'),
  '',
  ...themed('motion.easing'),
  '}',
  '',
  '/* Media queries cannot read custom properties, so breakpoints are written as literals. */',
  '@theme {',
  `  --breakpoint-nav: ${cssValue(byPath.get('breakpoint.nav'))};`,
  '}',
].join('\n');

const themeBase = readFileSync(resolve(packageRoot, 'src/styles/theme.base.css'), 'utf8');
const MARKER = '/* @theme */';
if (!themeBase.includes(MARKER)) throw new Error(`theme.base.css lost its ${MARKER} marker`);
const baseBody = themeBase.slice(themeBase.indexOf('*/') + 2).trimStart();
writeFileSync(
  resolve(packageRoot, 'src/styles/theme.css'),
  `${HEADER.replace(SOURCE, `${SOURCE} and src/styles/theme.base.css`)}\n${baseBody.replace(MARKER, themeBlock)}`,
);

// Token names as types, so a component prop that takes a token cannot name one that does
// not exist, and the tier of each token for the tests that guard how components use them.
const union = (name, prefix) => [
  `export const ${name} = [`,
  ...group(prefix).map((entry) => `  '${key(entry)}',`),
  '] as const;',
  '',
];
const typeOf = (name, list) => `export type ${name} = (typeof ${list})[number];`;
const names = [
  ['paletteTokens', 'PaletteToken', 'palette'],
  ['colorTokens', 'ColorToken', 'color'],
  ['fontFamilyTokens', 'FontFamilyToken', 'font.family'],
  ['fontWeightTokens', 'FontWeightToken', 'font.weight'],
  ['textStyleTokens', 'TextStyleToken', 'font.style'],
  ['typefaceTokens', 'TypefaceToken', 'typeface'],
  ['weightTokens', 'WeightToken', 'weight'],
  ['spaceTokens', 'SpaceToken', 'space'],
  ['gapTokens', 'GapToken', 'gap'],
  ['insetTokens', 'InsetToken', 'inset'],
  ['offsetTokens', 'OffsetToken', 'offset'],
  ['layoutTokens', 'LayoutToken', 'layout'],
  ['sizeTokens', 'SizeToken', 'size'],
  ['radiusTokens', 'RadiusToken', 'radius'],
  ['borderTokens', 'BorderToken', 'border'],
  ['shadowTokens', 'ShadowToken', 'shadow'],
  ['durationTokens', 'DurationToken', 'motion.duration'],
  ['easingTokens', 'EasingToken', 'motion.easing'],
  ['breakpointTokens', 'BreakpointToken', 'breakpoint'],
  ['zIndexTokens', 'ZIndexToken', 'z-index'],
];
const custom = (tier) => [
  `export const ${tier}CustomProperties = [`,
  ...all
    .filter((entry) => entry.tier === tier)
    .flatMap((entry) =>
      entry.type === 'typography'
        ? typographyEntries(entry).map(([name]) => name)
        : [cssName(entry.path)],
    )
    .map((name) => `  '${name}',`),
  '] as const;',
  '',
];
write(
  'src/tokens/token-names.ts',
  [
    HEADER,
    '',
    ...names.flatMap(([list, , prefix]) => union(list, prefix)),
    ...names.map(([list, type]) => typeOf(type, list)),
    '',
    '/** Custom properties of raw values. Components never read them (design system standard, section 4). */',
    ...custom('primitive'),
    '/** Custom properties of roles: what components are built from. */',
    ...custom('semantic'),
  ].slice(0, -1),
);

// Timings run in JavaScript timers, so they reach components as numbers and not only as CSS.
const camel = (name) => name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
write('src/tokens/timing.ts', [
  HEADER,
  '',
  '/** Milliseconds content waits or stays. Kept under reduced motion: a timing is not motion. */',
  'export const timing = {',
  ...group('timing').map((entry) => `  ${camel(key(entry))}: ${entry.token.$value.value},`),
  '} as const;',
]);

for (const entry of all) {
  if (!entry.type) throw new Error(`${entry.path.join('.')} has no $type`);
  if (!entry.tier) throw new Error(`${entry.path.join('.')} has no tier`);
}
