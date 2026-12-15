import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace gatherCitationEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPeerReviewed: {
      displayName: 'IsPeerReviewed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relevanceScore: {
      displayName: 'RelevanceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    retrievalTimestamp: {
      displayName: 'RetrievalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceDoi: {
      displayName: 'SourceDoi';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceTitle: {
      displayName: 'SourceTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new CitationEvidence record by retrieving a citation-grounded source relevant to a hypothesis.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPeerReviewed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relevanceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly retrievalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceDoi: ActionParam.PrimitiveType<'string'>;

    readonly sourceTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new CitationEvidence record by retrieving a citation-grounded source relevant to a hypothesis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: gatherCitationEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<gatherCitationEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new CitationEvidence record by retrieving a citation-grounded source relevant to a hypothesis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPeerReviewed]
 * @param {ActionParam.PrimitiveType<"double">} [relevanceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} sourceDoi
 * @param {ActionParam.PrimitiveType<"string">} sourceTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface gatherCitationEvidence extends ActionDefinition<gatherCitationEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'gatherCitationEvidence';
    description: 'Creates a new CitationEvidence record by retrieving a citation-grounded source relevant to a hypothesis.';
    displayName: 'Gather Citation Evidence';
    modifiedEntities: {
      CitationEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: gatherCitationEvidence.ParamsDefinition;
    rid: 'ri.action.gather-citation-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'gather-citation-evidence';

    signatures: gatherCitationEvidence.Signatures;
  };
  apiName: 'gatherCitationEvidence';
  type: 'action';
  unsanitizedApiName: 'gather-citation-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const gatherCitationEvidence: gatherCitationEvidence = {
  apiName: 'gatherCitationEvidence',
  type: 'action',
  unsanitizedApiName: 'gather-citation-evidence',
  osdkMetadata: $osdkMetadata,
};
