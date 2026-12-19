import type { Except } from "type-fest";

import type { SerializedNodeAbortErrorCause } from "@/kinds/abort/serialized";

export interface NodeAbortErrorCause extends Except<
  SerializedNodeAbortErrorCause,
  "cause"
> {
  cause?: unknown;
}
