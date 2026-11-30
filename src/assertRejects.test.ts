import { assert } from './assert.ts';
import { AssertionError } from './AssertionError.ts';
import { assertRejects } from './assertRejects.ts';
import { assertStringIncludes } from './assertStringIncludes.ts';

Deno.test('assertRejects', async () => {
  const error = await assertRejects(() => Promise.reject(new TypeError('boom')), { errorClass: TypeError });
  assert(error instanceof TypeError);
  await assertRejects(() => Promise.reject(new Error('boom')), { message: 'boom' });
  const failure = await assertRejects(() => assertRejects(() => Promise.resolve()), { errorClass: AssertionError });
  assertStringIncludes(failure.message, 'expected promise to reject');
  const sync = await assertRejects(() =>
    assertRejects(() => {
      throw new Error('sync');
    }), { errorClass: AssertionError });
  assertStringIncludes(sync.message, 'threw synchronously');
});
