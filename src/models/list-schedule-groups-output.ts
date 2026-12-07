import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleGroupSummarySchema, type ScheduleGroupSummary } from "./schedule-group-summary.js";

export type ListScheduleGroupsOutput = {
  /**
   * Indicates whether there are additional results to retrieve. If the value is null, there are no
   * more results.
   */
  nextToken?: string;
  /** The schedule groups that match the specified criteria. */
  scheduleGroups: ScheduleGroupSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScheduleGroupsOutputSchema: Schema<ListScheduleGroupsOutput> =
  s.object<ListScheduleGroupsOutput>(
    {
      nextToken: s.optional(s.string()),
      scheduleGroups: s.array(s.lazy(() => scheduleGroupSummarySchema)),
      _keysMap: {
        nextToken: "NextToken",
        scheduleGroups: "ScheduleGroups",
      },
    },
    { additionalProperties: s.json() },
  );
