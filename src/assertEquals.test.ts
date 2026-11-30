import { assert } from './assert.ts';
import { assertEquals } from './assertEquals.ts';
import { assertNotEquals } from './assertNotEquals.ts';
import { expectFailure } from './expectFailure.test.ts';

Deno.test('assertEquals: primitives', () => {
  assertEquals(1, 1);
  assertEquals(NaN, NaN);
  assertEquals(0, -0);
  assertEquals(1n, 1n);
  assertEquals('a', 'a');
  assertEquals<unknown>(undefined, undefined);
  expectFailure(() => assertEquals(1, 2), 'values are not equal\n  actual:   1\n  expected: 2');
  expectFailure(() => assertEquals<unknown>(1, '1'), 'expected: "1"');
  expectFailure(() => assertEquals<unknown>(null, undefined), 'actual:   null');
});

Deno.test('assertEquals: structures', () => {
  assertEquals({ a: [1, { b: 2n }] }, { a: [1, { b: 2n }] });
  assertEquals(new Uint8Array([1, 2]), new Uint8Array([1, 2]));
  assertEquals(new Float64Array([NaN]), new Float64Array([NaN]));
  assertEquals(new Uint8Array([1, 2]).buffer, new Uint8Array([1, 2]).buffer);
  assertEquals(new Map([['a', { x: 1 }]]), new Map([['a', { x: 1 }]]));
  assertEquals(new Set([{ x: 1 }, { x: 2 }]), new Set([{ x: 2 }, { x: 1 }]));
  assertEquals(new Date(0), new Date(0));
  assertEquals(new Date(NaN), new Date(NaN));
  assertEquals(/a/g, /a/g);
  assertEquals(new URL('https://a.test/x'), new URL('https://a.test/x'));
  assertEquals(new Error('x', { cause: 1 }), new Error('x', { cause: 1 }));
  assertEquals(Object.assign(Object.create(null), { a: 1 }), { a: 1 });

  expectFailure(() => assertEquals({ a: 1 }, { a: 2 }), 'values are not equal');
  expectFailure(() => assertEquals<unknown>([], {}), 'values are not equal');
  expectFailure(() => assertEquals<unknown>([1], { 0: 1 }), 'values are not equal');
  expectFailure(() => assertEquals<unknown>(new Uint8Array([1]), [1]), 'values are not equal');
  expectFailure(() => assertEquals<unknown>(new Uint8Array([1]), new Uint16Array([1])), 'values are not equal');
  expectFailure(() => assertEquals<unknown>(new Map(), {}), 'values are not equal');
  expectFailure(() => assertEquals<object>({ x: undefined }, { y: undefined }), 'values are not equal');
  expectFailure(() => assertEquals(new Set([{ x: 1 }, { x: 1 }]), new Set([{ x: 1 }, { x: 2 }])), 'not equal');
  expectFailure(() => assertEquals(new Error('a'), new Error('b')), 'values are not equal');
  expectFailure(() => assertEquals(new Error('a'), new TypeError('a')), 'values are not equal');
  expectFailure(() => assertEquals(/a/g, /a/i), 'values are not equal');
});

Deno.test('assertEquals: circular references', () => {
  const a: Record<string, unknown> = { x: 1 };
  a.self = a;
  const b: Record<string, unknown> = { x: 1 };
  b.self = b;
  assertEquals(a, b);
  const c: Record<string, unknown> = { x: 2 };
  c.self = c;
  expectFailure(() => assertEquals(a, c), '[Circular]');
});

Deno.test('assertEquals: opaque objects', () => {
  class Opaque {
    #value: number;
    constructor(value: number) {
      this.#value = value;
    }
    get value() {
      return this.#value;
    }
  }
  expectFailure(() => assertEquals(new Opaque(1), new Opaque(2)), 'cannot compare values of type Opaque');
  expectFailure(() => assertNotEquals(new Opaque(1), new Opaque(2)), 'cannot compare values of type Opaque');
  const opaque = new Opaque(1);
  assertEquals(opaque, opaque);
});

Deno.test('assertEquals: Temporal', { ignore: typeof Temporal === 'undefined' }, () => {
  assertEquals(Temporal.PlainDate.from('2026-01-01'), Temporal.PlainDate.from('2026-01-01'));
  assertEquals(Temporal.Duration.from('PT1H'), Temporal.Duration.from({ hours: 1 }));
  expectFailure(
    () => assertEquals(Temporal.PlainDate.from('2026-01-01'), Temporal.PlainDate.from('2026-01-02')),
    'Temporal.PlainDate(2026-01-02)',
  );
  expectFailure(() => assertEquals(Temporal.Duration.from('PT1H'), Temporal.Duration.from('PT60M')), 'not equal');
  expectFailure(
    () => assertEquals<unknown>(Temporal.PlainDate.from('2026-01-01'), Temporal.PlainDateTime.from('2026-01-01')),
    'not equal',
  );
});

Deno.test('assertEquals: message formatting', () => {
  expectFailure(
    () => assertEquals(new Map([[1, new Uint8Array([10, 255])]]), new Map()),
    'actual:   Map(1) { 1 => Uint8Array(2) 0aff }',
  );
  expectFailure(() => assertEquals({ 'a-b': [1n, -0] }, { 'a-b': [] }), '{ "a-b": [1n, -0] }');
  expectFailure(() => assertEquals(1, 2, 'custom'), 'custom\n  actual:   1\n  expected: 2');
  const custom = new RangeError('custom');
  try {
    assertEquals(1, 2, custom);
  } catch (error) {
    assert(error === custom);
  }
});
