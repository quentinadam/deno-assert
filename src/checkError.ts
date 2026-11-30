import type { ErrorExpectation } from './ErrorExpectation.ts';
import { fail } from './fail.ts';
import { inspect } from './inspect.ts';

export function checkError<E extends Error>(
  thrown: unknown,
  expectation: ErrorExpectation<E> | undefined,
  error: Error | string | undefined,
): E {
  if (!(thrown instanceof Error)) {
    fail(error, [
      'thrown value is not an Error',
      `  thrown: ${inspect(thrown)}`,
    ]);
  }
  const { errorClass, message, messageIncludes } = expectation ?? {};
  if (errorClass !== undefined && !(thrown instanceof errorClass)) {
    fail(error, [
      `thrown error is not an instance of ${errorClass.name}`,
      `  thrown: ${inspect(thrown)}`,
    ]);
  }
  if (message !== undefined && thrown.message !== message) {
    fail(error, [
      'thrown error message does not match',
      `  actual:   ${inspect(thrown.message)}`,
      `  expected: ${inspect(message)}`,
    ]);
  }
  if (messageIncludes !== undefined && !thrown.message.includes(messageIncludes)) {
    fail(error, [
      'thrown error message does not include expected substring',
      `  actual:              ${inspect(thrown.message)}`,
      `  expected to include: ${inspect(messageIncludes)}`,
    ]);
  }
  return thrown as E;
}
