import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventBridgeParameters = {
  /**
   * A free-form string, with a maximum of 128 characters, used to decide what fields to expect in
   * the event detail.
   */
  detailType: string;
  /** The source of the event. */
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventBridgeParametersSchema: Schema<EventBridgeParameters> = s.object<EventBridgeParameters>(
  {
    detailType: s.string(),
    source: s.string(),
    _keysMap: {
      detailType: "DetailType",
      source: "Source",
    },
  },
  { additionalProperties: s.json() },
);
