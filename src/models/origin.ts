import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The origin or source of this change data capture record. */
export const Origin = {
  User: "USER",
  Replication: "REPLICATION",
  Ttl: "TTL",
} as const;
export type Origin = (typeof Origin)[keyof typeof Origin] | (string & {});

export const originSchema: EnumSchema<Origin> = s.enumOf<Origin>(Origin);
