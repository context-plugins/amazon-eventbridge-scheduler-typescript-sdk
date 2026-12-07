<!-- Generated file — do not edit; regenerated with the SDK. -->

# ScheduleGroups — operations

Accessor: `client.scheduleGroups` · Source: `src/resources/schedule-groups.ts` · 4 operations · Request and error types: namespace `ScheduleGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-eventbridge-scheduler`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createScheduleGroup

- **Signature**: `createScheduleGroup(request: ScheduleGroups.CreateScheduleGroupRequest, options?: RequestOptions): ApiPromise<CreateScheduleGroupOutput, ScheduleGroups.CreateScheduleGroupError>`
- **Wire**: `POST /schedule-groups/{Name}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateScheduleGroupOutput`
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `ScheduleGroups.CreateScheduleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduleGroups.CreateScheduleGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `body` | `body` | — | `ScheduleGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScheduleGroupsRequest` | `scheduleGroupsRequestSchema` | `src/models/schedule-groups-request.ts` |
| `CreateScheduleGroupOutput` | `createScheduleGroupOutputSchema` | `src/models/create-schedule-group-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteScheduleGroup

- **Signature**: `deleteScheduleGroup(request: ScheduleGroups.DeleteScheduleGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ScheduleGroups.DeleteScheduleGroupError>`
- **Wire**: `DELETE /schedule-groups/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `ScheduleGroups.DeleteScheduleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduleGroups.DeleteScheduleGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |
| `clientToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getScheduleGroup

- **Signature**: `getScheduleGroup(request: ScheduleGroups.GetScheduleGroupRequest, options?: RequestOptions): ApiPromise<GetScheduleGroupOutput, ScheduleGroups.GetScheduleGroupError>`
- **Wire**: `GET /schedule-groups/{Name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetScheduleGroupOutput`
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `ScheduleGroups.GetScheduleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduleGroups.GetScheduleGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `name` | `path` | `Name` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetScheduleGroupOutput` | `getScheduleGroupOutputSchema` | `src/models/get-schedule-group-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listScheduleGroups

- **Signature**: `listScheduleGroups(request?: ScheduleGroups.ListScheduleGroupsRequest, options?: RequestOptions): ApiPromise<ListScheduleGroupsOutput, ScheduleGroups.ListScheduleGroupsError>`
- **Wire**: `GET /schedule-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListScheduleGroupsOutput`
- **Error**: `AmazonEventbridgeSchedulerError` with `kind: "api"`, an instance of `ScheduleGroups.ListScheduleGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduleGroups.ListScheduleGroupsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `namePrefix` | `query` | `NamePrefix` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListScheduleGroupsOutput` | `listScheduleGroupsOutputSchema` | `src/models/list-schedule-groups-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

