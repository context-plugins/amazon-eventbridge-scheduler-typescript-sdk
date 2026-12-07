import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeadLetterConfig = {
  /**
   * The Amazon Resource Name (ARN) of the SQS queue specified as the destination for the
   * dead-letter queue.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deadLetterConfigSchema: Schema<DeadLetterConfig> = s.object<DeadLetterConfig>(
  {
    arn: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
