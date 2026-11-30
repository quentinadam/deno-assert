import { AssertionError } from './AssertionError.ts';

/**
 * Asserts that a value is true.
 *
 * @param value The value to assert is true.
 * @param error The error to throw if the value is not true.
 *   If not provided, an {@linkcode AssertionError} will be thrown.
 *   If a string is provided, it will be used as the error message for the {@linkcode AssertionError}.
 * @throws {AssertionError} If the value is not true and no custom error is provided.
 */
export function assert(value: boolean, error?: Error | string): asserts value {
  if (value !== true) {
    if (error === undefined) {
      error = new AssertionError();
    } else if (typeof error === 'string') {
      error = new AssertionError(error);
    }
    throw error;
  }
}
