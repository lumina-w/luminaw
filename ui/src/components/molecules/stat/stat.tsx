import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from '@/components/atoms/icon/icon';
import { Text } from '@/components/atoms/text';

export type StatSize = 'sm' | 'md' | 'lg';
export type StatTone = 'success' | 'warning' | 'danger';

export interface StatTrend {
  direction: 'up' | 'down';
  /** Change in words, read by screen readers too ("12% more than May"). */
  children: ReactNode;
  /** Whether the change is good news; colors it green or red. Defaults to up = positive. */
  positive?: boolean;
}

export interface StatProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The figure, already formatted ("$8.2M"). */
  value: ReactNode;
  /** What the figure counts, under it. */
  label: ReactNode;
  /** Muted source or period ("2025, survey"). */
  note?: ReactNode;
  /** The change against another period, in words; colours the value too unless `tone` is set. */
  trend?: StatTrend;
  /** The size of the value: `sm` in a dense strip, `md` in a dashboard, `lg` on a landing page. */
  size?: StatSize;
  /**
   * Colours the value by its own threshold, over the colour of `trend`. The label or the note says
   * the state in words, so the colour is never the only cue.
   */
  tone?: StatTone;
  /** Extra classes for layout, such as a width; never a colour or a size. */
  className?: string;
  /** The root `div`. */
  ref?: Ref<HTMLDivElement>;
}

/** A figure that matters: results on landing pages, KPIs in dashboards. */
export function Stat({
  value,
  label,
  note,
  trend,
  size = 'md',
  tone,
  className,
  ...props
}: StatProps) {
  const positive = trend ? (trend.positive ?? trend.direction === 'up') : false;
  return (
    <div {...props} className={cn('grid content-start gap-(--w-gap-xs)', className)}>
      <Text
        asChild
        variant={`stat-${size}`}
        tone={tone ?? (trend ? (positive ? 'success' : 'danger') : 'accent')}
        className="tabular-nums"
      >
        <span>{value}</span>
      </Text>
      <Text asChild variant="caption">
        <span>{label}</span>
      </Text>
      {trend && (
        <Text
          asChild
          variant="meta"
          tone={positive ? 'success' : 'danger'}
          className="inline-flex items-center gap-(--w-gap-3xs) leading-(--w-font-meta-line-height)"
        >
          <span>
            <Icon name={trend.direction === 'up' ? 'arrow-up' : 'arrow-down'} size="sm" />
            {trend.children}
          </span>
        </Text>
      )}
      {note && (
        <Text asChild variant="caption-sm" tone="secondary">
          <span>{note}</span>
        </Text>
      )}
    </div>
  );
}
