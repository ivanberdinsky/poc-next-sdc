/**
 * Minimal className joiner. Intentionally no tailwind-merge: component classes
 * are prefixed (`poc:`), consumer classes are not, so they never conflict by
 * name — and the output stays byte-comparable with the Twig version.
 */
export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
