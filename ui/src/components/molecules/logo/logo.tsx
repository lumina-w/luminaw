import type { ReactNode } from 'react';
import type { BrandName } from '@/brands';
import { cn } from '@/lib/cn';

export type LogoSize = 'sm' | 'md';

export interface LogoProps {
  /** The brand; it picks the wordmark. */
  brand: BrandName;
  /** Extra classes for layout, such as a margin. */
  className?: string;
  /** Makes it a link, usually to the home page. */
  href?: string;
  /** The product after the brand, behind a divider, such as "Docs". */
  product?: ReactNode;
  /** `md` for the header of a site; `sm` for an app or a footer. */
  size?: LogoSize;
  /**
   * The address of the mark, usually `@luminaw/ui/brands/<brand>/icon-192.png`; the files are not
   * bundled into JavaScript.
   */
  src: string;
}

export const brandNames: Record<BrandName, string> = {
  wavival: 'wavival',
  'lumina-w': 'Lúmina W',
};

const sizeClasses: Record<LogoSize, string> = {
  sm: 'text-[1rem]',
  md: 'text-[1.125rem]',
};

/** The mark of a brand with its name, for headers and footers. */
export function Logo({ brand, className, href, product, size = 'md', src }: LogoProps) {
  const content = (
    <>
      <img alt="" className="size-[1.5em] object-contain" src={src} />
      <span data-logo-wordmark="">{brandNames[brand]}</span>
      {product && (
        <>
          <span aria-hidden="true" className="h-[1.1em] w-px bg-border-strong" />{' '}
          <span data-logo-product="" className="text-link">
            {product}
          </span>
        </>
      )}
    </>
  );
  const classes = cn(
    'inline-flex items-center gap-2.5 font-display font-(weight:--w-weight-mark) tracking-[-0.025em] text-fg no-underline',
    sizeClasses[size],
    'leading-none',
    className,
  );
  return href ? (
    <a className={classes} href={href}>
      {content}
    </a>
  ) : (
    <span className={classes}>{content}</span>
  );
}
