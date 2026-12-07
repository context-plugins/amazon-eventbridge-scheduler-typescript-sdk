import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisParameters = {
  /**
   * Specifies the shard to which EventBridge Scheduler sends the event. For more information, see
   * Amazon Kinesis Data Streams terminology and concepts in the Amazon Kinesis Streams Developer
   * Guide.
   */
  partitionKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisParametersSchema: Schema<KinesisParameters> = s.object<KinesisParameters>(
  {
    partitionKey: s.string(),
    _keysMap: {
      partitionKey: "PartitionKey",
    },
  },
  { additionalProperties: s.json() },
);
