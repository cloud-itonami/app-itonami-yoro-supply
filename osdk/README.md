<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yoro-supply — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yoro-supply-v1`
- **Display Name**: Yoro Supply Material Sourcing & Logistics
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yoroSupplyMaterialLogisticsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yoroSupplyMaterialLogisticsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProjectBom` (PK: `entityId`) — Top-level BOM record containing material specifications, phases, and quantities for a sourcing project.
- `MaterialLineItem` (PK: `entityId`) — Individual material specification within a BOM, including quantity, unit, and sourcing requirements.
- `PurchaseOrder` (PK: `entityId`) — Order record placed against selected suppliers for material procurement.
- `ManufactureBatch` (PK: `entityId`) — Production batch tracking record for manufacturing progress against BOM phases.
- `ShipmentRecord` (PK: `entityId`) — Logistics shipment tracking record covering dispatch, transit, and arrival.
- `DeliveryVerifiedRecord` (PK: `entityId`) — Final verification record confirming delivery against BOM specifications and quality gates.
