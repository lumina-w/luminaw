import { colorCatalog, type ResolvedColor } from '@/tokens/catalog';

/**
 * The colour pairs the semantic tier promises, and the WCAG 2.2 contrast each must reach.
 * The tests check them in light and dark and the Colors page prints them, from this one list.
 */

export type Mode = 'light' | 'dark';
export const modes: Mode[] = ['light', 'dark'];

export type ContrastPair = { foreground: string; background: string };

const pair = (foreground: string, background: string): ContrastPair => ({ foreground, background });

/** Text on its background: 4.5:1 (WCAG 1.4.3). */
export const textPairs: ContrastPair[] = [
  pair('text-primary', 'bg-canvas'),
  pair('text-primary', 'bg-surface'),
  pair('text-primary', 'bg-subtle'),
  pair('text-primary', 'bg-input'),
  pair('text-primary', 'bg-header'),
  pair('text-primary', 'accent-subtle'),
  pair('text-secondary', 'bg-canvas'),
  pair('text-secondary', 'bg-surface'),
  pair('text-secondary', 'bg-subtle'),
  pair('text-secondary', 'bg-input'),
  pair('text-secondary', 'bg-header'),
  pair('text-link', 'bg-canvas'),
  pair('text-link', 'bg-surface'),
  pair('text-link', 'bg-subtle'),
  pair('text-link', 'accent-subtle'),
  pair('text-link-hover', 'bg-canvas'),
  pair('text-link-hover', 'bg-surface'),
  pair('text-accent', 'bg-canvas'),
  pair('text-accent', 'bg-surface'),
  pair('text-accent', 'accent-subtle'),
  pair('text-inverse', 'bg-inverse'),
  pair('text-code', 'bg-code'),
  pair('text-on-action', 'action-primary'),
  pair('text-on-action', 'action-primary-hover'),
  pair('text-on-action', 'action-danger'),
  pair('text-on-action', 'action-danger-hover'),
  ...['success', 'warning', 'danger', 'info'].flatMap((status) => [
    pair(`status-${status}`, 'bg-canvas'),
    pair(`status-${status}`, 'bg-surface'),
    pair(`status-${status}`, `status-${status}-subtle`),
    pair('text-primary', `status-${status}-subtle`),
  ]),
];

/** Shapes, control borders, chart series and focus indicators: 3:1 (WCAG 1.4.11 and 2.4.13). */
export const nonTextPairs: ContrastPair[] = [
  pair('focus-ring', 'bg-canvas'),
  pair('focus-ring', 'bg-surface'),
  pair('focus-ring', 'bg-input'),
  pair('accent', 'bg-canvas'),
  pair('accent', 'bg-surface'),
  pair('border-strong', 'bg-canvas'),
  pair('border-strong', 'bg-surface'),
  pair('border-strong', 'bg-input'),
  pair('border-emphasis', 'bg-canvas'),
  pair('border-emphasis', 'bg-surface'),
  ...['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5'].flatMap((series) => [
    pair(series, 'bg-surface'),
    pair(series, 'bg-canvas'),
  ]),
];

/** Edges that only separate content, measured to show where they cannot identify a control. */
export const decorativePairs: ContrastPair[] = [
  pair('border-default', 'bg-canvas'),
  pair('border-default', 'bg-surface'),
  pair('border-default', 'bg-subtle'),
];

const channels = (hex: string) =>
  hex
    .replace('#', '')
    .match(/../g)! // allow-parent-path: regex matching two hex digits, not a path
    .map((part) => parseInt(part, 16));

const luminance = (hex: string) => {
  const [r, g, b] = channels(hex)
    .map((channel) => channel / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

export const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

/** A translucent colour as it looks painted over an opaque one. */
const over = (color: ResolvedColor, backdrop: string) => {
  if (color.alpha === 1) return color.hex;
  const back = channels(backdrop);
  return `#${channels(color.hex)
    .map((channel, index) => Math.round(channel * color.alpha + back[index]! * (1 - color.alpha)))
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`;
};

const role = (name: string, mode: Mode) => {
  const found = colorCatalog.find((entry) => entry.name === name);
  if (!found) throw new Error(`Unknown colour role ${name}`);
  return found[mode];
};

/**
 * Contrast of a pair in one mode. A translucent role is composited over the canvas and over
 * the surface, since a tint sits on a page and on a card alike, and the lower result counts.
 */
export const pairContrast = ({ foreground, background }: ContrastPair, mode: Mode) =>
  Math.min(
    ...['bg-canvas', 'bg-surface'].map((backdrop) => {
      const painted = over(role(background, mode), role(backdrop, mode).hex);
      return contrast(over(role(foreground, mode), painted), painted);
    }),
  );
