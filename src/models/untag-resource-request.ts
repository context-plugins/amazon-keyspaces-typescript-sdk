import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type UntagResourceRequest = {
  /**
   * The Amazon Keyspaces resource that the tags will be removed from. This value is an Amazon
   * Resource Name (ARN).
   */
  resourceArn: string;
  /** A list of existing tags to be removed from the Amazon Keyspaces resource. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
  },
  { additionalProperties: s.json() },
);
