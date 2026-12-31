'use client';

import { useState } from 'react';
import { Select } from '@/components/atoms/select/select';
import { Tabs, type TabsProps } from '@/components/molecules/tabs/tabs';
import { cn } from '@/lib/cn';

export interface ResponsiveTabsProps extends TabsProps {
  /** The name of the select that takes the place of the tabs, such as "Section". */
  pickerLabel: string;
}

/**
 * Tabs that become a select in a container under 768 px, so many of them never slide on a phone.
 * Both move the same choice and the panels render once.
 */
export function ResponsiveTabs({
  className,
  defaultValue,
  items,
  label,
  onValueChange,
  pickerLabel,
  value,
  ...props
}: ResponsiveTabsProps) {
  const [own, setOwn] = useState(defaultValue ?? items.find((item) => !item.disabled)?.value);
  const selected = value ?? own;
  const change = (next: string) => {
    setOwn(next);
    onValueChange?.(next);
  };
  return (
    <div className={cn('@container', className)} {...props}>
      <div className="mb-4 @3xl:hidden">
        <Select
          aria-label={pickerLabel}
          emptyText=""
          options={items.map((item) =>
            item.disabled
              ? {
                  value: item.value,
                  label: item.label,
                  disabled: true,
                  disabledReason: item.disabledReason,
                }
              : { value: item.value, label: item.label },
          )}
          value={selected}
          onValueChange={change}
        />
      </div>
      <Tabs
        className="@max-3xl:[&>[data-tabs-list]]:hidden"
        items={items}
        label={label}
        value={selected}
        onValueChange={change}
      />
    </div>
  );
}
