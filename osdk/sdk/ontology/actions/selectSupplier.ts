import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace selectSupplier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderRef: {
      displayName: 'OrderRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    supplierCode: {
      displayName: 'SupplierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCost: {
      displayName: 'TotalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a supplier to a purchase order based on sourcing criteria and supplier selection logic.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderRef: ActionParam.PrimitiveType<'string'>;

    readonly placedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly supplierCode: ActionParam.PrimitiveType<'string'>;

    readonly totalCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a supplier to a purchase order based on sourcing criteria and supplier selection logic.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: selectSupplier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<selectSupplier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a supplier to a purchase order based on sourcing criteria and supplier selection logic.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} orderRef
 * @param {ActionParam.PrimitiveType<"timestamp">} placedAt
 * @param {ActionParam.PrimitiveType<"string">} supplierCode
 * @param {ActionParam.PrimitiveType<"double">} totalCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface selectSupplier extends ActionDefinition<selectSupplier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'selectSupplier';
    description: 'Assigns a supplier to a purchase order based on sourcing criteria and supplier selection logic.';
    displayName: 'Select Supplier';
    modifiedEntities: {
      PurchaseOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: selectSupplier.ParamsDefinition;
    rid: 'ri.action.select-supplier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'select-supplier';

    signatures: selectSupplier.Signatures;
  };
  apiName: 'selectSupplier';
  type: 'action';
  unsanitizedApiName: 'select-supplier';
  osdkMetadata: typeof $osdkMetadata;
}

export const selectSupplier: selectSupplier = {
  apiName: 'selectSupplier',
  type: 'action',
  unsanitizedApiName: 'select-supplier',
  osdkMetadata: $osdkMetadata,
};
