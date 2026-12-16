<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-makura — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-makura-v1`
- **Display Name**: Makura Foam Pillow Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `makuraFoamPillowManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `makuraFoamPillowManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PillowLot` (PK: `entityId`) — A production lot of foam pillows tracked from raw material intake through packaging and distribution.
- `ProductionCell` (PK: `entityId`) — A manufacturing cell (e.g., foam blowing, shredding, sewing, packaging) within the pillow production line.
- `MaterialAttestation` (PK: `entityId`) — A certified attestation for a raw or intermediate material batch (fabric, foam, polyol, isocyanate) used in pillow production.
- `QcRecord` (PK: `entityId`) — A quality control inspection record for a pillow lot or production cell output.
- `RecyclingCertificate` (PK: `entityId`) — A certificate issued for take-back recycling of end-of-life pillows, tracking recycled crumb reuse.
- `WorkerExposureRecord` (PK: `entityId`) — A record of a worker's chemical or physical exposure during production, tracked for safety compliance.
