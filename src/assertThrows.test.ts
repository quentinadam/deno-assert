import { assert } from './assert.ts';
import { assertThrows } from './assertThrows.ts';
import { expectFailure } from './expectFailure.test.ts';

Deno.test('assertThrows', () => {
  const error = assertThrows(() => JSON.parse('{'), { errorClass: SyntaxError });
  assert(error instanceof SyntaxError);
  assertThrows(() => {
    throw new Error('boom');
  }, { message: 'boom', messageIncludes: 'oo' });
  expectFailure(() => assertThrows(() => {}), 'expected function to throw');
  expectFailure(() => assertThrows(() => Promise.reject(new Error())), 'use assertRejects');
  expectFailure(() =>
    assertThrows(() => {
      throw 'string';
    }), 'thrown value is not an Error\n  thrown: "string"');
  expectFailure(() =>
    assertThrows(() => {
      throw new Error('boom');
    }, { errorClass: TypeError }), 'not an instance of TypeError');
  expectFailure(() =>
    assertThrows(() => {
      throw new Error('boom');
    }, { message: 'bam' }), 'expected: "bam"');
  expectFailure(() =>
    assertThrows(() => {
      throw new Error('boom');
    }, { messageIncludes: 'bam' }), 'expected to include: "bam"');
  expectFailure(() => assertThrows(() => {}, undefined, 'custom'), 'custom');
});
