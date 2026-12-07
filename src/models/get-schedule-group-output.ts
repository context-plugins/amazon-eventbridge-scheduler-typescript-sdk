import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetScheduleGroupOutput = {
  /** The Amazon Resource Name (ARN) of the schedule group. */
  arn?: string;
  /** The name of the schedule group. */
  name?: string;
  /** Specifies the state of the schedule group. */
  state?: string;
  /** The time at which the schedule group was created. */
  creationDate?: Date;
  /** The time at which the schedule group was last modified. */
  lastModificationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduleGroupOutputSchema: Schema<GetScheduleGroupOutput> = s.object<GetScheduleGroupOutput>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    state: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModificationDate: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      state: "State",
      creationDate: "CreationDate",
      lastModificationDate: "LastModificationDate",
    },
  },
  { additionalProperties: s.json() },
);
