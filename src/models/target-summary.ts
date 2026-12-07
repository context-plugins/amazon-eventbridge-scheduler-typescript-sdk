import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetSummary = {
  /** The Amazon Resource Name (ARN) of the target. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetSummarySchema: Schema<TargetSummary> = s.object<TargetSummary>(
  {
    arn: s.string(),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
