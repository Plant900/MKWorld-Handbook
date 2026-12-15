/**
 * Makes TypeScript check that a `switch` handles every case.
 *
 * In the `default` branch of a switch over a union, the value has type
 * `never` only if every member was handled. If someone adds a new member and
 * forgets a case, passing it here becomes a compile error.
 * https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking
 */
export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
