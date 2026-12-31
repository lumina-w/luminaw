/** Digits of a one-time code from an authenticator app or an email. */
export const CODE_LENGTH = 6;

export interface CodeFormat {
  /** How many characters the code has. */
  length?: number;
  /** Letters as well as digits, as in a recovery code. */
  alphanumeric?: boolean;
}

/**
 * Keeps only the characters a code can hold, so a pasted "123 456" becomes "123456". Letters keep
 * their case: some services compare it.
 */
export function codeDigits(
  value: string,
  { length = CODE_LENGTH, alphanumeric = false }: CodeFormat = {},
): string {
  return value.replace(alphanumeric ? /[^a-z\d]/gi : /\D/g, '').slice(0, length);
}

export function isCode(value: string, format: CodeFormat = {}): boolean {
  return value.length === (format.length ?? CODE_LENGTH) && codeDigits(value, format) === value;
}

/**
 * One "@" between a local part and a domain with an inner dot, no whitespace. Checked without a
 * regular expression so a long crafted input costs linear time (no backtracking).
 */
export function isEmail(value: string): boolean {
  const email = value.trim();
  if (/\s/.test(email)) return false;
  const at = email.indexOf('@');
  if (at < 1 || at !== email.lastIndexOf('@')) return false;
  const domain = email.slice(at + 1);
  const dot = domain.lastIndexOf('.');
  return dot > 0 && dot < domain.length - 1;
}

/** Seconds as m:ss, for a resend countdown. */
export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
