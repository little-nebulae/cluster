import type { ArkErrors } from "arktype";

import { flatMessagesByPath } from "arktype";

import type {
  ValidationErrorCode,
  ValidationErrorCore,
  ValidationErrorMeta,
} from "@/error/kinds/validation/core";
import type { SerializedValidationError } from "@/error/kinds/validation/serialized";

import { BaseError } from "@/error/kinds/base/class";
import { VALIDATION_ERROR_CODE } from "@/error/kinds/validation/core";

export class ValidationError
  extends BaseError<ValidationErrorCode, ArkErrors, ValidationErrorMeta>
  implements ValidationErrorCore
{
  readonly code = VALIDATION_ERROR_CODE;

  constructor({ message, cause }: { message?: string; cause: ArkErrors }) {
    super({
      message: message ?? cause.summary,
      cause,
      meta: { issues: flatMessagesByPath(cause), count: cause.count },
    });
    this.name = "ValidationError";
  }

  serialize(): SerializedValidationError {
    return {
      name: this.name,
      message: this.message,
      cause: this.cause.toJSON(),
      stack: this.stack ?? "",
      code: this.code,
      meta: this.meta,
    };
  }
}
