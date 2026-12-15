import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CargoManifest } from './CargoManifest.js';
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

export namespace HazmatTransportScope {
  export type PropertyKeys =
    | 'certifiedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazardClass'
    | 'isCertified'
    | 'manifestId'
    | 'packagingGroup'
    | 'scopeId'
    | 'unClassNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly manifest: $SingleLinkAccessor<CargoManifest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertifiedAt'
     */
    readonly certifiedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'HazardClass'
     */
    readonly hazardClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCertified'
     */
    readonly isCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackagingGroup'
     */
    readonly packagingGroup: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeId'
     */
    readonly scopeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UnClassNumber'
     */
    readonly unClassNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HazmatTransportScope, HazmatTransportScope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HazmatTransportScope.Props = keyof HazmatTransportScope.Props,
  > = $Osdk.Instance<HazmatTransportScope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HazmatTransportScope.Props = keyof HazmatTransportScope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HazmatTransportScope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HazmatTransportScope';
  primaryKeyApiName: 'scopeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HazmatTransportScope.ObjectSet;
    props: HazmatTransportScope.Props;
    linksType: HazmatTransportScope.Links;
    strictProps: HazmatTransportScope.StrictProps;
    requiredProps: 'scopeId';
    apiName: 'HazmatTransportScope';
    description: 'Hazardous materials transport authorization scope for a specific service or cargo manifest.';
    displayName: 'Hazmat Transport Scope';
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
      manifest: $ObjectMetadata.Link<CargoManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scopeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertifiedAt'
       */
      certifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'HazardClass'
       */
      hazardClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCertified'
       */
      isCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackagingGroup'
       */
      packagingGroup: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeId'
       */
      scopeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnClassNumber'
       */
      unClassNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HazmatTransportScope';
    status: 'ACTIVE';
    titleProperty: 'scopeId';
    type: 'object';
    visibility: undefined;
  };
}

export const HazmatTransportScope = {
  type: 'object',
  apiName: 'HazmatTransportScope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scopeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HazmatTransportScope',
  },
} satisfies HazmatTransportScope & { internalDoNotUseMetadata: { rid: string } } as HazmatTransportScope;
