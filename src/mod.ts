/**
 * Assertion utilities for runtime value validation and tests.
 *
 * This module provides an {@linkcode assert} function for asserting conditions at runtime, a set of assertion helpers
 * for tests ({@linkcode assertEquals}, {@linkcode assertNotEquals}, {@linkcode assertThrows},
 * {@linkcode assertRejects} and {@linkcode assertStringIncludes}), and the {@linkcode AssertionError} class they throw.
 *
 * Every assertion accepts an optional last `error` argument. When it is a string, it replaces the summary line of the
 * {@linkcode AssertionError} message (details such as the actual and expected values are still appended). When it is
 * an `Error`, that error is thrown as is.
 *
 * @example
 * ```ts
 * import { assert, AssertionError } from "@quentinadam/assert";
 *
 * assert(1 + 1 === 2); // passes
 *
 * try {
 *   assert(1 + 1 === 3);
 * } catch (e) {
 *   // throws AssertionError
 * }
 *
 * try {
 *   assert(1 + 1 === 3, "Math is broken");
 * } catch (e) {
 *   // throws AssertionError with custom message
 * }
 *
 * try {
 *   assert(1 + 1 === 3, new Error("Math is broken"));
 * } catch (e) {
 *   // throws a custom Error
 * }
 *
 * const value: string | undefined = "hello";
 * assert(value !== undefined); // narrows the type of value to string
 * value.toUpperCase(); // works
 * ```
 *
 * @example
 * ```ts
 * import { assertEquals, assertThrows } from "@quentinadam/assert";
 *
 * assertEquals({ a: [1, 2n], b: new Map([["x", new Uint8Array([1])]]) }, {
 *   a: [1, 2n],
 *   b: new Map([["x", new Uint8Array([1])]]),
 * });
 *
 * const error = assertThrows(() => JSON.parse("{"), { errorClass: SyntaxError });
 * error; // typed as SyntaxError
 * ```
 *
 * @module
 */

export { assert } from './assert.ts';
export { assertEquals } from './assertEquals.ts';
export { AssertionError } from './AssertionError.ts';
export { assertNotEquals } from './assertNotEquals.ts';
export { assertRejects } from './assertRejects.ts';
export { assertStringIncludes } from './assertStringIncludes.ts';
export { assertThrows } from './assertThrows.ts';
export type { ErrorClass } from './ErrorClass.ts';
export type { ErrorExpectation } from './ErrorExpectation.ts';
