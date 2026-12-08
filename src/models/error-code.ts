import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An error occurred validating your request. See the error message for details. */
export const ErrorCode = {
  InvalidFormat: "InvalidFormat",
  TrimmedDataAccess: "TrimmedDataAccess",
  ExpiredIterator: "ExpiredIterator",
  ExpiredNextToken: "ExpiredNextToken",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
