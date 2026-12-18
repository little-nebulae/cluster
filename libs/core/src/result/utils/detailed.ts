import type { DetailedSuccess, ResultDetails } from "@/result/types/detailed";

export function createDetailedSuccess<TData>({
  data,
  details,
}: {
  data: TData;
  details: ResultDetails;
}): DetailedSuccess<TData> {
  return { success: true, data, details };
}
