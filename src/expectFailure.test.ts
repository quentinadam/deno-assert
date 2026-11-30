import { assert } from './assert.ts';
import { AssertionError } from './AssertionError.ts';

export function expectFailure(fn: () => void, messageIncludes: string) {
  let thrown: unknown;
  try {
    fn();
  } catch (error) {
    thrown = error;
  }
  assert(thrown instanceof AssertionError, `expected an AssertionError, got ${String(thrown)}`);
  assert(thrown.message.includes(messageIncludes), `unexpected message: ${thrown.message}`);
}
