import type { LucideIcon } from 'lucide-react';
import type { Ref, SVGAttributes } from 'react';
import { toneClasses, type TextTone } from '@/components/atoms/text/text';
import { iconData, type IconName } from '@/icons/icon-data';
import { cn } from '@/lib/cn';

export type IconSize = 'sm' | 'md' | 'lg';
export type IconWeight = 'regular' | 'strong';
/** The tones of Text that read on every surface; on a filled control the icon inherits instead. */
export type IconTone = Exclude<TextTone, 'inverse' | 'on-action'>;

interface IconBaseProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  'name' | 'children' | 'dangerouslySetInnerHTML'
> {
  /**
   * Extra classes for layout, such as a margin or a transition; never to set the size or the
   * colour.
   */
  className?: string;
  /**
   * The accessible name when the icon carries meaning: the glyph becomes `role="img"` with this
   * name. Without it the icon is decorative and `aria-hidden`.
   */
  label?: string;
  /** The `svg` element. */
  ref?: Ref<SVGSVGElement>;
  /** The square glyph size: the `icon-sm` (16 px), `icon-md` (20 px) or `icon-lg` (24 px) token. */
  size?: IconSize;
  /**
   * A text colour role shared with Text. Without a tone the icon takes the colour of the text
   * around it (`currentColor`).
   */
  tone?: IconTone;
  /**
   * The stroke: `regular` (1.75) for every icon; `strong` (3) only for a check mark that must read
   * at the small size inside a control.
   */
  weight?: IconWeight;
}

export type IconProps = IconBaseProps &
  (
    | {
        /** A Lucide icon component, imported from `lucide-react`. */
        icon: LucideIcon;
        name?: never;
      }
    | {
        icon?: never;
        /** A glyph of the earlier set, for the components not yet moved to Lucide. */
        name: IconName;
      }
  );

export const iconNames = Object.keys(iconData) as IconName[];

const sizeClasses: Record<IconSize, string> = {
  sm: 'size-(--w-size-icon-sm)',
  md: 'size-(--w-size-icon-md)',
  lg: 'size-(--w-size-icon-lg)',
};

const strokes: Record<IconWeight, number> = { regular: 1.75, strong: 3 };

export function Icon({
  className,
  icon: Glyph,
  label,
  name,
  size = 'md',
  tone,
  weight = 'regular',
  ...props
}: IconProps) {
  const shared = {
    ...props,
    'aria-hidden': label ? undefined : true,
    'aria-label': label,
    focusable: 'false',
    role: label ? 'img' : undefined,
  } as const;
  if (Glyph)
    return (
      <Glyph
        {...shared}
        className={cn('shrink-0', sizeClasses[size], tone && toneClasses[tone], className)}
        strokeWidth={strokes[weight]}
      />
    );
  const { viewBox, body } = iconData[name];
  return (
    <svg
      {...shared}
      className={cn('w-icon', `w-icon--${size}`, tone && toneClasses[tone], className)}
      dangerouslySetInnerHTML={{ __html: body }}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
    />
  );
}
