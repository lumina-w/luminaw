import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from '@/components/atoms/icon/icon';
import { Text } from '@/components/atoms/text/text';

export type StatSize = 'sm' | 'md' | 'lg';

export interface StatTrend {
  direction: 'up' | 'down';
  /** Change in words, read by screen readers too ("12% more than May"). */
  children: ReactNode;
  /** Whether the change is good news; colors it green or red. Defaults to up = positive. */
  positive?: boolean;
}

export interface StatProps {
  value: ReactNode;
  label: ReactNode;
  /** Muted source or period ("2025, survey"). */
  note?: ReactNode;
  trend?: StatTrend;
  size?: StatSize;
  className?: string;
}

/** A figure that matters: results on landing pages, KPIs in dashboards. */
export function Stat({ value, label, note, trend, size = 'md', className }: StatProps) {
  const positive = trend ? (trend.positive ?? trend.direction === 'up') : false;
  return (
    <div className={cn('w-stat', `w-stat--${size}`, className)}>
      <Text
        asChild
        variant={`stat-${size}`}
        tone={trend ? (positive ? 'success' : 'danger') : 'accent'}
        className="w-stat__value"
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
          className="w-stat__trend"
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
