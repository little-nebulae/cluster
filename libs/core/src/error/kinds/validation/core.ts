import { type } from "arktype";

export const VALIDATION_ERROR_CODE = "VALIDATION_ERROR";
export type ValidationErrorCode = typeof VALIDATION_ERROR_CODE;
export const ValidationErrorCodeSchema = type.unit(VALIDATION_ERROR_CODE);
