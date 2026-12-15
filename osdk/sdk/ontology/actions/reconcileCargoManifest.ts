import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileCargoManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commodityCode: {
      displayName: 'CommodityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consignmentId: {
      displayName: 'ConsignmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reconciledAt: {
      displayName: 'ReconciledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    serviceId: {
      displayName: 'ServiceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Mark a cargo manifest as reconciled after verifying weight, commodity codes, and delivery records.
   */
  export interface Params {
    readonly commodityCode: ActionParam.PrimitiveType<'string'>;

    readonly consignmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly reconciledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly serviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a cargo manifest as reconciled after verifying weight, commodity codes, and delivery records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileCargoManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileCargoManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a cargo manifest as reconciled after verifying weight, commodity codes, and delivery records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commodityCode
 * @param {ActionParam.PrimitiveType<"string">} consignmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reconciledAt]
 * @param {ActionParam.PrimitiveType<"string">} [serviceId]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileCargoManifest extends ActionDefinition<reconcileCargoManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileCargoManifest';
    description: 'Mark a cargo manifest as reconciled after verifying weight, commodity codes, and delivery records.';
    displayName: 'Reconcile Cargo Manifest';
    modifiedEntities: {
      CargoManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileCargoManifest.ParamsDefinition;
    rid: 'ri.action.reconcile-cargo-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-cargo-manifest';

    signatures: reconcileCargoManifest.Signatures;
  };
  apiName: 'reconcileCargoManifest';
  type: 'action';
  unsanitizedApiName: 'reconcile-cargo-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileCargoManifest: reconcileCargoManifest = {
  apiName: 'reconcileCargoManifest',
  type: 'action',
  unsanitizedApiName: 'reconcile-cargo-manifest',
  osdkMetadata: $osdkMetadata,
};
