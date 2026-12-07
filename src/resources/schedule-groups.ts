import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createScheduleGroupOutputSchema,
  type CreateScheduleGroupOutput,
} from "../models/create-schedule-group-output.js";
import {
  getScheduleGroupOutputSchema,
  type GetScheduleGroupOutput,
} from "../models/get-schedule-group-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listScheduleGroupsOutputSchema,
  type ListScheduleGroupsOutput,
} from "../models/list-schedule-groups-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  scheduleGroupsRequestSchema,
  type ScheduleGroupsRequest,
} from "../models/schedule-groups-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ScheduleGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Schedule Group
   *
   * @remarks
   * Creates the specified schedule group.
   *
   * @returns Success
   *
   * @throws {@link ScheduleGroups.CreateScheduleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createScheduleGroup(
    request: ScheduleGroups.CreateScheduleGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateScheduleGroupOutput, ScheduleGroups.CreateScheduleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/schedule-groups/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => scheduleGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createScheduleGroupOutputSchema },
        errorFactory: ScheduleGroups.CreateScheduleGroupError,
      },
      options,
    );
  }

  /**
   * Delete Schedule Group
   *
   * @remarks
   * Deletes the specified schedule group. Deleting a schedule group results in EventBridge
   * Scheduler deleting all schedules associated with the group. When you delete a group, it remains
   * in a DELETING state until all of its associated schedules are deleted. Schedules associated
   * with the group that are set to run while the schedule group is in the process of being deleted
   * might continue to invoke their targets until the schedule group and its associated schedules
   * are deleted. This operation is eventually consistent.
   *
   * @returns Success
   *
   * @throws {@link ScheduleGroups.DeleteScheduleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteScheduleGroup(
    request: ScheduleGroups.DeleteScheduleGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ScheduleGroups.DeleteScheduleGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/schedule-groups/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ScheduleGroups.DeleteScheduleGroupError,
      },
      options,
    );
  }

  /**
   * Get Schedule Group
   *
   * @remarks
   * Retrieves the specified schedule group.
   *
   * @returns Success
   *
   * @throws {@link ScheduleGroups.GetScheduleGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getScheduleGroup(
    request: ScheduleGroups.GetScheduleGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<GetScheduleGroupOutput, ScheduleGroups.GetScheduleGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schedule-groups/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getScheduleGroupOutputSchema },
        errorFactory: ScheduleGroups.GetScheduleGroupError,
      },
      options,
    );
  }

  /**
   * List Schedule Groups
   *
   * @remarks
   * Returns a paginated list of your schedule groups.
   *
   * @returns Success
   *
   * @throws {@link ScheduleGroups.ListScheduleGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listScheduleGroups(
    request: ScheduleGroups.ListScheduleGroupsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListScheduleGroupsOutput, ScheduleGroups.ListScheduleGroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schedule-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NamePrefix", value: request.namePrefix, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listScheduleGroupsOutputSchema },
        errorFactory: ScheduleGroups.ListScheduleGroupsError,
      },
      options,
    );
  }
}

export namespace ScheduleGroups {
  export type CreateScheduleGroupRequest = {
    /** The name of the schedule group that you are creating. */
    name: string;
    body?: ScheduleGroupsRequest;
  };

  export class CreateScheduleGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduleGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteScheduleGroupRequest = {
    /** The name of the schedule group to delete. */
    name: string;
    /**
     * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If
     * you do not specify a client token, EventBridge Scheduler uses a randomly generated token for
     * the request to ensure idempotency.
     */
    clientToken?: string;
  };

  export class DeleteScheduleGroupError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduleGroupError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetScheduleGroupRequest = {
    /** The name of the schedule group to retrieve. */
    name: string;
  };

  export class GetScheduleGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetScheduleGroupError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListScheduleGroupsRequest = {
    /** The name prefix that you can use to return a filtered list of your schedule groups. */
    namePrefix?: string;
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
    /**
     * If specified, limits the number of results returned by this operation. The operation also
     * returns a NextToken which you can use in a subsequent operation to retrieve the next set of
     * results.
     */
    maxResults?: number;
  };

  export class ListScheduleGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListScheduleGroupsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
