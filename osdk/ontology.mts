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
  description: "Common governed interface for cloud-itonami/app-itonami-yoro-supply under ADR-2608130100 and ADR-0093.",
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

export const objProjectBom = defineObject({
  apiName: "ProjectBom",
  displayName: "Project Bill of Materials",
  pluralDisplayName: "Project Bill of Materialses",
  description: "Material list with specifications, phases, and quantities that serves as the primary input to the yoro-supply actor.",
  primaryKeyPropertyApiName: "bomId",
  titlePropertyApiName: "bomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bomId: str(),
    projectCode: str(),
    totalQuantity: int(),
    phaseCount: int(),
    orderRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialLineItem = defineObject({
  apiName: "MaterialLineItem",
  displayName: "Material Line Item",
  pluralDisplayName: "Material Line Items",
  description: "Individual material entry within a ProjectBOM with specifications and quantities.",
  primaryKeyPropertyApiName: "lineItemId",
  titlePropertyApiName: "lineItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineItemId: str(),
    materialName: str(),
    specification: str(),
    quantity: int(),
    phaseIndex: int(),
    bomId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPurchaseOrder = defineObject({
  apiName: "PurchaseOrder",
  displayName: "Purchase Order",
  pluralDisplayName: "Purchase Orders",
  description: "Order placed with a selected supplier for materials defined in the BOM.",
  primaryKeyPropertyApiName: "orderRef",
  titlePropertyApiName: "orderRef",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderRef: str(),
    supplierCode: str(),
    totalCost: dbl(),
    placedAt: ts(),
    isConfirmed: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufactureBatch = defineObject({
  apiName: "ManufactureBatch",
  displayName: "Manufacture Batch",
  pluralDisplayName: "Manufacture Batchs",
  description: "Tracking record for a batch of materials through the manufacturing process.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    progressPercent: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    isQualityPassed: bool(),
    shipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentRecord = defineObject({
  apiName: "ShipmentRecord",
  displayName: "Shipment Record",
  pluralDisplayName: "Shipment Records",
  description: "Logistics record tracking the movement of manufactured goods from production to delivery.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    carrierCode: str(),
    dispatchedAt: ts(),
    estimatedArrival: ts(),
    isInTransit: bool(),
    verificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryVerifiedRecord = defineObject({
  apiName: "DeliveryVerifiedRecord",
  displayName: "Delivery Verified Record",
  pluralDisplayName: "Delivery Verified Records",
  description: "Final output record confirming successful delivery and verification of materials per BOM.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    verifiedAt: ts(),
    attestationRef: str(),
    isFullyVerified: bool(),
    defectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBomContainsLineItem = defineLink({
  apiName: "bomContainsLineItem",
  one: {
    object: objProjectBom,
    metadata: {
      apiName: "lineItems",
      displayName: "lineItems",
      pluralDisplayName: "lineItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialLineItem,
    metadata: {
      apiName: "parentBom",
      displayName: "parentBom",
      pluralDisplayName: "parentBom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bomId",
});

export const linkOrderFulfillsBom = defineLink({
  apiName: "orderFulfillsBom",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "fulfilledBoms",
      displayName: "fulfilledBoms",
      pluralDisplayName: "fulfilledBoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectBom,
    metadata: {
      apiName: "fulfillingOrders",
      displayName: "fulfillingOrders",
      pluralDisplayName: "fulfillingOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderRef",
});

export const linkBatchTracksOrder = defineLink({
  apiName: "batchTracksOrder",
  one: {
    object: objManufactureBatch,
    metadata: {
      apiName: "sourceOrders",
      displayName: "sourceOrders",
      pluralDisplayName: "sourceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "trackedBatches",
      displayName: "trackedBatches",
      pluralDisplayName: "trackedBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkShipmentCarriesBatch = defineLink({
  apiName: "shipmentCarriesBatch",
  one: {
    object: objShipmentRecord,
    metadata: {
      apiName: "carriedBatches",
      displayName: "carriedBatches",
      pluralDisplayName: "carriedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufactureBatch,
    metadata: {
      apiName: "shippingShipment",
      displayName: "shippingShipment",
      pluralDisplayName: "shippingShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shipmentId",
});

export const linkVerificationConfirmsShipment = defineLink({
  apiName: "verificationConfirmsShipment",
  one: {
    object: objDeliveryVerifiedRecord,
    metadata: {
      apiName: "confirmedShipments",
      displayName: "confirmedShipments",
      pluralDisplayName: "confirmedShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentRecord,
    metadata: {
      apiName: "confirmingVerifications",
      displayName: "confirmingVerifications",
      pluralDisplayName: "confirmingVerifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const actionSelectSupplier = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "select-supplier",
  displayName: "Select Supplier",
  description: "Assigns a supplier to a purchase order based on sourcing criteria and supplier selection logic.",
  status: "active",
  parameterConfiguration: {
    orderRef: reqStr(),
    supplierCode: reqStr(),
    totalCost: reqDbl(),
    placedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "place-order",
  displayName: "Place Order",
  description: "Finalizes and places a purchase order, setting the placedAt timestamp and confirming the order.",
  status: "active",
  parameterConfiguration: {
    orderRef: reqStr(),
    supplierCode: reqStr(),
    totalCost: reqDbl(),
    placedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrackManufacture = defineCreateObjectAction({
  objectType: objManufactureBatch,
  apiName: "track-manufacture",
  displayName: "Track Manufacture",
  description: "Updates the progress percentage and status of a manufacture batch during production.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    progressPercent: reqDbl(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipmentRecord,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Dispatches a shipment record, assigning a carrier and setting the dispatchedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    carrierCode: reqStr(),
    dispatchedAt: reqTs(),
    estimatedArrival: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyDelivery = defineCreateObjectAction({
  objectType: objDeliveryVerifiedRecord,
  apiName: "verify-delivery",
  displayName: "Verify Delivery",
  description: "Executes delivery verification for a shipment, producing the verified record and material attestation.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    verifiedAt: reqTs(),
    attestationRef: reqStr(),
    isFullyVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
