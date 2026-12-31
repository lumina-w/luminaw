import type { ComponentProps, ReactNode } from 'react';
import { Badge } from '@/components/atoms/badge/badge';
import { Heading } from '@/components/atoms/heading/heading';
import { List } from '@/components/atoms/list/list';
import { Text } from '@/components/atoms/text/text';
import { SectionHeader } from '@/components/molecules/section-header/section-header';
import { cn } from '@/lib/cn';

export interface PricingPlan {
  /** The button of the plan. */
  action: ReactNode;
  /** A word beside the name, such as "Most chosen". */
  badge?: ReactNode;
  /** Who the plan is for. */
  description?: ReactNode;
  /** What it includes, with a check each. */
  features: readonly ReactNode[];
  /** Marks the plan you recommend with the brand colour. */
  highlighted?: boolean;
  /** A stable key. */
  id: string;
  /** The name of the plan. */
  name: ReactNode;
  /** The figure, a `Price` most of the time. */
  price: ReactNode;
  /** A line under the price, such as "Billed yearly". */
  priceNote?: ReactNode;
}

export interface PricingProps extends Omit<ComponentProps<'section'>, 'title' | 'children'> {
  /** The choice of period or currency, over the plans. */
  controls?: ReactNode;
  /** A short label over the title. */
  eyebrow?: ReactNode;
  /** A line under the plans, such as the taxes. */
  footnote?: ReactNode;
  /** One or two sentences under the title. */
  intro?: ReactNode;
  /** The plans, from the smallest to the largest. */
  plans: readonly PricingPlan[];
  /** The title of the section; without it each plan takes a level 2 heading. */
  title?: ReactNode;
}

/** Plans or packages side by side, each with its price, what it includes and its button. */
export function Pricing({
  className,
  controls,
  eyebrow,
  footnote,
  intro,
  plans,
  title,
  ...props
}: PricingProps) {
  return (
    <section className={cn('@container min-w-0', className)} {...props}>
      <div className="grid gap-(--w-gap-3xl)">
        {title && <SectionHeader title={title} label={eyebrow} intro={intro} />}
        {controls && <div className="flex flex-wrap gap-(--w-gap-md)">{controls}</div>}
        <ul className="m-0 grid list-none gap-(--w-gap-2xl) p-0 @2xl:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
          {plans.map((plan) => (
            <li
              key={plan.id}
              data-plan={plan.highlighted ? 'highlighted' : ''}
              className={cn(
                'flex min-w-0 flex-col gap-(--w-gap-lg) rounded-(--w-radius-surface) border border-border bg-surface p-(--w-inset-2xl)',
                plan.highlighted &&
                  'border-(length:--w-border-width-thick) border-action [box-shadow:var(--w-shadow-featured)]',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-(--w-gap-xs)">
                <Heading level={title ? 3 : 2} variant="heading-sm">
                  {plan.name}
                </Heading>
                {plan.badge && <Badge>{plan.badge}</Badge>}
              </div>
              {plan.description && (
                <Text asChild variant="body-sm" tone="secondary">
                  <div>{plan.description}</div>
                </Text>
              )}
              <div className="grid gap-(--w-gap-3xs)">
                {plan.price}
                {plan.priceNote && (
                  <Text asChild variant="caption" tone="secondary">
                    <div>{plan.priceNote}</div>
                  </Text>
                )}
              </div>
              <List marker="check">
                {plan.features.map((feature, position) => (
                  <li key={position}>{feature}</li>
                ))}
              </List>
              <div className="mt-auto [&>[data-button]]:w-full">{plan.action}</div>
            </li>
          ))}
        </ul>
        {footnote && (
          <Text asChild variant="caption" tone="secondary">
            <div>{footnote}</div>
          </Text>
        )}
      </div>
    </section>
  );
}
