import type { Success } from "@/result/types";

export function createSuccess<TData>(data: TData): Success<TData> {
  return { success: true, data };
}
