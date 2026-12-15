import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiatePillowLot {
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
    fillType: {
      displayName: 'FillType';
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
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productionDate: {
      displayName: 'ProductionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productSku: {
      displayName: 'ProductSku';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recycledCrumbPercent: {
      displayName: 'RecycledCrumbPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shellMaterial: {
      displayName: 'ShellMaterial';
      multiplicity: false;
      nullable: true;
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
   * Creates a new pillow lot record and sets status to in-production, linking to the designated production cells.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fillType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly productionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productSku: ActionParam.PrimitiveType<'string'>;

    readonly recycledCrumbPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly shellMaterial?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new pillow lot record and sets status to in-production, linking to the designated production cells.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiatePillowLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiatePillowLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new pillow lot record and sets status to in-production, linking to the designated production cells.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fillType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [productionDate]
 * @param {ActionParam.PrimitiveType<"string">} productSku
 * @param {ActionParam.PrimitiveType<"double">} [recycledCrumbPercent]
 * @param {ActionParam.PrimitiveType<"string">} [shellMaterial]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiatePillowLot extends ActionDefinition<initiatePillowLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePillowLot';
    description: 'Creates a new pillow lot record and sets status to in-production, linking to the designated production cells.';
    displayName: 'Initiate Pillow Lot';
    modifiedEntities: {
      PillowLot: {
        created: true;
        modified: false;
      };
    };
    parameters: initiatePillowLot.ParamsDefinition;
    rid: 'ri.action.initiate-pillow-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-pillow-lot';

    signatures: initiatePillowLot.Signatures;
  };
  apiName: 'initiatePillowLot';
  type: 'action';
  unsanitizedApiName: 'initiate-pillow-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiatePillowLot: initiatePillowLot = {
  apiName: 'initiatePillowLot',
  type: 'action',
  unsanitizedApiName: 'initiate-pillow-lot',
  osdkMetadata: $osdkMetadata,
};
