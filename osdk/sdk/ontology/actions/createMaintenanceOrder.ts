import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createMaintenanceOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetId: {
      displayName: 'AssetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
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
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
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
   * Create a maintenance work order for an asset based on inspection findings or operational needs.
   */
  export interface Params {
    readonly assetId: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCost: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly scheduledDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a maintenance work order for an asset based on inspection findings or operational needs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createMaintenanceOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createMaintenanceOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a maintenance work order for an asset based on inspection findings or operational needs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedCost
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [inspectionId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createMaintenanceOrder extends ActionDefinition<createMaintenanceOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMaintenanceOrder';
    description: 'Create a maintenance work order for an asset based on inspection findings or operational needs.';
    displayName: 'Create Maintenance Order';
    modifiedEntities: {
      MaintenanceOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: createMaintenanceOrder.ParamsDefinition;
    rid: 'ri.action.create-maintenance-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-maintenance-order';

    signatures: createMaintenanceOrder.Signatures;
  };
  apiName: 'createMaintenanceOrder';
  type: 'action';
  unsanitizedApiName: 'create-maintenance-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const createMaintenanceOrder: createMaintenanceOrder = {
  apiName: 'createMaintenanceOrder',
  type: 'action',
  unsanitizedApiName: 'create-maintenance-order',
  osdkMetadata: $osdkMetadata,
};
