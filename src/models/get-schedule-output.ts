import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flexibleTimeWindowSchema, type FlexibleTimeWindow } from "./flexible-time-window.js";
import { targetSchema, type Target } from "./target.js";

export type GetScheduleOutput = {
  /** The Amazon Resource Name (ARN) of the schedule. */
  arn?: string;
  /** The name of the schedule group associated with this schedule. */
  groupName?: string;
  /** The name of the schedule. */
  name?: string;
  /**
   * The expression that defines when the schedule runs. The following formats are supported. at
   * expression - at(yyyy-mm-ddThh:mm:ss) rate expression - rate(value unit) cron expression -
   * cron(fields) You can use at expressions to create one-time schedules that invoke a target once,
   * at the time and in the time zone, that you specify. You can use rate and cron expressions to
   * create recurring schedules. Rate-based schedules are useful when you want to invoke a target at
   * regular intervals, such as every 15 minutes or every five days. Cron-based schedules are useful
   * when you want to invoke a target peri
   */
  scheduleExpression?: string;
  /**
   * The date, in UTC, after which the schedule can begin invoking its target. Depending on the
   * schedule's recurrence expression, invocations might occur on, or after, the StartDate you
   * specify. EventBridge Scheduler ignores StartDate for one-time schedules.
   */
  startDate?: Date;
  /**
   * The date, in UTC, before which the schedule can invoke its target. Depending on the schedule's
   * recurrence expression, invocations might stop on, or before, the EndDate you specify.
   * EventBridge Scheduler ignores EndDate for one-time schedules.
   */
  endDate?: Date;
  /** The description of the schedule. */
  description?: string;
  /** The timezone in which the scheduling expression is evaluated. */
  scheduleExpressionTimezone?: string;
  /** Specifies whether the schedule is enabled or disabled. */
  state?: string;
  /** The time at which the schedule was created. */
  creationDate?: Date;
  /** The time at which the schedule was last modified. */
  lastModificationDate?: Date;
  /** The ARN for a customer managed KMS Key that is be used to encrypt and decrypt your data. */
  kmsKeyArn?: string;
  target?: Target;
  flexibleTimeWindow?: FlexibleTimeWindow;
  /**
   * Indicates the action that EventBridge Scheduler applies to the schedule after the schedule
   * completes invoking the target.
   */
  actionAfterCompletion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduleOutputSchema: Schema<GetScheduleOutput> = s.object<GetScheduleOutput>(
  {
    arn: s.optional(s.string()),
    groupName: s.optional(s.string()),
    name: s.optional(s.string()),
    scheduleExpression: s.optional(s.string()),
    startDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    scheduleExpressionTimezone: s.optional(s.string()),
    state: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModificationDate: s.optional(s.dateTime()),
    kmsKeyArn: s.optional(s.string()),
    target: s.optional(s.lazy(() => targetSchema)),
    flexibleTimeWindow: s.optional(s.lazy(() => flexibleTimeWindowSchema)),
    actionAfterCompletion: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      groupName: "GroupName",
      name: "Name",
      scheduleExpression: "ScheduleExpression",
      startDate: "StartDate",
      endDate: "EndDate",
      description: "Description",
      scheduleExpressionTimezone: "ScheduleExpressionTimezone",
      state: "State",
      creationDate: "CreationDate",
      lastModificationDate: "LastModificationDate",
      kmsKeyArn: "KmsKeyArn",
      target: "Target",
      flexibleTimeWindow: "FlexibleTimeWindow",
      actionAfterCompletion: "ActionAfterCompletion",
    },
  },
  { additionalProperties: s.json() },
);
