import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the stream. Values can be ENABLING, ENABLED, DISABLING, or DISABLED.
 * Operations on the stream depend on its current status.
 */
export const StreamStatus = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
} as const;
export type StreamStatus = (typeof StreamStatus)[keyof typeof StreamStatus] | (string & {});

export const streamStatusSchema: EnumSchema<StreamStatus> = s.enumOf<StreamStatus>(StreamStatus);
