import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAcademicDiscipline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFrontierCount: {
      displayName: 'ActiveFrontierCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disciplineCode: {
      displayName: 'DisciplineCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disciplineName: {
      displayName: 'DisciplineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isMonitored: {
      displayName: 'IsMonitored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastScanTimestamp: {
      displayName: 'LastScanTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new AcademicDiscipline record to begin monitoring a discipline for research frontiers.
   */
  export interface Params {
    readonly activeFrontierCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disciplineCode: ActionParam.PrimitiveType<'string'>;

    readonly disciplineName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMonitored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastScanTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new AcademicDiscipline record to begin monitoring a discipline for research frontiers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAcademicDiscipline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAcademicDiscipline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new AcademicDiscipline record to begin monitoring a discipline for research frontiers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeFrontierCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disciplineCode
 * @param {ActionParam.PrimitiveType<"string">} disciplineName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMonitored]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScanTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAcademicDiscipline extends ActionDefinition<registerAcademicDiscipline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAcademicDiscipline';
    description: 'Creates a new AcademicDiscipline record to begin monitoring a discipline for research frontiers.';
    displayName: 'Register Academic Discipline';
    modifiedEntities: {
      AcademicDiscipline: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAcademicDiscipline.ParamsDefinition;
    rid: 'ri.action.register-academic-discipline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-academic-discipline';

    signatures: registerAcademicDiscipline.Signatures;
  };
  apiName: 'registerAcademicDiscipline';
  type: 'action';
  unsanitizedApiName: 'register-academic-discipline';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAcademicDiscipline: registerAcademicDiscipline = {
  apiName: 'registerAcademicDiscipline',
  type: 'action',
  unsanitizedApiName: 'register-academic-discipline',
  osdkMetadata: $osdkMetadata,
};
