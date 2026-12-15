import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-makura under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPillowLot = defineObject({
  apiName: "PillowLot",
  displayName: "Pillow Lot",
  pluralDisplayName: "Pillow Lots",
  description: "A production lot of foam pillows tracked from raw material intake through packaging and distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    productSku: str(),
    fillType: str(),
    shellMaterial: str(),
    recycledCrumbPercent: dbl(),
    productionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionCell = defineObject({
  apiName: "ProductionCell",
  displayName: "Production Cell",
  pluralDisplayName: "Production Cells",
  description: "A manufacturing cell responsible for a specific process step in the pillow production chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellCode: str(),
    cellType: str(),
    capacityPerHour: int(),
    isocyanateHandling: bool(),
    lastMaintenance: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialAttestation = defineObject({
  apiName: "MaterialAttestation",
  displayName: "Material Attestation",
  pluralDisplayName: "Material Attestations",
  description: "A verified attestation record for a raw or intermediate material batch used in pillow production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    materialType: str(),
    batchCode: str(),
    brominatedFrExcluded: bool(),
    fragranceAdditiveExcluded: bool(),
    attestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQcRecord = defineObject({
  apiName: "QcRecord",
  displayName: "Quality Control Record",
  pluralDisplayName: "Quality Control Records",
  description: "A quality control inspection record for a pillow lot or individual unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qcRecordId: str(),
    inspectionType: str(),
    passRate: dbl(),
    defectCount: int(),
    inspectedAt: ts(),
    inspectorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecyclingCertificate = defineObject({
  apiName: "RecyclingCertificate",
  displayName: "Recycling Certificate",
  pluralDisplayName: "Recycling Certificates",
  description: "A certificate documenting the take-back and recycling of a pillow lot under the closed-loop G13 chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateId: str(),
    sourceLotCode: str(),
    recoveredCrumbWeightKg: dbl(),
    reusedInLotCode: str(),
    certifiedAt: ts(),
    closedLoopVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerExposureRecord = defineObject({
  apiName: "WorkerExposureRecord",
  displayName: "Worker Exposure Record",
  pluralDisplayName: "Worker Exposure Records",
  description: "A record tracking a worker's chemical or physical exposure during production operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exposureRecordId: str(),
    workerId: str(),
    exposureType: str(),
    exposureLevel: dbl(),
    exposureThreshold: dbl(),
    exposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLotProducedInCell = defineLink({
  apiName: "lotProducedInCell",
  one: {
    object: objPillowLot,
    metadata: {
      apiName: "producedLots",
      displayName: "producedLots",
      pluralDisplayName: "producedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionCell,
    metadata: {
      apiName: "sourceCells",
      displayName: "sourceCells",
      pluralDisplayName: "sourceCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellUsesAttestation = defineLink({
  apiName: "cellUsesAttestation",
  one: {
    object: objProductionCell,
    metadata: {
      apiName: "requiredAttestations",
      displayName: "requiredAttestations",
      pluralDisplayName: "requiredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialAttestation,
    metadata: {
      apiName: "usedByCells",
      displayName: "usedByCells",
      pluralDisplayName: "usedByCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotInspectedByQc = defineLink({
  apiName: "lotInspectedByQc",
  one: {
    object: objPillowLot,
    metadata: {
      apiName: "qcRecords",
      displayName: "qcRecords",
      pluralDisplayName: "qcRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQcRecord,
    metadata: {
      apiName: "inspectedLot",
      displayName: "inspectedLot",
      pluralDisplayName: "inspectedLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLotRecycledViaCertificate = defineLink({
  apiName: "lotRecycledViaCertificate",
  one: {
    object: objPillowLot,
    metadata: {
      apiName: "recyclingCertificates",
      displayName: "recyclingCertificates",
      pluralDisplayName: "recyclingCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecyclingCertificate,
    metadata: {
      apiName: "sourceLot",
      displayName: "sourceLot",
      pluralDisplayName: "sourceLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellExposesWorker = defineLink({
  apiName: "cellExposesWorker",
  one: {
    object: objProductionCell,
    metadata: {
      apiName: "exposureRecords",
      displayName: "exposureRecords",
      pluralDisplayName: "exposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerExposureRecord,
    metadata: {
      apiName: "exposureCell",
      displayName: "exposureCell",
      pluralDisplayName: "exposureCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiatePillowLot = defineCreateObjectAction({
  objectType: objPillowLot,
  apiName: "initiate-pillow-lot",
  displayName: "Initiate Pillow Lot",
  description: "Creates a new pillow lot record and sets status to in-production, linking to the designated production cells.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    productSku: reqStr(),
    fillType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQcInspection = defineCreateObjectAction({
  objectType: objQcRecord,
  apiName: "record-qc-inspection",
  displayName: "Record QC Inspection",
  description: "Logs a quality control inspection result against a pillow lot, updating the lot status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qcRecordId: reqStr(),
    inspectionType: reqStr(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyMaterialAttestation = defineCreateObjectAction({
  objectType: objMaterialAttestation,
  apiName: "certify-material-attestation",
  displayName: "Certify Material Attestation",
  description: "Records a verified material attestation including brominated-FR exclusion and fragrance-additive exclusion checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    materialType: reqStr(),
    batchCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRecyclingCertificate = defineCreateObjectAction({
  objectType: objRecyclingCertificate,
  apiName: "issue-recycling-certificate",
  displayName: "Issue Recycling Certificate",
  description: "Issues a take-back recycling certificate linking a returned lot to its recycled crumb reuse destination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateId: reqStr(),
    sourceLotCode: reqStr(),
    recoveredCrumbWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogWorkerExposure = defineCreateObjectAction({
  objectType: objWorkerExposureRecord,
  apiName: "log-worker-exposure",
  displayName: "Log Worker Exposure",
  description: "Records a chemical or physical exposure event for a worker operating within a production cell.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exposureRecordId: reqStr(),
    workerId: reqStr(),
    exposureType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
