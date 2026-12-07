import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sageMakerPipelineParameterSchema,
  type SageMakerPipelineParameter,
} from "./sage-maker-pipeline-parameter.js";

export type SageMakerPipelineParameters = {
  /**
   * List of parameter names and values to use when executing the SageMaker Model Building Pipeline.
   */
  pipelineParameterList?: SageMakerPipelineParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sageMakerPipelineParametersSchema: Schema<SageMakerPipelineParameters> =
  s.object<SageMakerPipelineParameters>(
    {
      pipelineParameterList: s.optional(s.array(s.lazy(() => sageMakerPipelineParameterSchema))),
      _keysMap: {
        pipelineParameterList: "PipelineParameterList",
      },
    },
    { additionalProperties: s.json() },
  );
