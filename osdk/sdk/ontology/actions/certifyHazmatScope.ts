import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyHazmatScope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certifiedAt: {
      displayName: 'CertifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    hazardClass: {
      displayName: 'HazardClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    packagingGroup: {
      displayName: 'PackagingGroup';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scopeId: {
      displayName: 'ScopeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unClassNumber: {
      displayName: 'UnClassNumber';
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
   * Certify a hazardous materials transport scope after operator review and documentation verification.
   */
  export interface Params {
    readonly certifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardClass: ActionParam.PrimitiveType<'string'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly packagingGroup: ActionParam.PrimitiveType<'integer'>;

    readonly scopeId: ActionParam.PrimitiveType<'string'>;

    readonly unClassNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certify a hazardous materials transport scope after operator review and documentation verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyHazmatScope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyHazmatScope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Certify a hazardous materials transport scope after operator review and documentation verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [certifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardClass
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"integer">} packagingGroup
 * @param {ActionParam.PrimitiveType<"string">} scopeId
 * @param {ActionParam.PrimitiveType<"string">} unClassNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyHazmatScope extends ActionDefinition<certifyHazmatScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyHazmatScope';
    description: 'Certify a hazardous materials transport scope after operator review and documentation verification.';
    displayName: 'Certify Hazmat Transport Scope';
    modifiedEntities: {
      HazmatTransportScope: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyHazmatScope.ParamsDefinition;
    rid: 'ri.action.certify-hazmat-scope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-hazmat-scope';

    signatures: certifyHazmatScope.Signatures;
  };
  apiName: 'certifyHazmatScope';
  type: 'action';
  unsanitizedApiName: 'certify-hazmat-scope';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyHazmatScope: certifyHazmatScope = {
  apiName: 'certifyHazmatScope',
  type: 'action',
  unsanitizedApiName: 'certify-hazmat-scope',
  osdkMetadata: $osdkMetadata,
};
