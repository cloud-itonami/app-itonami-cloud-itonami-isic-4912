import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFreightService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTime: {
      displayName: 'ArrivalTime';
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
    departureTime: {
      displayName: 'DepartureTime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    destinationStation: {
      displayName: 'DestinationStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originStation: {
      displayName: 'OriginStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceCode: {
      displayName: 'ServiceCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceId: {
      displayName: 'ServiceId';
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
   * Register a new scheduled or unit-train freight rail service with route and schedule details.
   */
  export interface Params {
    readonly arrivalTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly destinationStation: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originStation: ActionParam.PrimitiveType<'string'>;

    readonly serviceCode: ActionParam.PrimitiveType<'string'>;

    readonly serviceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new scheduled or unit-train freight rail service with route and schedule details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFreightService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFreightService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new scheduled or unit-train freight rail service with route and schedule details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [arrivalTime]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [departureTime]
 * @param {ActionParam.PrimitiveType<"string">} destinationStation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} originStation
 * @param {ActionParam.PrimitiveType<"string">} serviceCode
 * @param {ActionParam.PrimitiveType<"string">} serviceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFreightService extends ActionDefinition<registerFreightService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFreightService';
    description: 'Register a new scheduled or unit-train freight rail service with route and schedule details.';
    displayName: 'Register Freight Rail Service';
    modifiedEntities: {
      FreightRailService: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFreightService.ParamsDefinition;
    rid: 'ri.action.register-freight-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-freight-service';

    signatures: registerFreightService.Signatures;
  };
  apiName: 'registerFreightService';
  type: 'action';
  unsanitizedApiName: 'register-freight-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFreightService: registerFreightService = {
  apiName: 'registerFreightService',
  type: 'action',
  unsanitizedApiName: 'register-freight-service',
  osdkMetadata: $osdkMetadata,
};
