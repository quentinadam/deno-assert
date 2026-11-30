/** A constructor of `E`, including abstract classes and constructors with any parameter list. */
export type ErrorClass<E extends Error = Error> = abstract new (...args: never[]) => E;
