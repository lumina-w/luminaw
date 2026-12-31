import type { LucideIcon, LucideProps } from 'lucide-react';
import { iconData, type IconName } from '@/icons/icon-data';

/** A company mark as a Lucide-compatible icon: Lucide ships no brand logos. */
function brandIcon(name: IconName): LucideIcon {
  const { viewBox, body } = iconData[name];
  function BrandIcon({ className, ...props }: LucideProps) {
    // Lucide's own props (stroke width, size) do not apply to a filled mark.
    const { 'aria-hidden': hidden, 'aria-label': label, role } = props;
    return (
      <svg
        aria-hidden={hidden}
        aria-label={label}
        className={className}
        fill="currentColor"
        focusable="false"
        role={role}
        dangerouslySetInnerHTML={{ __html: body }}
        viewBox={viewBox}
        xmlns="http://www.w3.org/2000/svg"
      />
    );
  }
  return BrandIcon as unknown as LucideIcon;
}

export const brandIcons = {
  github: brandIcon('logo-github'),
  google: brandIcon('logo-google'),
  linkedin: brandIcon('logo-linkedin'),
  whatsapp: brandIcon('logo-whatsapp'),
  youtube: brandIcon('logo-youtube'),
};
