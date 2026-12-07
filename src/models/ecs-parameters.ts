import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityProviderStrategyItemSchema,
  type CapacityProviderStrategyItem,
} from "./capacity-provider-strategy-item.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { placementConstraintSchema, type PlacementConstraint } from "./placement-constraint.js";
import { placementStrategySchema, type PlacementStrategy } from "./placement-strategy.js";

export type EcsParameters = {
  /**
   * The Amazon Resource Name (ARN) of the task definition to use if the event target is an Amazon
   * ECS task.
   */
  taskDefinitionArn: string;
  /** The number of tasks to create based on TaskDefinition. The default is 1. */
  taskCount?: number;
  /**
   * Specifies the launch type on which your task is running. The launch type that you specify here
   * must match one of the launch type (compatibilities) of the target task. The FARGATE value is
   * supported only in the Regions where Fargate with Amazon ECS is supported. For more information,
   * see AWS Fargate on Amazon ECS in the Amazon ECS Developer Guide.
   */
  launchType?: string;
  networkConfiguration?: NetworkConfiguration;
  /**
   * Specifies the platform version for the task. Specify only the numeric portion of the platform
   * version, such as 1.1.0.
   */
  platformVersion?: string;
  /** Specifies an ECS task group for the task. The maximum length is 255 characters. */
  group?: string;
  /** The capacity provider strategy to use for the task. */
  capacityProviderStrategy?: CapacityProviderStrategyItem[];
  /**
   * Specifies whether to enable Amazon ECS managed tags for the task. For more information, see
   * Tagging Your Amazon ECS Resources in the Amazon ECS Developer Guide.
   */
  enableEcsManagedTags?: boolean;
  /**
   * Whether or not to enable the execute command functionality for the containers in this task. If
   * true, this enables execute command functionality on all containers in the task.
   */
  enableExecuteCommand?: boolean;
  /**
   * An array of placement constraint objects to use for the task. You can specify up to 10
   * constraints per task (including constraints in the task definition and those specified at
   * runtime).
   */
  placementConstraints?: PlacementConstraint[];
  /** The task placement strategy for a task or service. */
  placementStrategy?: PlacementStrategy[];
  /**
   * Specifies whether to propagate the tags from the task definition to the task. If no value is
   * specified, the tags are not propagated. Tags can only be propagated to the task during task
   * creation. To add tags to a task after task creation, use Amazon ECS's TagResource API action.
   */
  propagateTags?: string;
  /** The reference ID to use for the task. */
  referenceId?: string;
  /**
   * The metadata that you apply to the task to help you categorize and organize them. Each tag
   * consists of a key and an optional value, both of which you define. For more information, see
   * RunTask in the Amazon ECS API Reference.
   */
  tags?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsParametersSchema: Schema<EcsParameters> = s.object<EcsParameters>(
  {
    taskDefinitionArn: s.string(),
    taskCount: s.optional(s.int()),
    launchType: s.optional(s.string()),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    platformVersion: s.optional(s.string()),
    group: s.optional(s.string()),
    capacityProviderStrategy: s.optional(s.array(s.lazy(() => capacityProviderStrategyItemSchema))),
    enableEcsManagedTags: s.optional(s.boolean()),
    enableExecuteCommand: s.optional(s.boolean()),
    placementConstraints: s.optional(s.array(s.lazy(() => placementConstraintSchema))),
    placementStrategy: s.optional(s.array(s.lazy(() => placementStrategySchema))),
    propagateTags: s.optional(s.string()),
    referenceId: s.optional(s.string()),
    tags: s.optional(s.array(s.string())),
    _keysMap: {
      taskDefinitionArn: "TaskDefinitionArn",
      taskCount: "TaskCount",
      launchType: "LaunchType",
      networkConfiguration: "NetworkConfiguration",
      platformVersion: "PlatformVersion",
      group: "Group",
      capacityProviderStrategy: "CapacityProviderStrategy",
      enableEcsManagedTags: "EnableECSManagedTags",
      enableExecuteCommand: "EnableExecuteCommand",
      placementConstraints: "PlacementConstraints",
      placementStrategy: "PlacementStrategy",
      propagateTags: "PropagateTags",
      referenceId: "ReferenceId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
