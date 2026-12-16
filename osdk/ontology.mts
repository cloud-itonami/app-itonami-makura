import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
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
    initiatedAt: ts(),
    targetQuantity: int(),
    completedQuantity: int(),
    isClosed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionCell = defineObject({
  apiName: "ProductionCell",
  displayName: "Production Cell",
  pluralDisplayName: "Production Cells",
  description: "A manufacturing cell (e.g., foam blowing, shredding, sewing, packaging) within the pillow production line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellCode: str(),
    displayName: str(),
    isActive: bool(),
    capacityPerHour: int(),
    lastMaintenanceAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialAttestation = defineObject({
  apiName: "MaterialAttestation",
  displayName: "Material Attestation",
  pluralDisplayName: "Material Attestations",
  description: "A certified attestation for a raw or intermediate material batch (fabric, foam, polyol, isocyanate) used in pillow production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    batchCode: str(),
    attestedAt: ts(),
    isBrominatedFrExcluded: bool(),
    recycledContentPercent: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQcRecord = defineObject({
  apiName: "QcRecord",
  displayName: "QC Record",
  pluralDisplayName: "QC Records",
  description: "A quality control inspection record for a pillow lot or production cell output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectedAt: ts(),
    inspectorId: str(),
    passRate: dbl(),
    defectCount: int(),
    isPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecyclingCertificate = defineObject({
  apiName: "RecyclingCertificate",
  displayName: "Recycling Certificate",
  pluralDisplayName: "Recycling Certificates",
  description: "A certificate issued for take-back recycling of end-of-life pillows, tracking recycled crumb reuse.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateCode: str(),
    issuedAt: ts(),
    recycledWeightKg: dbl(),
    destinationLotId: str(),
    isClosedLoop: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerExposureRecord = defineObject({
  apiName: "WorkerExposureRecord",
  displayName: "Worker Exposure Record",
  pluralDisplayName: "Worker Exposure Records",
  description: "A record of a worker's chemical or physical exposure during production, tracked for safety compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerId: str(),
    exposureType: str(),
    exposureLevel: dbl(),
    loggedAt: ts(),
    requiresMedicalFollowUp: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPillowLotContainsMaterialAttestation = defineLink({
  apiName: "pillowLotContainsMaterialAttestation",
  one: {
    object: objPillowLot,
    metadata: {
      apiName: "materialAttestations",
      displayName: "materialAttestations",
      pluralDisplayName: "materialAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialAttestation,
    metadata: {
      apiName: "pillowLots",
      displayName: "pillowLots",
      pluralDisplayName: "pillowLots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPillowLotHasQcRecord = defineLink({
  apiName: "pillowLotHasQcRecord",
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
      apiName: "pillowLot",
      displayName: "pillowLot",
      pluralDisplayName: "pillowLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionCellProcessesPillowLot = defineLink({
  apiName: "productionCellProcessesPillowLot",
  one: {
    object: objProductionCell,
    metadata: {
      apiName: "processedPillowLots",
      displayName: "processedPillowLots",
      pluralDisplayName: "processedPillowLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPillowLot,
    metadata: {
      apiName: "productionCell",
      displayName: "productionCell",
      pluralDisplayName: "productionCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecyclingCertificateFeedsPillowLot = defineLink({
  apiName: "recyclingCertificateFeedsPillowLot",
  one: {
    object: objRecyclingCertificate,
    metadata: {
      apiName: "destinationPillowLots",
      displayName: "destinationPillowLots",
      pluralDisplayName: "destinationPillowLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPillowLot,
    metadata: {
      apiName: "recyclingCertificate",
      displayName: "recyclingCertificate",
      pluralDisplayName: "recyclingCertificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerExposureRecordLinkedToProductionCell = defineLink({
  apiName: "workerExposureRecordLinkedToProductionCell",
  one: {
    object: objWorkerExposureRecord,
    metadata: {
      apiName: "exposureRecords",
      displayName: "exposureRecords",
      pluralDisplayName: "exposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionCell,
    metadata: {
      apiName: "productionCell",
      displayName: "productionCell",
      pluralDisplayName: "productionCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "makuraFoamPillowManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "makuraFoamPillowManufacturingGovernedRecords",
      displayName: "makuraFoamPillowManufacturingGovernedRecords",
      pluralDisplayName: "makuraFoamPillowManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPillowLot,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "makuraFoamPillowManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "makuraFoamPillowManufacturingDomainItems",
      displayName: "makuraFoamPillowManufacturingDomainItems",
      pluralDisplayName: "makuraFoamPillowManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPillowLot,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiatePillowLot = defineCreateObjectAction({
  objectType: objPillowLot,
  apiName: "initiate-pillow-lot",
  displayName: "Initiate Pillow Lot",
  description: "Creates a new pillow lot with assigned lot code, product SKU, and target quantity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    productSku: reqStr(),
    initiatedAt: reqTs(),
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
  description: "Issues or updates a material attestation with validation digest and FR exclusion flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    batchCode: reqStr(),
    attestedAt: reqTs(),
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
  description: "Logs a quality control inspection result including pass rate, defect count, and pass/fail determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectedAt: reqTs(),
    inspectorId: reqStr(),
    passRate: reqDbl(),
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
  description: "Issues a take-back recycling certificate linking recycled crumb to a destination pillow lot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateCode: reqStr(),
    issuedAt: reqTs(),
    recycledWeightKg: reqDbl(),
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
  description: "Records a worker's chemical or physical exposure event with level measurement and follow-up flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerId: reqStr(),
    exposureType: reqStr(),
    exposureLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
