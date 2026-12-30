/** The box shared by the fields a person types in or picks from: Input, Textarea and Select. */
export const fieldClasses =
  'box-border w-full max-w-full min-w-(--w-size-input-min-width) min-h-(--w-size-input) rounded-control border border-border-strong bg-(--w-color-bg-input) font-body text-body-md leading-[1.6] text-fg transition-[border-color,background-color] duration-(--w-duration-base) ease-standard';

/** The row of a checkbox, a radio or a switch: the control with its visible text. */
export const checkRowClasses =
  'group/check inline-flex min-h-(--w-size-form-target) items-center font-body text-body-sm leading-[1.45] text-fg';

/** The native input, invisible over the control drawn beside it. */
export const checkInputClasses =
  'peer absolute inset-0 z-10 m-0 size-full cursor-[inherit] appearance-none opacity-0';

/** The focus outline drawn on the visible control while the native input has the focus. */
export const checkFocusClasses =
  'peer-focus-visible:outline-(length:--w-focus-ring-width) peer-focus-visible:outline-offset-(--w-focus-ring-offset) peer-focus-visible:outline-focus peer-focus-visible:outline-solid';
