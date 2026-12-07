import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetSummarySchema, type TargetSummary } from "./target-summary.js";

export type ScheduleSummary = {
  /** The Amazon Resource Name (ARN) of the schedule. */
  arn?: string;
  /** The name of the schedule. */
  name?: string;
  /** The name of the schedule group associated with this schedule. */
  groupName?: string;
  /** Specifies whether the schedule is enabled or disabled. */
  state?: string;
  /** The time at which the schedule was created. */
  creationDate?: Date;
  /** The time at which the schedule was last modified. */
  lastModificationDate?: Date;
  target?: TargetSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSummarySchema: Schema<ScheduleSummary> = s.object<ScheduleSummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    groupName: s.optional(s.string()),
    state: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModificationDate: s.optional(s.dateTime()),
    target: s.optional(s.lazy(() => targetSummarySchema)),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      groupName: "GroupName",
      state: "State",
      creationDate: "CreationDate",
      lastModificationDate: "LastModificationDate",
      target: "Target",
    },
  },
  { additionalProperties: s.json() },
);
