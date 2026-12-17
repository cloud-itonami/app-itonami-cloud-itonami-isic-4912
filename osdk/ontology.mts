import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFreightRailService = defineObject({
  apiName: "FreightRailService",
  displayName: "Freight Rail Service",
  pluralDisplayName: "Freight Rail Services",
  description: "A scheduled or unit-train freight rail service operated by the carrier.",
  primaryKeyPropertyApiName: "serviceId",
  titlePropertyApiName: "serviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    serviceId: str(),
    serviceCode: str(),
    originStation: str(),
    destinationStation: str(),
    departureTime: ts(),
    arrivalTime: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazmatTransportScope = defineObject({
  apiName: "HazmatTransportScope",
  displayName: "Hazmat Transport Scope",
  pluralDisplayName: "Hazmat Transport Scopes",
  description: "Hazardous materials transport authorization scope for a specific service or cargo manifest.",
  primaryKeyPropertyApiName: "scopeId",
  titlePropertyApiName: "scopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scopeId: str(),
    unClassNumber: str(),
    hazardClass: str(),
    packagingGroup: int(),
    isCertified: bool(),
    certifiedAt: ts(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrackInspectionRecord = defineObject({
  apiName: "TrackInspectionRecord",
  displayName: "Track Inspection Record",
  pluralDisplayName: "Track Inspection Records",
  description: "Robotics-assisted track or rolling-stock inspection result.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    trackSegmentId: str(),
    inspectionType: str(),
    defectCount: int(),
    severityScore: dbl(),
    inspectedAt: ts(),
    requiresMaintenance: bool(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A maintenance work order for track, rolling stock, or infrastructure.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    assetId: str(),
    priority: int(),
    estimatedCost: dbl(),
    scheduledDate: ts(),
    isCompleted: bool(),
    completedAt: ts(),
    inspectionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCargoManifest = defineObject({
  apiName: "CargoManifest",
  displayName: "Cargo Manifest",
  pluralDisplayName: "Cargo Manifests",
  description: "A cargo manifest record for a freight rail shipment.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    consignmentId: str(),
    totalWeightKg: dbl(),
    commodityCode: str(),
    isReconciled: bool(),
    reconciledAt: ts(),
    serviceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern raised during rail operations.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    concernCategory: str(),
    severityLevel: int(),
    reportedBy: str(),
    reportedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    serviceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceCarriesManifest = defineLink({
  apiName: "serviceCarriesManifest",
  one: {
    object: objFreightRailService,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCargoManifest,
    metadata: {
      apiName: "service",
      displayName: "service",
      pluralDisplayName: "service",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceId",
});

export const linkManifestContainsHazmat = defineLink({
  apiName: "manifestContainsHazmat",
  one: {
    object: objCargoManifest,
    metadata: {
      apiName: "hazmatScopes",
      displayName: "hazmatScopes",
      pluralDisplayName: "hazmatScopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazmatTransportScope,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkInspectionTriggersMaintenance = defineLink({
  apiName: "inspectionTriggersMaintenance",
  one: {
    object: objTrackInspectionRecord,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "inspection",
      displayName: "inspection",
      pluralDisplayName: "inspection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "inspectionId",
});

export const linkServiceHasSafetyConcern = defineLink({
  apiName: "serviceHasSafetyConcern",
  one: {
    object: objFreightRailService,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "service",
      displayName: "service",
      pluralDisplayName: "service",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceId",
});

export const linkMaintenanceCoversAsset = defineLink({
  apiName: "maintenanceCoversAsset",
  one: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrackInspectionRecord,
    metadata: {
      apiName: "maintenanceOrder",
      displayName: "maintenanceOrder",
      pluralDisplayName: "maintenanceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const actionRegisterFreightService = defineCreateObjectAction({
  objectType: objFreightRailService,
  apiName: "register-freight-service",
  displayName: "Register Freight Rail Service",
  description: "Register a new scheduled or unit-train freight rail service with route and schedule details.",
  status: "active",
  parameterConfiguration: {
    serviceId: reqStr(),
    serviceCode: reqStr(),
    originStation: reqStr(),
    destinationStation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyHazmatScope = defineCreateObjectAction({
  objectType: objHazmatTransportScope,
  apiName: "certify-hazmat-scope",
  displayName: "Certify Hazmat Transport Scope",
  description: "Certify a hazardous materials transport scope after operator review and documentation verification.",
  status: "active",
  parameterConfiguration: {
    scopeId: reqStr(),
    unClassNumber: reqStr(),
    hazardClass: reqStr(),
    packagingGroup: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogTrackInspection = defineCreateObjectAction({
  objectType: objTrackInspectionRecord,
  apiName: "log-track-inspection",
  displayName: "Log Track Inspection",
  description: "Record a robotics-assisted track or rolling-stock inspection result including defect counts and severity scores.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    trackSegmentId: reqStr(),
    inspectionType: reqStr(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "create-maintenance-order",
  displayName: "Create Maintenance Order",
  description: "Create a maintenance work order for an asset based on inspection findings or operational needs.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    assetId: reqStr(),
    priority: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a safety concern flag against a freight rail service for operator review and resolution.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    concernCategory: reqStr(),
    severityLevel: reqInt(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileCargoManifest = defineCreateObjectAction({
  objectType: objCargoManifest,
  apiName: "reconcile-cargo-manifest",
  displayName: "Reconcile Cargo Manifest",
  description: "Mark a cargo manifest as reconciled after verifying weight, commodity codes, and delivery records.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    consignmentId: reqStr(),
    totalWeightKg: reqDbl(),
    commodityCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
