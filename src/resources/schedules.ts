import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createScheduleOutputSchema, type CreateScheduleOutput } from "../models/create-schedule-output.js";
import { getScheduleOutputSchema, type GetScheduleOutput } from "../models/get-schedule-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listSchedulesOutputSchema, type ListSchedulesOutput } from "../models/list-schedules-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  schedulesRequestUpdateScheduleSchema,
  type SchedulesRequestUpdateSchedule,
} from "../models/schedules-request-update-schedule.js";
import { schedulesRequestSchema, type SchedulesRequest } from "../models/schedules-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateScheduleOutputSchema, type UpdateScheduleOutput } from "../models/update-schedule-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Schedules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Schedule
   *
   * @remarks
   * Creates the specified schedule.
   *
   * @returns Success
   *
   * @throws {@link Schedules.CreateScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createSchedule(
    request: Schedules.CreateScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateScheduleOutput, Schedules.CreateScheduleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/schedules/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => schedulesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createScheduleOutputSchema },
        errorFactory: Schedules.CreateScheduleError,
      },
      options,
    );
  }

  /**
   * Delete Schedule
   *
   * @remarks
   * Deletes the specified schedule.
   *
   * @returns Success
   *
   * @throws {@link Schedules.DeleteScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteSchedule(
    request: Schedules.DeleteScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Schedules.DeleteScheduleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/schedules/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [
          { name: "groupName", value: request.groupName, schema: s.optional(s.string()) },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Schedules.DeleteScheduleError,
      },
      options,
    );
  }

  /**
   * Get Schedule
   *
   * @remarks
   * Retrieves the specified schedule.
   *
   * @returns Success
   *
   * @throws {@link Schedules.GetScheduleError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSchedule(
    request: Schedules.GetScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetScheduleOutput, Schedules.GetScheduleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schedules/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [{ name: "groupName", value: request.groupName, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getScheduleOutputSchema },
        errorFactory: Schedules.GetScheduleError,
      },
      options,
    );
  }

  /**
   * List Schedules
   *
   * @remarks
   * Returns a paginated list of your EventBridge Scheduler schedules.
   *
   * @returns Success
   *
   * @throws {@link Schedules.ListSchedulesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listSchedules(
    request: Schedules.ListSchedulesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSchedulesOutput, Schedules.ListSchedulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/schedules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "ScheduleGroup", value: request.scheduleGroup, schema: s.optional(s.string()) },
          { name: "NamePrefix", value: request.namePrefix, schema: s.optional(s.string()) },
          { name: "State", value: request.state, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSchedulesOutputSchema },
        errorFactory: Schedules.ListSchedulesError,
      },
      options,
    );
  }

  /**
   * Update Schedule
   *
   * @remarks
   * Updates the specified schedule. When you call UpdateSchedule, EventBridge Scheduler uses all
   * values, including empty values, specified in the request and overrides the existing schedule.
   * This is by design. This means that if you do not set an optional field in your request, that
   * field will be set to its system-default value after the update. Before calling this operation,
   * we recommend that you call the GetSchedule API operation and make a note of all optional
   * parameters for your UpdateSchedule call.
   *
   * @returns Success
   *
   * @throws {@link Schedules.UpdateScheduleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEventbridgeSchedulerError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateSchedule(
    request: Schedules.UpdateScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateScheduleOutput, Schedules.UpdateScheduleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/schedules/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => schedulesRequestUpdateScheduleSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateScheduleOutputSchema },
        errorFactory: Schedules.UpdateScheduleError,
      },
      options,
    );
  }
}

export namespace Schedules {
  export type CreateScheduleRequest = {
    /** The name of the schedule that you are creating. */
    name: string;
    body?: SchedulesRequest;
  };

  export class CreateScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduleError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteScheduleRequest = {
    /** The name of the schedule to delete. */
    name: string;
    /**
     * The name of the schedule group associated with this schedule. If you omit this, the default
     * schedule group is used.
     */
    groupName?: string;
    /**
     * Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If
     * you do not specify a client token, EventBridge Scheduler uses a randomly generated token for
     * the request to ensure idempotency.
     */
    clientToken?: string;
  };

  export class DeleteScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduleError> = [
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

  export type GetScheduleRequest = {
    /** The name of the schedule to retrieve. */
    name: string;
    /**
     * The name of the schedule group associated with this schedule. If you omit this, EventBridge
     * Scheduler assumes that the schedule is associated with the default group.
     */
    groupName?: string;
  };

  export class GetScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetScheduleError> = [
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

  export type ListSchedulesRequest = {
    /**
     * If specified, only lists the schedules whose associated schedule group matches the given
     * filter.
     */
    scheduleGroup?: string;
    /** Schedule name prefix to return the filtered list of resources. */
    namePrefix?: string;
    /** If specified, only lists the schedules whose current state matches the given filter. */
    state?: string;
    /** The token returned by a previous call to retrieve the next set of results. */
    nextToken?: string;
    /**
     * If specified, limits the number of results returned by this operation. The operation also
     * returns a NextToken which you can use in a subsequent operation to retrieve the next set of
     * results.
     */
    maxResults?: number;
  };

  export class ListSchedulesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSchedulesError> = [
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

  export type UpdateScheduleRequest = {
    /** The name of the schedule that you are updating. */
    name: string;
    body?: SchedulesRequestUpdateSchedule;
  };

  export class UpdateScheduleError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScheduleError> = [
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
}
