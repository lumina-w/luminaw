/** The layout the sign-in forms share, so all of them keep the same rhythm. */

/** The form: its blocks one under another. */
export const authForm = 'flex min-w-0 flex-col gap-(--w-gap-2xl)';

/** Fields one under another. */
export const authFields = 'flex min-w-0 flex-col gap-(--w-gap-lg)';

/** Fields in two columns when the form, which must be a container, has room for them. */
export const authGrid = 'grid gap-(--w-gap-lg) @md:grid-cols-2 @md:items-start';

/**
 * A field and its button in a row from the small breakpoint. The label, control and message rows
 * are shared, so the button stays level with the input.
 */
export const authInline =
  'grid gap-(--w-gap-lg) sm:grid-cols-2 sm:grid-rows-[auto_auto_auto] sm:gap-y-(--w-gap-xs) sm:[&>:last-child]:col-start-2 sm:[&>:last-child]:row-start-2';

/** The same row inside a form that is a container. */
export const authInlineContained =
  'grid gap-(--w-gap-lg) @md:grid-cols-2 @md:grid-rows-[auto_auto_auto] @md:gap-y-(--w-gap-xs) @md:[&>:last-child]:col-start-2 @md:[&>:last-child]:row-start-2';

/** The field of `authInline`. */
export const authInlineField = 'sm:row-span-3 sm:grid-rows-subgrid';

/** The field of `authInlineContained`. */
export const authInlineContainedField = '@md:row-span-3 @md:grid-rows-subgrid';

/** The input of a code: wide spacing and figures of one width. */
export const authCode = 'min-w-0 tracking-(--w-font-code-entry-letter-spacing) tabular-nums';

/** The buttons at the end, with the main one last. */
export const authActions = 'flex flex-wrap-reverse items-center justify-end gap-(--w-gap-md)';

/** A long label wraps instead of widening the card on a phone. */
export const authAction =
  'h-auto min-h-touch max-w-full py-(--w-inset-xs) text-center whitespace-normal';
