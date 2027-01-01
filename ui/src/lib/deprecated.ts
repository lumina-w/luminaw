export interface Deprecation {
  /** The major version that removes it, such as "5.0.0". */
  removedIn: string;
  /** What to use instead. */
  replacement: string;
}

const warned = new Set<string>();

/**
 * Warns once, and only in development, that a component or a prop of the library goes away. Call it
 * from the component: always when the whole component is deprecated, or when the prop is set.
 */
export function warnDeprecated(name: string, { removedIn, replacement }: Deprecation): void {
  if (process.env.NODE_ENV === 'production' || warned.has(name)) return;
  warned.add(name);
  // eslint-disable-next-line no-console -- the development warning of the deprecation rule
  console.warn(
    `@luminaw/ui: ${name} is deprecated and goes in ${removedIn}. Use ${replacement} instead.`,
  );
}
