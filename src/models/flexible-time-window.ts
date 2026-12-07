import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexibleTimeWindow = {
  /** Determines whether the schedule is invoked within a flexible time window. */
  mode: string;
  /** The maximum time window during which a schedule can be invoked. */
  maximumWindowInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flexibleTimeWindowSchema: Schema<FlexibleTimeWindow> = s.object<FlexibleTimeWindow>(
  {
    mode: s.string(),
    maximumWindowInMinutes: s.optional(s.int()),
    _keysMap: {
      mode: "Mode",
      maximumWindowInMinutes: "MaximumWindowInMinutes",
    },
  },
  { additionalProperties: s.json() },
);
