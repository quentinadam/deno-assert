import { checkError } from './checkError.ts';
import type { ErrorExpectation } from './ErrorExpectation.ts';
import { fail } from './fail.ts';
import { inspect } from './inspect.ts';

/**
 * Asserts that a function returns a promise that rejects with an `Error`, optionally checking its class and message.
 *
 * A function that throws synchronously instead of returning a rejected promise is reported as a failure.
 *
 * @example
 * ```ts
 * import { assertRejects } from "@quentinadam/assert";
 *
 * await assertRejects(async () => { throw new TypeError("boom"); }, { errorClass: TypeError, message: "boom" });
 * ```
 *
 * @param fn The function whose returned promise is expected to reject.
 * @param expectation The class and message the rejection error must have.
 * @param error A custom message or error to throw if the assertion fails.
 * @returns A promise resolving to the rejection error.
 * @throws {AssertionError} If the promise does not reject with an error matching the expectation and no custom error
 *   is provided.
 */
export async function assertRejects<E extends Error = Error>(
  fn: () => PromiseLike<unknown>,
  expectation?: ErrorExpectation<E>,
  error?: Error | string,
): Promise<E> {
  let promise: PromiseLike<unknown>;
  try {
    promise = fn();
  } catch (thrown) {
    fail(error, [
      'function threw synchronously instead of returning a rejected promise',
      `  thrown: ${inspect(thrown)}`,
    ]);
  }
  try {
    await promise;
  } catch (thrown) {
    return checkError(thrown, expectation, error);
  }
  fail(error, ['expected promise to reject']);
}
