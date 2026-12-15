import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaterialLineItem } from './MaterialLineItem.js';
import type { PurchaseOrder } from './PurchaseOrder.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProjectBom {
  export type PropertyKeys =
    | 'bomId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'orderRef'
    | 'phaseCount'
    | 'projectCode'
    | 'totalQuantity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fulfillingOrders: $SingleLinkAccessor<PurchaseOrder>;
    readonly lineItems: MaterialLineItem.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BomId'
     */
    readonly bomId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderRef'
     */
    readonly orderRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseCount'
     */
    readonly phaseCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectCode'
     */
    readonly projectCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalQuantity'
     */
    readonly totalQuantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProjectBom, ProjectBom.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectBom.Props = keyof ProjectBom.Props,
  > = $Osdk.Instance<ProjectBom, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProjectBom.Props = keyof ProjectBom.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProjectBom extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProjectBom';
  primaryKeyApiName: 'bomId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProjectBom.ObjectSet;
    props: ProjectBom.Props;
    linksType: ProjectBom.Links;
    strictProps: ProjectBom.StrictProps;
    requiredProps: 'bomId';
    apiName: 'ProjectBom';
    description: 'Material list with specifications, phases, and quantities that serves as the primary input to the yoro-supply actor.';
    displayName: 'Project Bill of Materials';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      fulfillingOrders: $ObjectMetadata.Link<PurchaseOrder, false>;
      lineItems: $ObjectMetadata.Link<MaterialLineItem, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bomId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BomId'
       */
      bomId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderRef'
       */
      orderRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseCount'
       */
      phaseCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectCode'
       */
      projectCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalQuantity'
       */
      totalQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProjectBom';
    status: 'ACTIVE';
    titleProperty: 'bomId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProjectBom = {
  type: 'object',
  apiName: 'ProjectBom',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bomId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProjectBom',
  },
} satisfies ProjectBom & { internalDoNotUseMetadata: { rid: string } } as ProjectBom;
