import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IngestedEmail } from './IngestedEmail.js';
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

export namespace HakenMoto {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hakenMotoEmail'
    | 'hakenMotoId'
    | 'hakenMotoIsActive'
    | 'hakenMotoName'
    | 'hakenMotoRegisteredAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ingestedEmails: IngestedEmail.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'HakenMotoEmail'
     */
    readonly hakenMotoEmail: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HakenMotoId'
     */
    readonly hakenMotoId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HakenMotoIsActive'
     */
    readonly hakenMotoIsActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HakenMotoName'
     */
    readonly hakenMotoName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HakenMotoRegisteredAt'
     */
    readonly hakenMotoRegisteredAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HakenMoto, HakenMoto.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HakenMoto.Props = keyof HakenMoto.Props,
  > = $Osdk.Instance<HakenMoto, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HakenMoto.Props = keyof HakenMoto.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HakenMoto extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HakenMoto';
  primaryKeyApiName: 'hakenMotoId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HakenMoto.ObjectSet;
    props: HakenMoto.Props;
    linksType: HakenMoto.Links;
    strictProps: HakenMoto.StrictProps;
    requiredProps: 'hakenMotoId';
    apiName: 'HakenMoto';
    description: 'The originating company or entity that sends placement offers (案件) into the SES pipeline, typically via email.';
    displayName: '派遣元';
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
      ingestedEmails: $ObjectMetadata.Link<IngestedEmail, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hakenMotoId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'HakenMotoEmail'
       */
      hakenMotoEmail: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HakenMotoId'
       */
      hakenMotoId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HakenMotoIsActive'
       */
      hakenMotoIsActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HakenMotoName'
       */
      hakenMotoName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HakenMotoRegisteredAt'
       */
      hakenMotoRegisteredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.HakenMoto';
    status: 'ACTIVE';
    titleProperty: 'hakenMotoId';
    type: 'object';
    visibility: undefined;
  };
}

export const HakenMoto = {
  type: 'object',
  apiName: 'HakenMoto',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hakenMotoId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HakenMoto',
  },
} satisfies HakenMoto & { internalDoNotUseMetadata: { rid: string } } as HakenMoto;
