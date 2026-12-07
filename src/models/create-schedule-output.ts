import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateScheduleOutput = {
  /** The Amazon Resource Name (ARN) of the schedule. */
  scheduleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScheduleOutputSchema: Schema<CreateScheduleOutput> = s.object<CreateScheduleOutput>(
  {
    scheduleArn: s.string(),
    _keysMap: {
      scheduleArn: "ScheduleArn",
    },
  },
  { additionalProperties: s.json() },
);
