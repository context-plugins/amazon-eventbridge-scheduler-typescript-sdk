import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateScheduleOutput = {
  /** The Amazon Resource Name (ARN) of the schedule that you updated. */
  scheduleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduleOutputSchema: Schema<UpdateScheduleOutput> = s.object<UpdateScheduleOutput>(
  {
    scheduleArn: s.string(),
    _keysMap: {
      scheduleArn: "ScheduleArn",
    },
  },
  { additionalProperties: s.json() },
);
