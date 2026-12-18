import {
  AnySerializedBaseErrorMetaSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { scope } from "arktype";

import { AnySerializedNodeErrnoExceptionSchema } from "@/kinds/system/cause";
import { AnyNodeSystemErrorCodeSchema } from "@/kinds/system/code";

const SerializedNodeSystemErrorScope = scope({
  SerializedBaseError: SerializedBaseErrorSchema,
  AnyCode: AnyNodeSystemErrorCodeSchema,
  AnySerializedCause: AnySerializedNodeErrnoExceptionSchema,
  AnySerializedMeta: AnySerializedBaseErrorMetaSchema,
  "SerializedNodeSystemError<TCode extends AnyCode, TCause extends AnySerializedCause, TMeta extends AnySerializedMeta>":
    "SerializedBaseError<TCode, TCause, TMeta>",
});
export const SerializedNodeSystemErrorSchema =
  SerializedNodeSystemErrorScope.resolve("SerializedNodeSystemError");
