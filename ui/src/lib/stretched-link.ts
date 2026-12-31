/**
 * A link whose hit area is its nearest `relative` box, so the whole card opens it while the
 * accessible name stays the text of the link. The box also needs `group` for the hover colour.
 */
export const stretchedLink =
  "text-inherit no-underline transition-colors duration-(--w-duration-base) group-hover:text-link-hover after:absolute after:inset-0 after:content-['']";
