import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSchema, type Stream } from "./stream.js";

export type ListStreamsOutput = {
  /**
   * An array of stream objects, each containing summary information about a stream including its
   * ARN, status, and associated table information. This list includes all streams that match the
   * request criteria.
   */
  streams?: Stream[];
  /**
   * A pagination token that can be used in a subsequent ListStreams request. This token is returned
   * if the response contains more streams than can be returned in a single response based on the
   * maxResults parameter.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamsOutputSchema: Schema<ListStreamsOutput> = s.object<ListStreamsOutput>(
  {
    streams: s.optional(s.array(s.lazy(() => streamSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
