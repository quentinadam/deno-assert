import type { ErrorClass } from './ErrorClass.ts';

/** The expectations a thrown error must satisfy in {@linkcode assertThrows} and {@linkcode assertRejects}. */
export interface ErrorExpectation<E extends Error = Error> {
  /** The class the error must be an instance of. Also narrows the returned error type. */
  errorClass?: ErrorClass<E>;
  /** The exact message the error must have. */
  message?: string;
  /** A substring the error message must contain. */
  messageIncludes?: string;
}
