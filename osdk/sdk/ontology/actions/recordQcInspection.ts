import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQcInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    qcRecordId: {
      displayName: 'QcRecordId';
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
   * Logs a quality control inspection result against a pillow lot, updating the lot status accordingly.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly inspectorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly passRate: ActionParam.PrimitiveType<'double'>;

    readonly qcRecordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a quality control inspection result against a pillow lot, updating the lot status accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQcInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQcInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a quality control inspection result against a pillow lot, updating the lot status accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [defectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} [inspectorId]
 * @param {ActionParam.PrimitiveType<"double">} passRate
 * @param {ActionParam.PrimitiveType<"string">} qcRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQcInspection extends ActionDefinition<recordQcInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQcInspection';
    description: 'Logs a quality control inspection result against a pillow lot, updating the lot status accordingly.';
    displayName: 'Record QC Inspection';
    modifiedEntities: {
      QcRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQcInspection.ParamsDefinition;
    rid: 'ri.action.record-qc-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-qc-inspection';

    signatures: recordQcInspection.Signatures;
  };
  apiName: 'recordQcInspection';
  type: 'action';
  unsanitizedApiName: 'record-qc-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQcInspection: recordQcInspection = {
  apiName: 'recordQcInspection',
  type: 'action',
  unsanitizedApiName: 'record-qc-inspection',
  osdkMetadata: $osdkMetadata,
};
