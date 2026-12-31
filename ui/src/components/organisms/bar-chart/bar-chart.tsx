import { cn } from '@/lib/cn';
import { tone, toneClasses, bounds, ChartFrame, HEIGHT, y, Grid } from '@/lib/chart';
import type { ChartBaseProps, ChartRootProps, ChartTone } from '@/lib/chart';

export type BarChartOrientation = 'vertical' | 'horizontal';

export interface BarChartProps extends ChartBaseProps, Omit<ChartRootProps, 'className'> {
  /**
   * `horizontal` lays the bars from left to right, with the category on the left and the value at
   * the end of each bar: long category names, a funnel, a ranking.
   */
  orientation?: BarChartOrientation;
  /** Stacks the series in one bar per category instead of side by side. */
  stacked?: boolean;
}

/** Amounts per category: income against expenses, deals per stage. */
export function BarChart({
  categories,
  categoryLabel,
  className,
  description,
  formatValue,
  label,
  orientation = 'vertical',
  series,
  size,
  stacked = false,
  ...rootProps
}: BarChartProps) {
  const { min, max } = bounds(series, stacked);
  const frame = {
    categories,
    categoryLabel,
    className,
    description,
    formatValue,
    label,
    max,
    min,
    rootProps,
    series,
    size,
  };
  if (orientation === 'horizontal')
    return <ChartFrame {...frame} body={<HorizontalBars {...frame} stacked={stacked} />} />;

  const slot = 100 / categories.length;
  const inner = slot * 0.7;
  const width = stacked ? inner : inner / Math.max(series.length, 1);
  return (
    <ChartFrame {...frame}>
      <svg
        viewBox={`0 0 100 ${HEIGHT}`}
        preserveAspectRatio="none"
        className="block size-full overflow-visible"
      >
        <Grid min={min} max={max} />
        {categories.map((category, i) => {
          let base = 0;
          return (
            <g key={category}>
              {series.map((s, index) => {
                const value = s.values[i] ?? 0;
                const start = stacked ? base : 0;
                const end = start + value;
                if (stacked) base = end;
                const top = y(Math.max(start, end), min, max);
                const bottom = y(Math.min(start, end), min, max);
                const left = i * slot + (slot - inner) / 2 + (stacked ? 0 : index * width);
                return (
                  <rect
                    key={s.id}
                    className={cn('fill-current', toneClasses[tone(s, index)])}
                    x={left}
                    y={top}
                    width={width}
                    height={Math.max(bottom - top, 0)}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
    </ChartFrame>
  );
}

const thickness = {
  sm: 'h-(--w-size-chart-bar)',
  md: 'h-[calc(var(--w-size-chart-bar)*1.5)]',
  lg: 'h-[calc(var(--w-size-chart-bar)*2)]',
};

/** One bar, or one stack of segments, and its value. */
type Bar = {
  id: string;
  value: number;
  segments: { id: string; value: number; tone: ChartTone }[];
};

/** Drawn in HTML, not SVG, so the names wrap and the values keep their size at any width. */
function HorizontalBars({
  categories,
  formatValue = String,
  max,
  min,
  series,
  size = 'md',
  stacked,
}: ChartBaseProps & { min: number; max: number; stacked: boolean }) {
  const at = (value: number) => ((value - min) / (max - min)) * 100;
  const barsOf = (index: number): Bar[] => {
    const segments = series.map((s, order) => ({
      id: s.id,
      value: s.values[index] ?? 0,
      tone: tone(s, order),
    }));
    return stacked
      ? [{ id: 'total', value: segments.reduce((sum, { value }) => sum + value, 0), segments }]
      : segments.map((segment) => ({ id: segment.id, value: segment.value, segments: [segment] }));
  };
  const rows = categories.map((category, index) => ({ category, bars: barsOf(index) }));
  // Room for the widest value past the end of the longest bar, on each side that has bars.
  const widest = Math.max(
    0,
    ...rows.flatMap(({ bars }) => bars.map(({ value }) => formatValue(value).length)),
  );
  const room = `${widest + 1}ch`;

  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-[fit-content(40%)_minmax(0,1fr)] items-center gap-x-(--w-gap-md) gap-y-(--w-gap-sm) text-caption tabular-nums"
      data-orientation="horizontal"
    >
      {rows.map(({ category, bars }) => (
        <div key={category} className="contents">
          <span className="min-w-0 text-fg-muted">{category}</span>
          <div
            className="grid gap-(--w-gap-3xs)"
            style={{ paddingInlineEnd: room, paddingInlineStart: min < 0 ? room : undefined }}
          >
            {bars.map(({ id, value, segments }) => {
              let base = 0;
              return (
                <div key={id} className={cn('relative flex items-center', thickness[size])}>
                  {segments.map((segment) => {
                    const start = Math.min(base, base + segment.value);
                    base += segment.value;
                    return (
                      <span
                        key={segment.id}
                        className={cn(
                          'absolute inset-y-0 bg-current forced-colors:bg-[Highlight]',
                          toneClasses[segment.tone],
                        )}
                        data-bar=""
                        style={{
                          left: `${at(start)}%`,
                          width: `${(Math.abs(segment.value) / (max - min)) * 100}%`,
                        }}
                      />
                    );
                  })}
                  <span
                    className={cn(
                      'absolute px-(--w-gap-2xs) whitespace-nowrap text-fg',
                      value < 0 && '-translate-x-full',
                    )}
                    style={{ left: `${at(value)}%` }}
                  >
                    {formatValue(value)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
