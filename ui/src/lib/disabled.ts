/**
 * A disabled control always says why: `disabledReason` is required whenever `disabled` may be
 * true. Disabled controls expose the reason in a tooltip.
 */
export type DisabledState =
  | { disabled?: false; disabledReason?: string }
  | {
      /**
       * Keeps the control focusable and named but inactive: it sets `aria-disabled`, not the
       * native attribute, and ignores clicks. Pair it with `disabledReason`.
       */
      disabled: boolean;
      /**
       * Why the control is disabled, shown by a Tooltip on hover and focus and read as its
       * description.
       */
      disabledReason: string;
    };

/** Joins `aria-describedby` ids, dropping empty ones. */
export function describedBy(...ids: (string | false | undefined)[]): string | undefined {
  return ids.filter(Boolean).join(' ') || undefined;
}
