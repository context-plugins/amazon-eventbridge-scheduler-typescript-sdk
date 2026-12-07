import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deadLetterConfigSchema, type DeadLetterConfig } from "./dead-letter-config.js";
import { ecsParametersSchema, type EcsParameters } from "./ecs-parameters.js";
import { eventBridgeParametersSchema, type EventBridgeParameters } from "./event-bridge-parameters.js";
import { kinesisParametersSchema, type KinesisParameters } from "./kinesis-parameters.js";
import { retryPolicySchema, type RetryPolicy } from "./retry-policy.js";
import {
  sageMakerPipelineParametersSchema,
  type SageMakerPipelineParameters,
} from "./sage-maker-pipeline-parameters.js";
import { sqsParametersSchema, type SqsParameters } from "./sqs-parameters.js";

export type Target = {
  /** The Amazon Resource Name (ARN) of the target. */
  arn: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that EventBridge Scheduler will use for this
   * target when the schedule is invoked.
   */
  roleArn: string;
  deadLetterConfig?: DeadLetterConfig;
  retryPolicy?: RetryPolicy;
  /**
   * The text, or well-formed JSON, passed to the target. If you are configuring a templated Lambda,
   * AWS Step Functions, or Amazon EventBridge target, the input must be a well-formed JSON. For all
   * other target types, a JSON is not required. If you do not specify anything for this field,
   * EventBridge Scheduler delivers a default notification to the target.
   */
  input?: string;
  ecsParameters?: EcsParameters;
  eventBridgeParameters?: EventBridgeParameters;
  kinesisParameters?: KinesisParameters;
  sageMakerPipelineParameters?: SageMakerPipelineParameters;
  sqsParameters?: SqsParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetSchema: Schema<Target> = s.object<Target>(
  {
    arn: s.string(),
    roleArn: s.string(),
    deadLetterConfig: s.optional(s.lazy(() => deadLetterConfigSchema)),
    retryPolicy: s.optional(s.lazy(() => retryPolicySchema)),
    input: s.optional(s.string()),
    ecsParameters: s.optional(s.lazy(() => ecsParametersSchema)),
    eventBridgeParameters: s.optional(s.lazy(() => eventBridgeParametersSchema)),
    kinesisParameters: s.optional(s.lazy(() => kinesisParametersSchema)),
    sageMakerPipelineParameters: s.optional(s.lazy(() => sageMakerPipelineParametersSchema)),
    sqsParameters: s.optional(s.lazy(() => sqsParametersSchema)),
    _keysMap: {
      arn: "Arn",
      roleArn: "RoleArn",
      deadLetterConfig: "DeadLetterConfig",
      retryPolicy: "RetryPolicy",
      input: "Input",
      ecsParameters: "EcsParameters",
      eventBridgeParameters: "EventBridgeParameters",
      kinesisParameters: "KinesisParameters",
      sageMakerPipelineParameters: "SageMakerPipelineParameters",
      sqsParameters: "SqsParameters",
    },
  },
  { additionalProperties: s.json() },
);
