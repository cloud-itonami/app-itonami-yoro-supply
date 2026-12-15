export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yoro-supply" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yoro-supply-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yorosupplylogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYoroSupply" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yoro Supply Material Sourcing & Logistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the yoro-supply Tier-B actor covering material sourcing, order placement, manufacture tracking, shipment, and delivery verification per BOM." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yoro-supply-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProjectBom": "bomId",
  "MaterialLineItem": "lineItemId",
  "PurchaseOrder": "orderRef",
  "ManufactureBatch": "batchId",
  "ShipmentRecord": "shipmentId",
  "DeliveryVerifiedRecord": "verificationId"
} as const;
export const ACTION_BINDINGS = {
  "select-supplier": {
    "objectType": "PurchaseOrder",
    "primaryKey": "orderRef"
  },
  "place-order": {
    "objectType": "PurchaseOrder",
    "primaryKey": "orderRef"
  },
  "track-manufacture": {
    "objectType": "ManufactureBatch",
    "primaryKey": "batchId"
  },
  "dispatch-shipment": {
    "objectType": "ShipmentRecord",
    "primaryKey": "shipmentId"
  },
  "verify-delivery": {
    "objectType": "DeliveryVerifiedRecord",
    "primaryKey": "verificationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
