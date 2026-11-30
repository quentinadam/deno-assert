import { equals } from './equals.ts';
import { fail } from './fail.ts';
import { inspect } from './inspect.ts';

/**
 * Asserts that two values are deeply equal.
 *
 * Primitives are compared with `===`, except that `NaN` equals `NaN`. Arrays, typed arrays, `ArrayBuffer`s,
 * `DataView`s, `Map`s, `Set`s, `Date`s, `RegExp`s, `URL`s, `Error`s (name, message, cause and enumerable properties),
 * Temporal objects and plain objects are compared by content. Objects must share the same prototype, so `[]` does not
 * equal `{}`. Circular references are supported.
 *
 * Class instances are compared through their enumerable own properties. An instance that has none (because its state
 * lives in `#private` fields or internal slots) cannot be compared meaningfully, so an {@linkcode AssertionError} is
 * thrown rather than reporting a misleading result.
 *
 * @example
 * ```ts
 * import { assertEquals } from "@quentinadam/assert";
 *
 * assertEquals({ a: 1, b: [new Date(0)] }, { a: 1, b: [new Date(0)] }); // passes
 * ```
 *
 * @param actual The actual value.
 * @param expected The expected value.
 * @param error A custom message or error to throw if the values are not equal.
 * @throws {AssertionError} If the values are not deeply equal and no custom error is provided.
 */
export function assertEquals<T>(actual: T, expected: T, error?: Error | string): void {
  if (!equals(actual, expected)) {
    fail(error, [
      'values are not equal',
      `  actual:   ${inspect(actual)}`,
      `  expected: ${inspect(expected)}`,
    ]);
  }
}
