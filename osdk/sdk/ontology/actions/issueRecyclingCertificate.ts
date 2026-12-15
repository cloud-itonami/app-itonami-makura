import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueRecyclingCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateId: {
      displayName: 'CertificateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certifiedAt: {
      displayName: 'CertifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    closedLoopVerified: {
      displayName: 'ClosedLoopVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    recoveredCrumbWeightKg: {
      displayName: 'RecoveredCrumbWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reusedInLotCode: {
      displayName: 'ReusedInLotCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceLotCode: {
      displayName: 'SourceLotCode';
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
   * Issues a take-back recycling certificate linking a returned lot to its recycled crumb reuse destination.
   */
  export interface Params {
    readonly certificateId: ActionParam.PrimitiveType<'string'>;

    readonly certifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly closedLoopVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recoveredCrumbWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly reusedInLotCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceLotCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a take-back recycling certificate linking a returned lot to its recycled crumb reuse destination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueRecyclingCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueRecyclingCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a take-back recycling certificate linking a returned lot to its recycled crumb reuse destination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateId
 * @param {ActionParam.PrimitiveType<"timestamp">} [certifiedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [closedLoopVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} recoveredCrumbWeightKg
 * @param {ActionParam.PrimitiveType<"string">} [reusedInLotCode]
 * @param {ActionParam.PrimitiveType<"string">} sourceLotCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueRecyclingCertificate extends ActionDefinition<issueRecyclingCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueRecyclingCertificate';
    description: 'Issues a take-back recycling certificate linking a returned lot to its recycled crumb reuse destination.';
    displayName: 'Issue Recycling Certificate';
    modifiedEntities: {
      RecyclingCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueRecyclingCertificate.ParamsDefinition;
    rid: 'ri.action.issue-recycling-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-recycling-certificate';

    signatures: issueRecyclingCertificate.Signatures;
  };
  apiName: 'issueRecyclingCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-recycling-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueRecyclingCertificate: issueRecyclingCertificate = {
  apiName: 'issueRecyclingCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-recycling-certificate',
  osdkMetadata: $osdkMetadata,
};
