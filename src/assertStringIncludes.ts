import { fail } from './fail.ts';
import { inspect } from './inspect.ts';

/**
 * Asserts that a string contains a substring.
 *
 * @param actual The string to search in.
 * @param expected The substring that `actual` must contain.
 * @param error A custom message or error to throw if the substring is not found.
 * @throws {AssertionError} If `actual` does not contain `expected` and no custom error is provided.
 */
export function assertStringIncludes(actual: string, expected: string, error?: Error | string): void {
  if (!actual.includes(expected)) {
    fail(error, [
      'string does not include expected substring',
      `  actual:              ${inspect(actual)}`,
      `  expected to include: ${inspect(expected)}`,
    ]);
  }
}
