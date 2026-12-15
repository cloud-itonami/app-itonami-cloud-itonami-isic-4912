import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logTrackInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresMaintenance: {
      displayName: 'RequiresMaintenance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    trackSegmentId: {
      displayName: 'TrackSegmentId';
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
   * Record a robotics-assisted track or rolling-stock inspection result including defect counts and severity scores.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresMaintenance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly trackSegmentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a robotics-assisted track or rolling-stock inspection result including defect counts and severity scores.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logTrackInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logTrackInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a robotics-assisted track or rolling-stock inspection result including defect counts and severity scores.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresMaintenance]
 * @param {ActionParam.PrimitiveType<"double">} [severityScore]
 * @param {ActionParam.PrimitiveType<"string">} trackSegmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logTrackInspection extends ActionDefinition<logTrackInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logTrackInspection';
    description: 'Record a robotics-assisted track or rolling-stock inspection result including defect counts and severity scores.';
    displayName: 'Log Track Inspection';
    modifiedEntities: {
      TrackInspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logTrackInspection.ParamsDefinition;
    rid: 'ri.action.log-track-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-track-inspection';

    signatures: logTrackInspection.Signatures;
  };
  apiName: 'logTrackInspection';
  type: 'action';
  unsanitizedApiName: 'log-track-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const logTrackInspection: logTrackInspection = {
  apiName: 'logTrackInspection',
  type: 'action',
  unsanitizedApiName: 'log-track-inspection',
  osdkMetadata: $osdkMetadata,
};
