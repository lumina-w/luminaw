import { type ComponentProps, Fragment, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/icon/icon';
import { Marker } from '@/components/atoms/marker/marker';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';
import { type Glyph, glyphProps } from '@/lib/glyph';

export interface MetaItem {
  /** The text of the fact, such as a date. */
  children: ReactNode;
  /** A decorative icon before the text, such as Clock. */
  icon?: Glyph;
  /** A stable key. */
  id: string;
}

export interface MetaProps extends Omit<ComponentProps<'p'>, 'children'> {
  /** The facts, in order; a diamond separates them. */
  items: MetaItem[];
}

/** One line of facts about a piece, such as its date and reading time. */
export function Meta({ className, items, ...props }: MetaProps) {
  return (
    <Text
      data-meta=""
      tone="secondary"
      variant="meta"
      className={cn('flex flex-wrap items-center gap-2.5 uppercase', className)}
      {...props}
    >
      {items.map((item, position) => (
        <Fragment key={item.id}>
          {position > 0 && (
            <>
              {' '}
              <Marker />{' '}
            </>
          )}
          <span className="inline-flex items-center gap-1.5">
            {item.icon && <Icon {...glyphProps(item.icon)} size="sm" />}
            {item.children}
          </span>
        </Fragment>
      ))}
    </Text>
  );
}
