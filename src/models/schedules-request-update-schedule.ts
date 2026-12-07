import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flexibleTimeWindowSchema, type FlexibleTimeWindow } from "./flexible-time-window.js";
import { targetSchema, type Target } from "./target.js";

export type SchedulesRequestUpdateSchedule = {
  /**
   * The name of the schedule group with which the schedule is associated. You must provide this
   * value in order for EventBridge Scheduler to find the schedule you want to update. If you omit
   * this value, EventBridge Scheduler assumes the group is associated to the default group.
   */
  groupName?: string;
  /**
   * The expression that defines when the schedule runs. The following formats are supported. at
   * expression - at(yyyy-mm-ddThh:mm:ss) rate expression - rate(value unit) cron expression -
   * cron(fields) You can use at expressions to create one-time schedules that invoke a target once,
   * at the time and in the time zone, that you specify. You can use rate and cron expressions to
   * create recurring schedules. Rate-based schedules are useful when you want to invoke a target at
   * regular intervals, such as every 15 minutes or every five days. Cron-based schedules are useful
   * when you want to invoke a target peri
   */
  scheduleExpression: string;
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
  /** The description you specify for the schedule. */
  description?: string;
  /** The timezone in which the scheduling expression is evaluated. */
  scheduleExpressionTimezone?: string;
  /** Specifies whether the schedule is enabled or disabled. */
  state?: string;
  /**
   * The ARN for the customer managed KMS key that that you want EventBridge Scheduler to use to
   * encrypt and decrypt your data.
   */
  kmsKeyArn?: string;
  target: Target;
  flexibleTimeWindow: FlexibleTimeWindow;
  /**
   * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If you
   * do not specify a client token, EventBridge Scheduler uses a randomly generated token for the
   * request to ensure idempotency.
   */
  clientToken?: string;
  /**
   * Specifies the action that EventBridge Scheduler applies to the schedule after the schedule
   * completes invoking the target.
   */
  actionAfterCompletion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulesRequestUpdateScheduleSchema: Schema<SchedulesRequestUpdateSchedule> =
  s.object<SchedulesRequestUpdateSchedule>(
    {
      groupName: s.optional(s.string()),
      scheduleExpression: s.string(),
      startDate: s.optional(s.dateTime()),
      endDate: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      scheduleExpressionTimezone: s.optional(s.string()),
      state: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
      target: targetSchema,
      flexibleTimeWindow: flexibleTimeWindowSchema,
      clientToken: s.optional(s.string()),
      actionAfterCompletion: s.optional(s.string()),
      _keysMap: {
        groupName: "GroupName",
        scheduleExpression: "ScheduleExpression",
        startDate: "StartDate",
        endDate: "EndDate",
        description: "Description",
        scheduleExpressionTimezone: "ScheduleExpressionTimezone",
        state: "State",
        kmsKeyArn: "KmsKeyArn",
        target: "Target",
        flexibleTimeWindow: "FlexibleTimeWindow",
        clientToken: "ClientToken",
        actionAfterCompletion: "ActionAfterCompletion",
      },
    },
    { additionalProperties: s.json() },
  );
