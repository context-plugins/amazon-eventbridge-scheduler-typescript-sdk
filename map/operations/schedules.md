<!-- Generated file — do not edit; regenerated with the SDK. -->

# Schedules — operations

Accessor: `client.schedules` · Source: `src/resources/schedules.ts` · 5 operations · Request and error types: namespace `Schedules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge-scheduler`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSchedule

- **Signature**: `createSchedule(request: Schedules.CreateScheduleRequest, options?: RequestOptions): ApiPromise<CreateScheduleOutput, Schedules.CreateScheduleError>`
- **Wire**: `POST /schedules/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateScheduleOutput`
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `Schedules.CreateScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.CreateScheduleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `SchedulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SchedulesRequest` | `schedulesRequestSchema` | `src/models/schedules-request.ts` |
| `CreateScheduleOutput` | `createScheduleOutputSchema` | `src/models/create-schedule-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSchedule

- **Signature**: `deleteSchedule(request: Schedules.DeleteScheduleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Schedules.DeleteScheduleError>`
- **Wire**: `DELETE /schedules/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `Schedules.DeleteScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.DeleteScheduleRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `groupName` | `query` | — | `string` | no |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSchedule

- **Signature**: `getSchedule(request: Schedules.GetScheduleRequest, options?: RequestOptions): ApiPromise<GetScheduleOutput, Schedules.GetScheduleError>`
- **Wire**: `GET /schedules/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetScheduleOutput`
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `Schedules.GetScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.GetScheduleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `groupName` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetScheduleOutput` | `getScheduleOutputSchema` | `src/models/get-schedule-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSchedules

- **Signature**: `listSchedules(request?: Schedules.ListSchedulesRequest, options?: RequestOptions): ApiPromise<ListSchedulesOutput, Schedules.ListSchedulesError>`
- **Wire**: `GET /schedules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSchedulesOutput`
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `Schedules.ListSchedulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.ListSchedulesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `scheduleGroup` | `query` | `ScheduleGroup` | `string` | no |
| `namePrefix` | `query` | `NamePrefix` | `string` | no |
| `state` | `query` | `State` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSchedulesOutput` | `listSchedulesOutputSchema` | `src/models/list-schedules-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSchedule

- **Signature**: `updateSchedule(request: Schedules.UpdateScheduleRequest, options?: RequestOptions): ApiPromise<UpdateScheduleOutput, Schedules.UpdateScheduleError>`
- **Wire**: `PUT /schedules/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateScheduleOutput`
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `Schedules.UpdateScheduleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Schedules.UpdateScheduleRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `SchedulesRequestUpdateSchedule` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SchedulesRequestUpdateSchedule` | `schedulesRequestUpdateScheduleSchema` | `src/models/schedules-request-update-schedule.ts` |
| `UpdateScheduleOutput` | `updateScheduleOutputSchema` | `src/models/update-schedule-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

