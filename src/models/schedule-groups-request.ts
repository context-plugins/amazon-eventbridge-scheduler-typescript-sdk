import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ScheduleGroupsRequest = {
  /** The list of tags to associate with the schedule group. */
  tags?: Tag[];
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If you
   * do not specify a client token, EventBridge Scheduler uses a randomly generated token for the
   * request to ensure idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleGroupsRequestSchema: Schema<ScheduleGroupsRequest> = s.object<ScheduleGroupsRequest>(
  {
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    clientToken: s.optional(s.string()),
    _keysMap: {
      tags: "Tags",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
