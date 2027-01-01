/* Pieces shared by the chart organisms: series types, scales, the frame and its grid. */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { Text } from '@/components/atoms/text';
import { cn } from '@/lib/cn';

export type ChartTone = 1 | 2 | 3 | 4 | 5;

export interface ChartSeries {
  id: string;
  label: string;
  values: readonly number[];
  /** Colour slot `--w-color-chart-<tone>`; defaults to the series order. */
  tone?: ChartTone;
}

export interface ChartBaseProps {
  /** Title of the chart, also the caption of its data table. */
  label: string;
  /** One line under the title: the period, the source. */
  description?: ReactNode;
  /** One label per value, along the category axis. */
  categories: readonly string[];
  /** The values, one list per series, in the order of `categories`. */
  series: readonly ChartSeries[];
  /** Formats axis ticks and the data table ("$1.2M"). */
  formatValue?: (value: number) => string;
  /** Header of the first column of the hidden data table ("Month"). */
  categoryLabel: string;
  /** The height of the plot, or of each bar when the bars are horizontal. */
  size?: 'sm' | 'md' | 'lg';
  /** Extra classes for layout; never a colour or a size. */
  className?: string;
}

/** The native attributes of the `figure` a chart renders. */
export type ChartRootProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** The root element. */
  ref?: Ref<HTMLElement>;
};

/** The colour of a series, for its marks and its swatch in the legend. */
export const toneClasses: Record<ChartTone, string> = {
  1: 'text-(--w-color-chart-1)',
  2: 'text-(--w-color-chart-2)',
  3: 'text-(--w-color-chart-3)',
  4: 'text-(--w-color-chart-4)',
  5: 'text-(--w-color-chart-5)',
};

const plotClasses = {
  sm: 'h-(--w-size-chart-plot)',
  md: 'h-[calc(var(--w-size-chart-plot)*1.5)]',
  lg: 'h-[calc(var(--w-size-chart-plot)*2)]',
};

export const tone = (series: ChartSeries, index: number): ChartTone =>
  series.tone ?? (((index % 5) + 1) as ChartTone);

export function bounds(series: readonly ChartSeries[], stacked = false) {
  const values = stacked
    ? (series[0]?.values.map((_, index) =>
        series.reduce((sum, s) => sum + (s.values[index] ?? 0), 0),
      ) ?? [])
    : series.flatMap((s) => [...s.values]);
  const max = Math.max(0, ...values);
  const min = Math.min(0, ...values);
  return { min, max: max === min ? min + 1 : max };
}

export function ChartFrame({
  label,
  description,
  categories,
  series,
  formatValue = String,
  categoryLabel,
  size = 'md',
  className,
  min,
  max,
  rootProps,
  body,
  children,
}: ChartBaseProps & {
  min: number;
  max: number;
  /** Native attributes for the figure, passed apart because charts hand over all their props. */
  rootProps?: ChartRootProps;
  /** Replaces the plot with the ticks on its left and the categories below. */
  body?: ReactNode;
  children?: ReactNode;
}) {
  const ticks = [max, (max + min) / 2, min];
  // Past a year of months the labels no longer fit: about six stay and the table keeps them all.
  const every = categories.length > 12 ? Math.ceil(categories.length / 6) : 1;
  return (
    <figure {...rootProps} className={cn('m-0 grid min-w-0 gap-(--w-gap-md)', className)}>
      <figcaption className="grid gap-(--w-gap-3xs)">
        <Text asChild variant="heading-xs">
          <span>{label}</span>
        </Text>
        {description && (
          <Text asChild variant="body-sm" tone="secondary">
            <span>{description}</span>
          </Text>
        )}
      </figcaption>
      {series.length > 1 && (
        <ul
          className="m-0 flex list-none flex-wrap gap-x-(--w-gap-lg) gap-y-(--w-gap-xs) p-0 text-caption text-fg-muted"
          aria-hidden="true"
        >
          {series.map((s, index) => (
            <li key={s.id} className="inline-flex items-center gap-(--w-gap-2xs)">
              <span
                className={cn(
                  'size-(--w-size-chart-swatch) rounded-(--w-radius-mark) bg-current',
                  toneClasses[tone(s, index)],
                )}
              />
              {s.label}
            </li>
          ))}
        </ul>
      )}
      {body ?? (
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_auto] gap-x-(--w-gap-xs) gap-y-(--w-gap-3xs)"
          aria-hidden="true"
        >
          <div className="flex flex-col justify-between text-end text-caption text-fg-muted tabular-nums">
            {ticks.map((tick, index) => (
              <span key={index}>{formatValue(tick)}</span>
            ))}
          </div>
          <div className={plotClasses[size]}>{children}</div>
          <div
            className="col-start-2 grid text-center text-caption text-fg-muted"
            style={{ gridTemplateColumns: `repeat(${categories.length}, minmax(0, 1fr))` }}
          >
            {categories.map((category, index) => (
              <span
                key={category}
                className={every === 1 ? 'truncate' : 'flex justify-center whitespace-nowrap'}
              >
                {index % every === 0 && category}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="w-sr-only">
        <table>
          <caption>{label}</caption>
          <thead>
            <tr>
              <th scope="col">{categoryLabel}</th>
              {series.map((s) => (
                <th key={s.id} scope="col">
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((category, row) => (
              <tr key={category}>
                <th scope="row">{category}</th>
                {series.map((s) => (
                  <td key={s.id}>
                    {s.values[row] === undefined ? '' : formatValue(s.values[row])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export const HEIGHT = 100;
export const x = (index: number, count: number) => ((index + 0.5) / count) * 100;
export const y = (value: number, min: number, max: number) =>
  HEIGHT - ((value - min) / (max - min)) * HEIGHT;

export function Grid({ min, max }: { min: number; max: number }) {
  return (
    <g className="stroke-border stroke-1">
      {[0, 0.5, 1].map((step) => (
        <line
          key={step}
          x1={0}
          x2={100}
          y1={step * HEIGHT}
          y2={step * HEIGHT}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {min < 0 && (
        <line
          className="stroke-border-strong"
          data-zero=""
          x1={0}
          x2={100}
          y1={y(0, min, max)}
          y2={y(0, min, max)}
          vectorEffect="non-scaling-stroke"
        />
      )}
    </g>
  );
}
