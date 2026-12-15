import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HakenMoto } from './HakenMoto.js';
import type { Anken } from './Anken.js';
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

export namespace IngestedEmail {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hakenMotoId'
    | 'ingestedEmailExtractionConfidence'
    | 'ingestedEmailFrom'
    | 'ingestedEmailId'
    | 'ingestedEmailProcessed'
    | 'ingestedEmailReceivedAt'
    | 'ingestedEmailSubject'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anken: Anken.ObjectSet;
    readonly hakenMoto: $SingleLinkAccessor<HakenMoto>;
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
     *   display name: 'HakenMotoId'
     */
    readonly hakenMotoId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestedEmailExtractionConfidence'
     */
    readonly ingestedEmailExtractionConfidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestedEmailFrom'
     */
    readonly ingestedEmailFrom: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestedEmailId'
     */
    readonly ingestedEmailId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IngestedEmailProcessed'
     */
    readonly ingestedEmailProcessed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestedEmailReceivedAt'
     */
    readonly ingestedEmailReceivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestedEmailSubject'
     */
    readonly ingestedEmailSubject: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IngestedEmail, IngestedEmail.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IngestedEmail.Props = keyof IngestedEmail.Props,
  > = $Osdk.Instance<IngestedEmail, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IngestedEmail.Props = keyof IngestedEmail.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IngestedEmail extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IngestedEmail';
  primaryKeyApiName: 'ingestedEmailId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IngestedEmail.ObjectSet;
    props: IngestedEmail.Props;
    linksType: IngestedEmail.Links;
    strictProps: IngestedEmail.StrictProps;
    requiredProps: 'ingestedEmailId';
    apiName: 'IngestedEmail';
    description: 'A raw email ingested into the SES pipeline. The LLM extracts 案件 from each email and links them to the originating 派遣元.';
    displayName: '受信箱メール';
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
      anken: $ObjectMetadata.Link<Anken, true>;
      hakenMoto: $ObjectMetadata.Link<HakenMoto, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ingestedEmailId';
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
       *   display name: 'HakenMotoId'
       */
      hakenMotoId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedEmailExtractionConfidence'
       */
      ingestedEmailExtractionConfidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedEmailFrom'
       */
      ingestedEmailFrom: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedEmailId'
       */
      ingestedEmailId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedEmailProcessed'
       */
      ingestedEmailProcessed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedEmailReceivedAt'
       */
      ingestedEmailReceivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedEmailSubject'
       */
      ingestedEmailSubject: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.IngestedEmail';
    status: 'ACTIVE';
    titleProperty: 'ingestedEmailId';
    type: 'object';
    visibility: undefined;
  };
}

export const IngestedEmail = {
  type: 'object',
  apiName: 'IngestedEmail',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ingestedEmailId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IngestedEmail',
  },
} satisfies IngestedEmail & { internalDoNotUseMetadata: { rid: string } } as IngestedEmail;
