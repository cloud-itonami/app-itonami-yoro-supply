export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yoro-supply" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yoro-supply-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yorosupplymateriallogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYoroSupply" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yoro Supply Material Sourcing & Logistics" as const;
export const ONTOLOGY_SUMMARY = "Ontology for material sourcing, order placement, manufacture tracking, shipment, and delivery verification across the BOM lifecycle." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yoroSupplyMaterialLogisticsToRepositoryAnchor",
    "fromObject": "ProjectBom",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yoroSupplyMaterialLogisticsToCanonicalParent",
    "fromObject": "ProjectBom",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/yoro-supply-material-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProjectBom": "entityId",
  "MaterialLineItem": "entityId",
  "PurchaseOrder": "entityId",
  "ManufactureBatch": "entityId",
  "ShipmentRecord": "entityId",
  "DeliveryVerifiedRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "place-order": {
    "objectType": "PurchaseOrder",
    "primaryKey": "entityId"
  },
  "select-supplier": {
    "objectType": "PurchaseOrder",
    "primaryKey": "entityId"
  },
  "track-manufacture": {
    "objectType": "ManufactureBatch",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "ShipmentRecord",
    "primaryKey": "entityId"
  },
  "verify-delivery": {
    "objectType": "DeliveryVerifiedRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
