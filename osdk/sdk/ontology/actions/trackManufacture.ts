import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace trackManufacture {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isQualityPassed: {
      displayName: 'IsQualityPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    progressPercent: {
      displayName: 'ProgressPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Updates the progress percentage and status of a manufacture batch during production.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isQualityPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly progressPercent: ActionParam.PrimitiveType<'double'>;

    readonly shipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the progress percentage and status of a manufacture batch during production.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trackManufacture.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trackManufacture.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the progress percentage and status of a manufacture batch during production.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isQualityPassed]
 * @param {ActionParam.PrimitiveType<"double">} progressPercent
 * @param {ActionParam.PrimitiveType<"string">} [shipmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface trackManufacture extends ActionDefinition<trackManufacture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trackManufacture';
    description: 'Updates the progress percentage and status of a manufacture batch during production.';
    displayName: 'Track Manufacture';
    modifiedEntities: {
      ManufactureBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: trackManufacture.ParamsDefinition;
    rid: 'ri.action.track-manufacture';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'track-manufacture';

    signatures: trackManufacture.Signatures;
  };
  apiName: 'trackManufacture';
  type: 'action';
  unsanitizedApiName: 'track-manufacture';
  osdkMetadata: typeof $osdkMetadata;
}

export const trackManufacture: trackManufacture = {
  apiName: 'trackManufacture',
  type: 'action',
  unsanitizedApiName: 'track-manufacture',
  osdkMetadata: $osdkMetadata,
};
