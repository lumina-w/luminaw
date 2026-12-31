import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface CohortRow {
  /** The name of the cohort, unique in the grid ("Sep"). */
  label: string;
  /** How many are in it ("24"). */
  size?: ReactNode;
  /** The share that remains in each period, from 0 to 1; null where it has not happened yet. */
  values: readonly (number | null)[];
}

export interface CohortGridProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The header of the column of cohorts ("Cohort"). */
  cohortLabel: string;
  /** Writes each share; a whole percentage by default. */
  formatValue?: (value: number) => string;
  /** The title of the grid. */
  label: string;
  /** One header per period ("Month 0", "Month 1"). */
  periods: readonly string[];
  /** The cohorts, oldest first. */
  rows: readonly CohortRow[];
  /** The header of the column of sizes ("Accounts"); without it the column is not there. */
  sizeLabel?: string;
}

const header = 'p-(--w-inset-xs) text-start text-label-sm whitespace-nowrap text-fg-muted';
const cell = 'rounded-(--w-radius-mark) p-(--w-inset-xs) text-center whitespace-nowrap';

/** Retention by cohort: each cell tinted by how much of the cohort remains. */
export function CohortGrid({
  className,
  cohortLabel,
  formatValue = (value) => `${Math.round(value * 100)}%`,
  label,
  periods,
  rows,
  sizeLabel,
  ...props
}: CohortGridProps) {
  return (
    // A named region that takes focus, so the arrow keys scroll it when it is wider than its box.
    <div
      role="region"
      aria-label={label}
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className={cn('min-w-0 overflow-x-auto', className)}
      {...props}
    >
      <table className="w-full border-separate border-spacing-(--w-gap-4xs) font-body text-body-sm text-fg tabular-nums">
        <Text asChild variant="heading-xs">
          <caption className="pb-(--w-inset-md) text-start">{label}</caption>
        </Text>
        <thead>
          <tr>
            <th scope="col" className={header}>
              {cohortLabel}
            </th>
            {sizeLabel && (
              <th scope="col" className={cn(header, 'text-center')}>
                {sizeLabel}
              </th>
            )}
            {periods.map((period) => (
              <th key={period} scope="col" className={cn(header, 'text-center')}>
                {period}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className={header}>
                {row.label}
              </th>
              {sizeLabel && <td className={cell}>{row.size}</td>}
              {periods.map((period, index) => {
                const value = row.values[index];
                if (value == null) return <td key={period} className={cell} data-level="none" />;
                const level = Math.round(Math.min(Math.max(value, 0), 1) * 100);
                return (
                  <td
                    key={period}
                    className={cn(
                      cell,
                      'bg-[color-mix(in_srgb,var(--w-color-chart-1)_calc(var(--level)*0.5),var(--w-color-bg-surface))]',
                    )}
                    data-level={level}
                    style={{ '--level': `${level}%` } as CSSProperties}
                  >
                    {formatValue(value)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
