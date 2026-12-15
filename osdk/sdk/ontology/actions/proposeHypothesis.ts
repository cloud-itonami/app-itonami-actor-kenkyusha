import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeHypothesis {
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
    evidenceCount: {
      displayName: 'EvidenceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    hypothesisStatement: {
      displayName: 'HypothesisStatement';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFalsifiable: {
      displayName: 'IsFalsifiable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedTimestamp: {
      displayName: 'ProposedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Creates a new Hypothesis record proposing a falsifiable hypothesis in response to a detected research frontier.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hypothesisStatement: ActionParam.PrimitiveType<'string'>;

    readonly isFalsifiable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new Hypothesis record proposing a falsifiable hypothesis in response to a detected research frontier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeHypothesis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeHypothesis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new Hypothesis record proposing a falsifiable hypothesis in response to a detected research frontier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [evidenceCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hypothesisStatement
 * @param {ActionParam.PrimitiveType<"boolean">} [isFalsifiable]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeHypothesis extends ActionDefinition<proposeHypothesis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeHypothesis';
    description: 'Creates a new Hypothesis record proposing a falsifiable hypothesis in response to a detected research frontier.';
    displayName: 'Propose Hypothesis';
    modifiedEntities: {
      Hypothesis: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeHypothesis.ParamsDefinition;
    rid: 'ri.action.propose-hypothesis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-hypothesis';

    signatures: proposeHypothesis.Signatures;
  };
  apiName: 'proposeHypothesis';
  type: 'action';
  unsanitizedApiName: 'propose-hypothesis';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeHypothesis: proposeHypothesis = {
  apiName: 'proposeHypothesis',
  type: 'action',
  unsanitizedApiName: 'propose-hypothesis',
  osdkMetadata: $osdkMetadata,
};
