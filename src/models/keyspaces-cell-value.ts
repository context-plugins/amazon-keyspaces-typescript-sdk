import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyspacesCellMapDefinitionSchema,
  type KeyspacesCellMapDefinition,
} from "./keyspaces-cell-map-definition.js";
import { keyspacesCellSchema, type KeyspacesCell } from "./keyspaces-cell.js";

/** Exactly one member is set. */
export type KeyspacesCellValue = {
  /** A value of ASCII text type, containing US-ASCII characters. */
  asciiT?: string;
  /** A 64-bit signed integer value. */
  bigintT?: string;
  /** A binary large object (BLOB) value stored as a Base64-encoded string. */
  blobT?: string;
  /** A Boolean value, either true or false. */
  boolT?: boolean;
  /** A distributed counter value that can be incremented and decremented. */
  counterT?: string;
  /** A date value without a time component, represented as days since epoch (January 1, 1970). */
  dateT?: string;
  /** A variable-precision decimal number value. */
  decimalT?: string;
  /** A 64-bit double-precision floating point value. */
  doubleT?: string;
  /**
   * A duration value with nanosecond precision, representing a period of time encoded as 32-bit
   * months, 32-bit days, and 64-bit nanoseconds.
   */
  durationT?: string;
  /** A 32-bit single-precision floating point value. */
  floatT?: string;
  /** An IP address value, either IPv4 or IPv6 format. */
  inetT?: string;
  /** A 32-bit signed integer value. */
  intT?: string;
  /** An ordered collection of elements that can contain duplicate values. */
  listT?: KeyspacesCell[];
  /** A collection of key-value pairs where each key is unique. */
  mapT?: KeyspacesCellMapDefinition[];
  /** An unordered collection of unique elements. */
  setT?: KeyspacesCell[];
  /** A 16-bit signed integer value. */
  smallintT?: string;
  /** A UTF-8 encoded string value. */
  textT?: string;
  /** A time value without a date component, with nanosecond precision. */
  timeT?: string;
  /** A timestamp value representing date and time with millisecond precision. */
  timestampT?: string;
  /**
   * A universally unique identifier (UUID) that includes a timestamp component, ensuring both
   * uniqueness and time ordering.
   */
  timeuuidT?: string;
  /** An 8-bit signed integer value. */
  tinyintT?: string;
  /**
   * A fixed-length ordered list of elements, where each element can be of a different data type.
   */
  tupleT?: KeyspacesCell[];
  /** A universally unique identifier (UUID) value. */
  uuidT?: string;
  /** A UTF-8 encoded string value, functionally equivalent to text type. */
  varcharT?: string;
  /** An integer value within the +/-10^38 range. */
  varintT?: string;
  /** A user-defined type (UDT) value consisting of named fields, each with its own data type. */
  udtT?: Record<string, KeyspacesCell>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyspacesCellValueSchema: Schema<KeyspacesCellValue> = s.object<KeyspacesCellValue>(
  {
    asciiT: s.optional(s.string()),
    bigintT: s.optional(s.string()),
    blobT: s.optional(s.string()),
    boolT: s.optional(s.boolean()),
    counterT: s.optional(s.string()),
    dateT: s.optional(s.string()),
    decimalT: s.optional(s.string()),
    doubleT: s.optional(s.string()),
    durationT: s.optional(s.string()),
    floatT: s.optional(s.string()),
    inetT: s.optional(s.string()),
    intT: s.optional(s.string()),
    listT: s.optional(s.array(s.lazy(() => keyspacesCellSchema))),
    mapT: s.optional(s.array(s.lazy(() => keyspacesCellMapDefinitionSchema))),
    setT: s.optional(s.array(s.lazy(() => keyspacesCellSchema))),
    smallintT: s.optional(s.string()),
    textT: s.optional(s.string()),
    timeT: s.optional(s.string()),
    timestampT: s.optional(s.string()),
    timeuuidT: s.optional(s.string()),
    tinyintT: s.optional(s.string()),
    tupleT: s.optional(s.array(s.lazy(() => keyspacesCellSchema))),
    uuidT: s.optional(s.string()),
    varcharT: s.optional(s.string()),
    varintT: s.optional(s.string()),
    udtT: s.optional(
      s.record(
        s.string(),
        s.lazy(() => keyspacesCellSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
