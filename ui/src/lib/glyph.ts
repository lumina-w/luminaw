import type { LucideIcon } from 'lucide-react';
import type { IconName } from '@/icons/icon-data';

/** A Lucide icon, or a glyph of the earlier set from a component not yet moved to Lucide. */
export type Glyph = LucideIcon | IconName;

/** The props that draw a glyph with Icon in the colour of the text around it. */
export function glyphProps(glyph: Glyph): { icon: LucideIcon } | { name: IconName } {
  return typeof glyph === 'string' ? { name: glyph } : { icon: glyph };
}
