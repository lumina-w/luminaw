import source from '@/tokens/tokens.tokens.json' with { type: 'json' };

/**
 * The token source read for people: names, descriptions and printable values. Storybook
 * renders its Foundations pages from here and the tests check contrast with it, so neither
 * copies a value by hand. Not part of the package: consumers use the CSS custom properties.
 */

const NAMESPACE = 'co.luminaw';

type Dimension = { value: number; unit: string };
type ColorValue = { components: number[]; alpha?: number; hex: string };
type Fluid = { min: Dimension; preferred: string; max: Dimension };
type Extension = {
  tier?: 'primitive' | 'semantic' | 'component';
  modes?: { dark: ColorValue | string };
  fluid?: Fluid;
  css?: string;
  letterSpacingEm?: number;
  textTransform?: string;
};
type Token = {
  $value: unknown;
  $description: string;
  $extensions?: Record<string, Extension>;
};
type Group = { $extensions?: Record<string, Extension> } & Record<string, unknown>;

const extension = (node: { $extensions?: Record<string, Extension> }): Extension =>
  node.$extensions?.[NAMESPACE] ?? {};

const group = (path: string): Group =>
  path.split('.').reduce<Group>((node, key) => node[key] as Group, source as unknown as Group);

const entries = (path: string): Array<[string, Token]> =>
  Object.entries(group(path)).filter(([key]) => !key.startsWith('$')) as Array<[string, Token]>;

const dimension = ({ value, unit }: Dimension) => (value === 0 ? '0' : `${value}${unit}`);

const aliasOf = (value: unknown) =>
  typeof value === 'string' ? value.match(/^\{([^}]+)\}$/)?.[1] : undefined;

export type ResolvedColor = {
  /** Printable value: a hex, or `rgb(r g b / a)` when translucent. */
  css: string;
  hex: string;
  alpha: number;
  /** Path of the primitive it aliases, when it does. */
  alias?: string;
};

const resolveColor = (value: ColorValue | string, via?: string): ResolvedColor => {
  const alias = aliasOf(value);
  // A role may alias another role (a shadow drawn in `color.accent`): follow to the raw colour.
  if (alias)
    return resolveColor(
      (group(alias) as unknown as Token).$value as ColorValue | string,
      via ?? alias,
    );
  const raw = value as ColorValue;
  const alpha = raw.alpha ?? 1;
  const [r, g, b] = raw.components.map((channel) => Math.round(channel * 255));
  return {
    css: alpha === 1 ? raw.hex : `rgb(${r} ${g} ${b} / ${alpha})`,
    hex: raw.hex,
    alpha,
    ...(via ? { alias: via } : {}),
  };
};

export const paletteCatalog = entries('palette').map(([name, token]) => ({
  name,
  description: token.$description,
  hex: (token.$value as ColorValue).hex,
}));

export const colorCatalog = entries('color').map(([name, token]) => ({
  name,
  description: token.$description,
  light: resolveColor(token.$value as ColorValue | string),
  dark: resolveColor(extension(token).modes!.dark),
}));

type TypographyValue = {
  fontFamily: string;
  fontWeight: string;
  fontSize: Dimension;
  lineHeight: number;
};

export const textStyleCatalog = entries('font.style').map(([name, token]) => {
  const value = token.$value as TypographyValue;
  const data = extension(token);
  const fluid = data.fluid;
  return {
    name,
    description: token.$description,
    family: aliasOf(value.fontFamily)!.split('.').at(-1)!,
    weight: aliasOf(value.fontWeight)!.split('.').at(-1)!,
    size: fluid
      ? `clamp(${dimension(fluid.min)}, ${fluid.preferred}, ${dimension(fluid.max)})`
      : dimension(value.fontSize),
    lineHeight: String(value.lineHeight),
    letterSpacing: data.letterSpacingEm === 0 ? '0' : `${data.letterSpacingEm}em`,
    textTransform: data.textTransform ?? 'none',
  };
});

const printable = (token: Token): string => {
  const data = extension(token);
  if (data.css) return data.css;
  if (data.fluid)
    return `clamp(${dimension(data.fluid.min)}, ${data.fluid.preferred}, ${dimension(data.fluid.max)})`;
  const value = token.$value;
  const alias = aliasOf(value);
  if (alias) return `{${alias}}`;
  if (Array.isArray(value)) return value.join(', ');
  if (typeof value === 'object' && value !== null && 'unit' in value)
    return dimension(value as Dimension);
  if (typeof value === 'object' && value !== null) {
    const shadow = value as {
      inset?: boolean;
      offsetX: Dimension;
      offsetY: Dimension;
      blur: Dimension;
      color: ColorValue | string;
    };
    return [
      shadow.inset ? 'inset' : '',
      dimension(shadow.offsetX),
      dimension(shadow.offsetY),
      dimension(shadow.blur),
      resolveColor(shadow.color).css,
    ]
      .filter(Boolean)
      .join(' ');
  }
  return String(value);
};

export type ScaleGroup =
  | 'font.family'
  | 'font.weight'
  | 'typeface'
  | 'weight'
  | 'space'
  | 'gap'
  | 'inset'
  | 'offset'
  | 'layout'
  | 'size'
  | 'radius'
  | 'border'
  | 'shadow'
  | 'blur'
  | 'opacity'
  | 'focus'
  | 'motion.duration'
  | 'motion.easing'
  | 'timing'
  | 'breakpoint'
  | 'z-index';

/** Every token of a group with its custom property, printable value and what it is for. */
export const scaleCatalog = (path: ScaleGroup) => {
  const prefix = path.replace(/^motion\./, '').replace('.', '-');
  const groupTier = extension(group(path)).tier;
  return entries(path).map(([name, token]) => ({
    name,
    property: `--w-${prefix}-${name}`,
    description: token.$description,
    value: printable(token),
    tier: extension(token).tier ?? groupTier,
  }));
};

export const groupDescription = (path: ScaleGroup | 'palette' | 'color' | 'font.style') =>
  String(group(path).$description);
