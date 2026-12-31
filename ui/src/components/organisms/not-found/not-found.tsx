import { ArrowLeft } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from '@/components/atoms/button/button';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { cn } from '@/lib/cn';

export interface NotFoundProps extends Omit<ComponentProps<'main'>, 'children' | 'title'> {
  /** The logo. */
  brand: ReactNode;
  /** What the person can do. */
  description: string;
  /** Where the button goes. */
  homeHref?: string;
  /** The text of the button. */
  homeLabel: string;
  /** What happened. */
  title: string;
}

/** The page for an address that does not exist, with a way back. */
export function NotFound({
  brand,
  className,
  description,
  homeHref = '/',
  homeLabel,
  title,
  ...props
}: NotFoundProps) {
  return (
    <main
      className={cn(
        'flex min-h-128 flex-col items-center gap-(--w-gap-lg) bg-canvas p-(--w-inset-3xl) text-center text-fg *:max-w-2xl',
        className,
      )}
      {...props}
    >
      <div className="mb-(--w-gap-2xl)">{brand}</div>
      <Text variant="heading-sm" tone="secondary">
        404
      </Text>
      <Heading level={1} variant="display-md">
        {title}
      </Heading>
      <Text variant="body-lg">{description}</Text>
      <Button asChild icon={ArrowLeft}>
        <a href={homeHref}>{homeLabel}</a>
      </Button>
    </main>
  );
}
