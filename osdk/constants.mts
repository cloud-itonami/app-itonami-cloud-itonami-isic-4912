export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4912" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-491-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.freightrailtransport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4912" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Freight Rail Transport Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4912 freight rail carrier operations covering safety management, hazmat scope, robotics-assisted inspection, and booking/reconciliation records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/freight-rail-transport-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FreightRailService": "serviceId",
  "HazmatTransportScope": "scopeId",
  "TrackInspectionRecord": "inspectionId",
  "MaintenanceOrder": "orderId",
  "CargoManifest": "manifestId",
  "SafetyConcernFlag": "flagId"
} as const;
export const ACTION_BINDINGS = {
  "register-freight-service": {
    "objectType": "FreightRailService",
    "primaryKey": "serviceId"
  },
  "certify-hazmat-scope": {
    "objectType": "HazmatTransportScope",
    "primaryKey": "scopeId"
  },
  "log-track-inspection": {
    "objectType": "TrackInspectionRecord",
    "primaryKey": "inspectionId"
  },
  "create-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "orderId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "flagId"
  },
  "reconcile-cargo-manifest": {
    "objectType": "CargoManifest",
    "primaryKey": "manifestId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
