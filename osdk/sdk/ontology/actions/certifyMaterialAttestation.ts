import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyMaterialAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    brominatedFrExcluded: {
      displayName: 'BrominatedFrExcluded';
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
    fragranceAdditiveExcluded: {
      displayName: 'FragranceAdditiveExcluded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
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
   * Records a verified material attestation including brominated-FR exclusion and fragrance-additive exclusion checks.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly brominatedFrExcluded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fragranceAdditiveExcluded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a verified material attestation including brominated-FR exclusion and fragrance-additive exclusion checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyMaterialAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyMaterialAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a verified material attestation including brominated-FR exclusion and fragrance-additive exclusion checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"boolean">} [brominatedFrExcluded]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fragranceAdditiveExcluded]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyMaterialAttestation extends ActionDefinition<certifyMaterialAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyMaterialAttestation';
    description: 'Records a verified material attestation including brominated-FR exclusion and fragrance-additive exclusion checks.';
    displayName: 'Certify Material Attestation';
    modifiedEntities: {
      MaterialAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyMaterialAttestation.ParamsDefinition;
    rid: 'ri.action.certify-material-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-material-attestation';

    signatures: certifyMaterialAttestation.Signatures;
  };
  apiName: 'certifyMaterialAttestation';
  type: 'action';
  unsanitizedApiName: 'certify-material-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyMaterialAttestation: certifyMaterialAttestation = {
  apiName: 'certifyMaterialAttestation',
  type: 'action',
  unsanitizedApiName: 'certify-material-attestation',
  osdkMetadata: $osdkMetadata,
};
