# Reference

> Source: [AmazonEventbridgeSchedulerClient](src/client.ts)

## ScheduleGroups

> Source: [ScheduleGroups](src/resources/schedule-groups.ts)

<details>
<summary><code>createScheduleGroup(request: ScheduleGroups.CreateScheduleGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateScheduleGroupOutput, ScheduleGroups.CreateScheduleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the specified schedule group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scheduleGroups.createScheduleGroup({ name: "some example string" });
  // TODO: Handle 'response' of type CreateScheduleGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type ScheduleGroups.CreateScheduleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduleGroups.createScheduleGroup({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateScheduleGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule group that you are creating. |
| <code>body?</code> | <code>[ScheduleGroupsRequest](src/models/schedule-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduleGroups.createScheduleGroup(request)`

- **OnSuccess**: <code>[CreateScheduleGroupOutput](src/models/create-schedule-group-output.ts)</code>
- **OnError**: throws <code>[ScheduleGroups.CreateScheduleGroupError](src/resources/schedule-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduleGroups.createScheduleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateScheduleGroupOutput, ScheduleGroups.CreateScheduleGroupError&gt;</code>, with `result.value` of type <code>[CreateScheduleGroupOutput](src/models/create-schedule-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScheduleGroup(request: ScheduleGroups.DeleteScheduleGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ScheduleGroups.DeleteScheduleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified schedule group. Deleting a schedule group results in EventBridge Scheduler deleting all schedules associated with the group. When you delete a group, it remains in a DELETING state until all of its associated schedules are deleted. Schedules associated with the group that are set to run while the schedule group is in the process of being deleted might continue to invoke their targets until the schedule group and its associated schedules are deleted. This operation is eventually consistent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scheduleGroups.deleteScheduleGroup({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ScheduleGroups.DeleteScheduleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduleGroups.deleteScheduleGroup({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule group to delete. |
| <code>clientToken?</code> | <code>string</code> | Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If you do not specify a client token, EventBridge Scheduler uses a randomly generated token for the request to ensure idempotency. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduleGroups.deleteScheduleGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ScheduleGroups.DeleteScheduleGroupError](src/resources/schedule-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduleGroups.deleteScheduleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ScheduleGroups.DeleteScheduleGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScheduleGroup(request: ScheduleGroups.GetScheduleGroupRequest, options?: RequestOptions): ApiPromise&lt;GetScheduleGroupOutput, ScheduleGroups.GetScheduleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified schedule group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scheduleGroups.getScheduleGroup({ name: "some example string" });
  // TODO: Handle 'response' of type GetScheduleGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type ScheduleGroups.GetScheduleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduleGroups.getScheduleGroup({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetScheduleGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule group to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduleGroups.getScheduleGroup(request)`

- **OnSuccess**: <code>[GetScheduleGroupOutput](src/models/get-schedule-group-output.ts)</code>
- **OnError**: throws <code>[ScheduleGroups.GetScheduleGroupError](src/resources/schedule-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduleGroups.getScheduleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetScheduleGroupOutput, ScheduleGroups.GetScheduleGroupError&gt;</code>, with `result.value` of type <code>[GetScheduleGroupOutput](src/models/get-schedule-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listScheduleGroups(request?: ScheduleGroups.ListScheduleGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListScheduleGroupsOutput, ScheduleGroups.ListScheduleGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of your schedule groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scheduleGroups.listScheduleGroups();
  // TODO: Handle 'response' of type ListScheduleGroupsOutput
} catch (err) {
  // TODO: Handle 'err' of type ScheduleGroups.ListScheduleGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduleGroups.listScheduleGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListScheduleGroupsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>namePrefix?</code> | <code>string</code> | The name prefix that you can use to return a filtered list of your schedule groups. |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |
| <code>maxResults?</code> | <code>number</code> | If specified, limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduleGroups.listScheduleGroups(request)`

- **OnSuccess**: <code>[ListScheduleGroupsOutput](src/models/list-schedule-groups-output.ts)</code>
- **OnError**: throws <code>[ScheduleGroups.ListScheduleGroupsError](src/resources/schedule-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduleGroups.listScheduleGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListScheduleGroupsOutput, ScheduleGroups.ListScheduleGroupsError&gt;</code>, with `result.value` of type <code>[ListScheduleGroupsOutput](src/models/list-schedule-groups-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Schedules

> Source: [Schedules](src/resources/schedules.ts)

<details>
<summary><code>createSchedule(request: Schedules.CreateScheduleRequest, options?: RequestOptions): ApiPromise&lt;CreateScheduleOutput, Schedules.CreateScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the specified schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.createSchedule({ name: "some example string" });
  // TODO: Handle 'response' of type CreateScheduleOutput
} catch (err) {
  // TODO: Handle 'err' of type Schedules.CreateScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.createSchedule({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateScheduleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule that you are creating. |
| <code>body?</code> | <code>[SchedulesRequest](src/models/schedules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.createSchedule(request)`

- **OnSuccess**: <code>[CreateScheduleOutput](src/models/create-schedule-output.ts)</code>
- **OnError**: throws <code>[Schedules.CreateScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.createSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateScheduleOutput, Schedules.CreateScheduleError&gt;</code>, with `result.value` of type <code>[CreateScheduleOutput](src/models/create-schedule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSchedule(request: Schedules.DeleteScheduleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Schedules.DeleteScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.deleteSchedule({ name: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Schedules.DeleteScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.deleteSchedule({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule to delete. |
| <code>groupName?</code> | <code>string</code> | The name of the schedule group associated with this schedule. If you omit this, the default schedule group is used. |
| <code>clientToken?</code> | <code>string</code> | Unique, case-sensitive identifier you provide to ensure the idempotency of the request. If you do not specify a client token, EventBridge Scheduler uses a randomly generated token for the request to ensure idempotency. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.deleteSchedule(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Schedules.DeleteScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.deleteSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Schedules.DeleteScheduleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSchedule(request: Schedules.GetScheduleRequest, options?: RequestOptions): ApiPromise&lt;GetScheduleOutput, Schedules.GetScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.getSchedule({ name: "some example string" });
  // TODO: Handle 'response' of type GetScheduleOutput
} catch (err) {
  // TODO: Handle 'err' of type Schedules.GetScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.getSchedule({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetScheduleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule to retrieve. |
| <code>groupName?</code> | <code>string</code> | The name of the schedule group associated with this schedule. If you omit this, EventBridge Scheduler assumes that the schedule is associated with the default group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.getSchedule(request)`

- **OnSuccess**: <code>[GetScheduleOutput](src/models/get-schedule-output.ts)</code>
- **OnError**: throws <code>[Schedules.GetScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.getSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetScheduleOutput, Schedules.GetScheduleError&gt;</code>, with `result.value` of type <code>[GetScheduleOutput](src/models/get-schedule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSchedules(request?: Schedules.ListSchedulesRequest, options?: RequestOptions): ApiPromise&lt;ListSchedulesOutput, Schedules.ListSchedulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of your EventBridge Scheduler schedules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.listSchedules();
  // TODO: Handle 'response' of type ListSchedulesOutput
} catch (err) {
  // TODO: Handle 'err' of type Schedules.ListSchedulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.listSchedules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSchedulesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scheduleGroup?</code> | <code>string</code> | If specified, only lists the schedules whose associated schedule group matches the given filter. |
| <code>namePrefix?</code> | <code>string</code> | Schedule name prefix to return the filtered list of resources. |
| <code>state?</code> | <code>string</code> | If specified, only lists the schedules whose current state matches the given filter. |
| <code>nextToken?</code> | <code>string</code> | The token returned by a previous call to retrieve the next set of results. |
| <code>maxResults?</code> | <code>number</code> | If specified, limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.listSchedules(request)`

- **OnSuccess**: <code>[ListSchedulesOutput](src/models/list-schedules-output.ts)</code>
- **OnError**: throws <code>[Schedules.ListSchedulesError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.listSchedules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSchedulesOutput, Schedules.ListSchedulesError&gt;</code>, with `result.value` of type <code>[ListSchedulesOutput](src/models/list-schedules-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSchedule(request: Schedules.UpdateScheduleRequest, options?: RequestOptions): ApiPromise&lt;UpdateScheduleOutput, Schedules.UpdateScheduleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified schedule. When you call UpdateSchedule, EventBridge Scheduler uses all values, including empty values, specified in the request and overrides the existing schedule. This is by design. This means that if you do not set an optional field in your request, that field will be set to its system-default value after the update. Before calling this operation, we recommend that you call the GetSchedule API operation and make a note of all optional parameters for your UpdateSchedule call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.schedules.updateSchedule({ name: "some example string" });
  // TODO: Handle 'response' of type UpdateScheduleOutput
} catch (err) {
  // TODO: Handle 'err' of type Schedules.UpdateScheduleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.schedules.updateSchedule({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateScheduleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | The name of the schedule that you are updating. |
| <code>body?</code> | <code>[SchedulesRequestUpdateSchedule](src/models/schedules-request-update-schedule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.schedules.updateSchedule(request)`

- **OnSuccess**: <code>[UpdateScheduleOutput](src/models/update-schedule-output.ts)</code>
- **OnError**: throws <code>[Schedules.UpdateScheduleError](src/resources/schedules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.schedules.updateSchedule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateScheduleOutput, Schedules.UpdateScheduleError&gt;</code>, with `result.value` of type <code>[UpdateScheduleOutput](src/models/update-schedule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags associated with the Scheduler resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceOutput
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the EventBridge Scheduler resource for which you want to view tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns one or more tags (key-value pairs) to the specified EventBridge Scheduler resource. You can only assign tags to schedule groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the schedule group that you are adding tags to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from the specified EventBridge Scheduler schedule group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the schedule group from which you are removing tags. |
| <code>tagKeys</code> | <code>string[]</code> | The list of tag keys to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEventbridgeSchedulerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

