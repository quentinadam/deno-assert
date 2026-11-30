/**
 * An error that is thrown by the assertion functions of this module.
 */
export class AssertionError extends Error {
  /**
   * Creates a new AssertionError.
   *
   * @param message The error message. Defaults to `"Assertion failed"`.
   */
  constructor(message = 'Assertion failed') {
    super(message);
    this.name = 'AssertionError';
  }
}
