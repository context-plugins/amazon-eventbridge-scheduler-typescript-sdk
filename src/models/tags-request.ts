import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagsRequest = {
  /** The list of tags to associate with the schedule group. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestSchema: Schema<TagsRequest> = s.object<TagsRequest>(
  {
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
