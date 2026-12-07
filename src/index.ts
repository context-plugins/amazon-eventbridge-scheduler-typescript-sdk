export { AmazonEventbridgeSchedulerClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { ScheduleGroups } from "./resources/schedule-groups.js";
export { Schedules } from "./resources/schedules.js";
export { Tags } from "./resources/tags.js";

export { awsVpcConfigurationSchema, type AwsVpcConfiguration } from "./models/aws-vpc-configuration.js";
export {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./models/capacity-provider-strategy-item.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createScheduleGroupOutputSchema,
  type CreateScheduleGroupOutput,
} from "./models/create-schedule-group-output.js";
export { createScheduleOutputSchema, type CreateScheduleOutput } from "./models/create-schedule-output.js";
export { deadLetterConfigSchema, type DeadLetterConfig } from "./models/dead-letter-config.js";
export { ecsParametersSchema, type EcsParameters } from "./models/ecs-parameters.js";
export { eventBridgeParametersSchema, type EventBridgeParameters } from "./models/event-bridge-parameters.js";
export { flexibleTimeWindowSchema, type FlexibleTimeWindow } from "./models/flexible-time-window.js";
export {
  getScheduleGroupOutputSchema,
  type GetScheduleGroupOutput,
} from "./models/get-schedule-group-output.js";
export { getScheduleOutputSchema, type GetScheduleOutput } from "./models/get-schedule-output.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export { kinesisParametersSchema, type KinesisParameters } from "./models/kinesis-parameters.js";
export {
  listScheduleGroupsOutputSchema,
  type ListScheduleGroupsOutput,
} from "./models/list-schedule-groups-output.js";
export { listSchedulesOutputSchema, type ListSchedulesOutput } from "./models/list-schedules-output.js";
export {
  listTagsForResourceOutputSchema,
  type ListTagsForResourceOutput,
} from "./models/list-tags-for-resource-output.js";
export { networkConfigurationSchema, type NetworkConfiguration } from "./models/network-configuration.js";
export { placementConstraintSchema, type PlacementConstraint } from "./models/placement-constraint.js";
export { placementStrategySchema, type PlacementStrategy } from "./models/placement-strategy.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { retryPolicySchema, type RetryPolicy } from "./models/retry-policy.js";
export {
  sageMakerPipelineParameterSchema,
  type SageMakerPipelineParameter,
} from "./models/sage-maker-pipeline-parameter.js";
export {
  sageMakerPipelineParametersSchema,
  type SageMakerPipelineParameters,
} from "./models/sage-maker-pipeline-parameters.js";
export { scheduleGroupsRequestSchema, type ScheduleGroupsRequest } from "./models/schedule-groups-request.js";
export { scheduleGroupSummarySchema, type ScheduleGroupSummary } from "./models/schedule-group-summary.js";
export { scheduleSummarySchema, type ScheduleSummary } from "./models/schedule-summary.js";
export { schedulesRequestSchema, type SchedulesRequest } from "./models/schedules-request.js";
export {
  schedulesRequestUpdateScheduleSchema,
  type SchedulesRequestUpdateSchedule,
} from "./models/schedules-request-update-schedule.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { sqsParametersSchema, type SqsParameters } from "./models/sqs-parameters.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { targetSchema, type Target } from "./models/target.js";
export { targetSummarySchema, type TargetSummary } from "./models/target-summary.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { updateScheduleOutputSchema, type UpdateScheduleOutput } from "./models/update-schedule-output.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";

export {
  CoreError as AmazonEventbridgeSchedulerError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
