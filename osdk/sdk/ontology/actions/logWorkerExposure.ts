import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logWorkerExposure {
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
    exposedAt: {
      displayName: 'ExposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    exposureLevel: {
      displayName: 'ExposureLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    exposureRecordId: {
      displayName: 'ExposureRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exposureThreshold: {
      displayName: 'ExposureThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    exposureType: {
      displayName: 'ExposureType';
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
    workerId: {
      displayName: 'WorkerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a chemical or physical exposure event for a worker operating within a production cell.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly exposureLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly exposureRecordId: ActionParam.PrimitiveType<'string'>;

    readonly exposureThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly exposureType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a chemical or physical exposure event for a worker operating within a production cell.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logWorkerExposure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logWorkerExposure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a chemical or physical exposure event for a worker operating within a production cell.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [exposedAt]
 * @param {ActionParam.PrimitiveType<"double">} [exposureLevel]
 * @param {ActionParam.PrimitiveType<"string">} exposureRecordId
 * @param {ActionParam.PrimitiveType<"double">} [exposureThreshold]
 * @param {ActionParam.PrimitiveType<"string">} exposureType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface logWorkerExposure extends ActionDefinition<logWorkerExposure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logWorkerExposure';
    description: 'Records a chemical or physical exposure event for a worker operating within a production cell.';
    displayName: 'Log Worker Exposure';
    modifiedEntities: {
      WorkerExposureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logWorkerExposure.ParamsDefinition;
    rid: 'ri.action.log-worker-exposure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-worker-exposure';

    signatures: logWorkerExposure.Signatures;
  };
  apiName: 'logWorkerExposure';
  type: 'action';
  unsanitizedApiName: 'log-worker-exposure';
  osdkMetadata: typeof $osdkMetadata;
}

export const logWorkerExposure: logWorkerExposure = {
  apiName: 'logWorkerExposure',
  type: 'action',
  unsanitizedApiName: 'log-worker-exposure',
  osdkMetadata: $osdkMetadata,
};
