import type { LucideIcon } from 'lucide-react';
import type { Ref, SVGAttributes } from 'react';
import { iconData, type IconName } from '@/icons/icon-data';
import { cn } from '@/lib/cn';

export type IconSize = 'sm' | 'md' | 'lg';

interface IconBaseProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  'name' | 'children' | 'dangerouslySetInnerHTML'
> {
  ref?: Ref<SVGSVGElement>;
  size?: IconSize;
  /** Accessible name. Omit for decorative icons next to visible text. */
  label?: string;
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

export function Icon({ icon: Glyph, name, size = 'md', label, className, ...props }: IconProps) {
  if (Glyph)
    return (
      <Glyph
        {...props}
        aria-hidden={label ? undefined : true}
        aria-label={label}
        className={cn('shrink-0', sizeClasses[size], className)}
        focusable="false"
        role={label ? 'img' : undefined}
        strokeWidth={1.75}
      />
    );
  const { viewBox, body } = iconData[name];
  return (
    <svg
      {...props}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={cn('w-icon', `w-icon--${size}`, className)}
      dangerouslySetInnerHTML={{ __html: body }}
      focusable="false"
      role={label ? 'img' : undefined}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
    />
  );
}
