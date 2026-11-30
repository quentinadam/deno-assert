import { equals } from './equals.ts';
import { fail } from './fail.ts';
import { inspect } from './inspect.ts';

/**
 * Asserts that two values are not deeply equal, using the same comparison as {@linkcode assertEquals}.
 *
 * @param actual The actual value.
 * @param expected The value that `actual` must differ from.
 * @param error A custom message or error to throw if the values are equal.
 * @throws {AssertionError} If the values are deeply equal and no custom error is provided.
 */
export function assertNotEquals<T>(actual: T, expected: T, error?: Error | string): void {
  if (equals(actual, expected)) {
    fail(error, [
      'values are unexpectedly equal',
      `  actual: ${inspect(actual)}`,
    ]);
  }
}
