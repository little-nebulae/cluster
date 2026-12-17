export const DEFAULT_FAILURE_REASON = "some unknown exception";

export function composeErrorMessage({
  operation,
  reason = `of ${DEFAULT_FAILURE_REASON}`,
}: Readonly<{
  operation: string;
  reason?: string;
}>) {
  return `Failed to ${operation} because ${reason}.`;
}
