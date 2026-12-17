export function isError(value: unknown): value is Error {
  if (Object.hasOwn(Error, "isError")) {
    return Error.isError(value);
  }
  return value instanceof Error;
}
