import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SqsParameters = {
  /** The FIFO message group ID to use as the target. */
  messageGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sqsParametersSchema: Schema<SqsParameters> = s.object<SqsParameters>(
  {
    messageGroupId: s.optional(s.string()),
    _keysMap: {
      messageGroupId: "MessageGroupId",
    },
  },
  { additionalProperties: s.json() },
);
