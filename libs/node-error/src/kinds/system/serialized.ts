import {
  AnySerializedBaseErrorMetaSchema,
  SerializedBaseErrorSchema,
} from "@little-nebulae/cluster-core";
import { scope } from "arktype";

import { AnySerializedNodeErrnoExceptionSchema } from "@/kinds/system/cause";
import { AnyNodeSystemErrorCodeSchema } from "@/kinds/system/code";

const SerializedNodeSystemErrorScope = scope({
  SerializedBaseError: SerializedBaseErrorSchema,
  Code: AnyNodeSystemErrorCodeSchema,
  Cause: AnySerializedNodeErrnoExceptionSchema,
  Meta: AnySerializedBaseErrorMetaSchema,
  "SerializedNodeSystemError<TCode extends Code, TCause extends Cause, TMeta extends Meta>":
    "SerializedBaseError<TCode, TCause, TMeta>",
});
export const SerializedNodeSystemErrorSchema =
  SerializedNodeSystemErrorScope.resolve("SerializedNodeSystemError");
