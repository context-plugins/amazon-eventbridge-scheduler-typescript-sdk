import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateScheduleGroupOutput = {
  /** The Amazon Resource Name (ARN) of the schedule group. */
  scheduleGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScheduleGroupOutputSchema: Schema<CreateScheduleGroupOutput> =
  s.object<CreateScheduleGroupOutput>(
    {
      scheduleGroupArn: s.string(),
      _keysMap: {
        scheduleGroupArn: "ScheduleGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
