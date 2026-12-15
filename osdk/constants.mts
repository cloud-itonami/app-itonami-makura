export const REPO_FULL_NAME = "cloud-itonami/app-itonami-makura" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-makura-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.makurafoampillowmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMakura" as const;
export const ONTOLOGY_DISPLAY_NAME = "Makura Foam Pillow Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B actor ontology for foam pillow manufacturing covering production cells, material attestations, quality control, take-back recycling, and worker exposure tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/makura-foam-pillow-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PillowLot": "entityId",
  "ProductionCell": "entityId",
  "MaterialAttestation": "entityId",
  "QcRecord": "entityId",
  "RecyclingCertificate": "entityId",
  "WorkerExposureRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-pillow-lot": {
    "objectType": "PillowLot",
    "primaryKey": "entityId"
  },
  "record-qc-inspection": {
    "objectType": "QcRecord",
    "primaryKey": "entityId"
  },
  "certify-material-attestation": {
    "objectType": "MaterialAttestation",
    "primaryKey": "entityId"
  },
  "issue-recycling-certificate": {
    "objectType": "RecyclingCertificate",
    "primaryKey": "entityId"
  },
  "log-worker-exposure": {
    "objectType": "WorkerExposureRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
