import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleSummarySchema, type ScheduleSummary } from "./schedule-summary.js";

export type ListSchedulesOutput = {
  /**
   * Indicates whether there are additional results to retrieve. If the value is null, there are no
   * more results.
   */
  nextToken?: string;
  /** The schedules that match the specified criteria. */
  schedules: ScheduleSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSchedulesOutputSchema: Schema<ListSchedulesOutput> = s.object<ListSchedulesOutput>(
  {
    nextToken: s.optional(s.string()),
    schedules: s.array(s.lazy(() => scheduleSummarySchema)),
    _keysMap: {
      nextToken: "NextToken",
      schedules: "Schedules",
    },
  },
  { additionalProperties: s.json() },
);
