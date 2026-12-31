import { bounds, ChartFrame, Grid, HEIGHT, tone, toneClasses, x, y } from '@/lib/chart';
import type { ChartBaseProps, ChartRootProps } from '@/lib/chart';

export interface LineChartProps extends ChartBaseProps, Omit<ChartRootProps, 'className'> {
  /** Fills the area under a single series. */
  area?: boolean;
}

/** Values over time: trends, cash flow, velocity. A hidden table carries the data. */
export function LineChart({
  area = false,
  categories,
  categoryLabel,
  className,
  description,
  formatValue,
  label,
  series,
  size,
  ...rootProps
}: LineChartProps) {
  const { min, max } = bounds(series);
  const base = y(Math.max(min, 0), min, max);
  return (
    <ChartFrame
      {...{ categories, categoryLabel, className, description, formatValue, label, series, size }}
      max={max}
      min={min}
      rootProps={rootProps}
    >
      <svg
        viewBox={`0 0 100 ${HEIGHT}`}
        preserveAspectRatio="none"
        className="block size-full overflow-visible"
      >
        <Grid min={min} max={max} />
        {series.map((s, index) => {
          const points = s.values
            .map((value, i) => `${x(i, categories.length)},${y(value, min, max)}`)
            .join(' ');
          const first = x(0, categories.length);
          const last = x(s.values.length - 1, categories.length);
          return (
            <g key={s.id} className={toneClasses[tone(s, index)]}>
              {area && series.length === 1 && (
                <polygon
                  className="fill-current opacity-12"
                  points={`${first},${base} ${points} ${last},${base}`}
                />
              )}
              <polyline
                className="fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                points={points}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
      </svg>
    </ChartFrame>
  );
}
