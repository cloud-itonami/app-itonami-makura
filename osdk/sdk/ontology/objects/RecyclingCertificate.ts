import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PillowLot } from './PillowLot.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RecyclingCertificate {
  export type PropertyKeys =
    | 'certificateId'
    | 'certifiedAt'
    | 'closedLoopVerified'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'recoveredCrumbWeightKg'
    | 'reusedInLotCode'
    | 'sourceLotCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceLot: $SingleLinkAccessor<PillowLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificateId'
     */
    readonly certificateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertifiedAt'
     */
    readonly certifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClosedLoopVerified'
     */
    readonly closedLoopVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecoveredCrumbWeightKg'
     */
    readonly recoveredCrumbWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReusedInLotCode'
     */
    readonly reusedInLotCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceLotCode'
     */
    readonly sourceLotCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RecyclingCertificate, RecyclingCertificate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecyclingCertificate.Props = keyof RecyclingCertificate.Props,
  > = $Osdk.Instance<RecyclingCertificate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecyclingCertificate.Props = keyof RecyclingCertificate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RecyclingCertificate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RecyclingCertificate';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RecyclingCertificate.ObjectSet;
    props: RecyclingCertificate.Props;
    linksType: RecyclingCertificate.Links;
    strictProps: RecyclingCertificate.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RecyclingCertificate';
    description: 'A certificate documenting the take-back and recycling of a pillow lot under the closed-loop G13 chain.';
    displayName: 'Recycling Certificate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceLot: $ObjectMetadata.Link<PillowLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificateId'
       */
      certificateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertifiedAt'
       */
      certifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClosedLoopVerified'
       */
      closedLoopVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecoveredCrumbWeightKg'
       */
      recoveredCrumbWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReusedInLotCode'
       */
      reusedInLotCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceLotCode'
       */
      sourceLotCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RecyclingCertificate';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RecyclingCertificate = {
  type: 'object',
  apiName: 'RecyclingCertificate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RecyclingCertificate',
  },
} satisfies RecyclingCertificate & { internalDoNotUseMetadata: { rid: string } } as RecyclingCertificate;
