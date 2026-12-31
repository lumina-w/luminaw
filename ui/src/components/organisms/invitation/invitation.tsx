import type { ComponentProps, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/avatar/avatar';
import { Heading } from '@/components/atoms/heading/heading';
import { Text } from '@/components/atoms/text/text';
import { EmptyState } from '@/components/molecules/empty-state/empty-state';
import { Row } from '@/components/molecules/row/row';
import { cn } from '@/lib/cn';

export type InvitationStatus = 'expired' | 'invalid' | 'used' | 'valid';

export interface InvitationFact {
  /** A stable key. */
  id: string;
  /** The name of the fact. */
  label: ReactNode;
  /** The fact. */
  value: ReactNode;
}

export interface InvitationProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The form that accepts it, shown while the invitation is valid. */
  children?: ReactNode;
  /** What the person can do once inside. */
  description?: ReactNode;
  /** The role, the products or the last day. */
  facts?: readonly InvitationFact[];
  /** Who invites; the photo is optional. */
  inviter?: { name: string; src?: string };
  /** Whether it can still be used. */
  status: InvitationStatus;
  /** Who invites and to what: "Ana Torres invited you to the team". */
  title: ReactNode;
  /** What shows when it cannot be used: what happened and what to do. */
  unavailable?: { action?: ReactNode; description?: ReactNode; title: ReactNode };
}

/**
 * Where the link of an invitation leads: who invites, to what and with which role, and the form
 * that accepts it. One that expired, was used or does not exist shows `unavailable` instead.
 */
export function Invitation({
  children,
  className,
  description,
  facts,
  inviter,
  status,
  title,
  unavailable,
  ...props
}: InvitationProps) {
  const closed = status !== 'valid' && unavailable;
  return (
    <div
      data-status={status}
      className={cn('grid min-w-0 gap-(--w-gap-2xl)', className)}
      {...props}
    >
      {closed ? (
        <EmptyState
          level={1}
          title={unavailable.title}
          description={unavailable.description}
          action={unavailable.action}
        />
      ) : (
        <>
          <header className="grid justify-items-center gap-(--w-gap-md) text-center">
            {inviter && (
              <span aria-hidden="true">
                <Avatar name={inviter.name} src={inviter.src} size="lg" />
              </span>
            )}
            <Heading level={1} variant="heading-lg">
              {title}
            </Heading>
            {description && (
              <Text asChild tone="secondary">
                <div>{description}</div>
              </Text>
            )}
          </header>
          {facts && facts.length > 0 && (
            <div className="grid border-t border-border">
              {facts.map((fact) => (
                <Row key={fact.id} label={fact.label}>
                  {fact.value}
                </Row>
              ))}
            </div>
          )}
          {children}
        </>
      )}
    </div>
  );
}
