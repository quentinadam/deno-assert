import { checkError } from './checkError.ts';
import type { ErrorExpectation } from './ErrorExpectation.ts';
import { fail } from './fail.ts';

/**
 * Asserts that a function throws an `Error` synchronously, optionally checking its class and message.
 *
 * Use {@linkcode assertRejects} for async functions: a function that returns a promise is reported as a failure.
 *
 * @example
 * ```ts
 * import { assertThrows } from "@quentinadam/assert";
 *
 * const error = assertThrows(() => JSON.parse("{"), { errorClass: SyntaxError, messageIncludes: "JSON" });
 * ```
 *
 * @param fn The function expected to throw.
 * @param expectation The class and message the thrown error must have.
 * @param error A custom message or error to throw if the assertion fails.
 * @returns The thrown error.
 * @throws {AssertionError} If the function does not throw an error matching the expectation and no custom error is
 *   provided.
 */
export function assertThrows<E extends Error = Error>(
  fn: () => unknown,
  expectation?: ErrorExpectation<E>,
  error?: Error | string,
): E {
  let result: unknown;
  try {
    result = fn();
  } catch (thrown) {
    return checkError(thrown, expectation, error);
  }
  if (result instanceof Promise) {
    result.catch(() => {}); // avoid an unrelated unhandled rejection masking this failure
    fail(error, ['expected function to throw, but it returned a promise (use assertRejects for async functions)']);
  }
  fail(error, ['expected function to throw']);
}
