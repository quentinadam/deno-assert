import { assert } from './assert.ts';
import { expectFailure } from './expectFailure.test.ts';

Deno.test('assert', () => {
  assert(true);
  expectFailure(() => assert(false), 'Assertion failed');
  expectFailure(() => assert(false, 'custom'), 'custom');
  const custom = new RangeError('custom');
  try {
    assert(false, custom);
  } catch (error) {
    assert(error === custom);
  }
});
