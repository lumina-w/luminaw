import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Heading } from '@/components/atoms/heading';
import { Text } from '@/components/atoms/text';
import { Button } from '@/components/atoms/button';
import { cn } from '@/lib/cn';

export interface NotFoundProps {
  brand: ReactNode;
  title: string;
  description: string;
  homeLabel: string;
  homeHref?: string;
  variant?: 'wavival' | 'lumina';
  className?: string;
}

export function NotFound({
  brand,
  title,
  description,
  homeLabel,
  homeHref = '/',
  variant = 'lumina',
  className,
}: NotFoundProps) {
  return (
    <main className={cn('w-not-found', `w-not-found--${variant}`, className)}>
      <div className="w-not-found__brand w-not-found__brand--prominent">{brand}</div>
      <Text asChild variant="heading-sm" className="w-not-found__code">
        <p>404</p>
      </Text>
      <Heading level={1} variant="display-md">
        {title}
      </Heading>
      <Text asChild variant="body-lg">
        <p>{description}</p>
      </Text>
      <Button asChild variant="primary" icon={ArrowLeft}>
        <a href={homeHref}>{homeLabel}</a>
      </Button>
    </main>
  );
}
