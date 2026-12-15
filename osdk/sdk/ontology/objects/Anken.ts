import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JokyoRecord } from './JokyoRecord.js';
import type { EngineerProposal } from './EngineerProposal.js';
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

export namespace Anken {
  export type PropertyKeys =
    | 'ankenBudget'
    | 'ankenDescription'
    | 'ankenId'
    | 'ankenReceivedAt'
    | 'ankenStatus'
    | 'ankenTitle'
    | 'ankenUpdatedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingestedEmailId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engineerProposals: EngineerProposal.ObjectSet;
    readonly ingestedEmails: $SingleLinkAccessor<IngestedEmail>;
    readonly jokyoRecords: JokyoRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnkenBudget'
     */
    readonly ankenBudget: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnkenDescription'
     */
    readonly ankenDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnkenId'
     */
    readonly ankenId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AnkenReceivedAt'
     */
    readonly ankenReceivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnkenStatus'
     */
    readonly ankenStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnkenTitle'
     */
    readonly ankenTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnkenUpdatedAt'
     */
    readonly ankenUpdatedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IngestedEmailId'
     */
    readonly ingestedEmailId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Anken, Anken.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Anken.Props = keyof Anken.Props,
  > = $Osdk.Instance<Anken, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Anken.Props = keyof Anken.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Anken extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Anken';
  primaryKeyApiName: 'ankenId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Anken.ObjectSet;
    props: Anken.Props;
    linksType: Anken.Links;
    strictProps: Anken.StrictProps;
    requiredProps: 'ankenId';
    apiName: 'Anken';
    description: 'An open placement (案件) extracted from an incoming email by the LLM pipeline. Each 案件 represents a specific engineer-placement opportunity offered by a 派遣元.';
    displayName: '案件';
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
      engineerProposals: $ObjectMetadata.Link<EngineerProposal, true>;
      ingestedEmails: $ObjectMetadata.Link<IngestedEmail, false>;
      jokyoRecords: $ObjectMetadata.Link<JokyoRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ankenId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnkenBudget'
       */
      ankenBudget: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnkenDescription'
       */
      ankenDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnkenId'
       */
      ankenId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnkenReceivedAt'
       */
      ankenReceivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnkenStatus'
       */
      ankenStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnkenTitle'
       */
      ankenTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnkenUpdatedAt'
       */
      ankenUpdatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IngestedEmailId'
       */
      ingestedEmailId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Anken';
    status: 'ACTIVE';
    titleProperty: 'ankenId';
    type: 'object';
    visibility: undefined;
  };
}

export const Anken = {
  type: 'object',
  apiName: 'Anken',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ankenId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Anken',
  },
} satisfies Anken & { internalDoNotUseMetadata: { rid: string } } as Anken;
