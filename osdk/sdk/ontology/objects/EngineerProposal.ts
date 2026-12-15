import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Anken } from './Anken.js';
import type { Engineer } from './Engineer.js';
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

export namespace EngineerProposal {
  export type PropertyKeys =
    | 'ankenId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'proposalId'
    | 'proposalIsAccepted'
    | 'proposalRate'
    | 'proposalStatus'
    | 'proposalSubmittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anken: $SingleLinkAccessor<Anken>;
    readonly engineerProposals: Engineer.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnkenId'
     */
    readonly ankenId: $PropType['string'] | undefined;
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
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProposalIsAccepted'
     */
    readonly proposalIsAccepted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalRate'
     */
    readonly proposalRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalStatus'
     */
    readonly proposalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalSubmittedAt'
     */
    readonly proposalSubmittedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EngineerProposal, EngineerProposal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineerProposal.Props = keyof EngineerProposal.Props,
  > = $Osdk.Instance<EngineerProposal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineerProposal.Props = keyof EngineerProposal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EngineerProposal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EngineerProposal';
  primaryKeyApiName: 'proposalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EngineerProposal.ObjectSet;
    props: EngineerProposal.Props;
    linksType: EngineerProposal.Links;
    strictProps: EngineerProposal.StrictProps;
    requiredProps: 'proposalId';
    apiName: 'EngineerProposal';
    description: 'A proposal linking a specific engineer to a 案件 during the 提案中 phase. Tracks whether the proposal was accepted or rejected.';
    displayName: '提案';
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
      anken: $ObjectMetadata.Link<Anken, false>;
      engineerProposals: $ObjectMetadata.Link<Engineer, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proposalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnkenId'
       */
      ankenId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalIsAccepted'
       */
      proposalIsAccepted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalRate'
       */
      proposalRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalStatus'
       */
      proposalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalSubmittedAt'
       */
      proposalSubmittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.EngineerProposal';
    status: 'ACTIVE';
    titleProperty: 'proposalId';
    type: 'object';
    visibility: undefined;
  };
}

export const EngineerProposal = {
  type: 'object',
  apiName: 'EngineerProposal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proposalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EngineerProposal',
  },
} satisfies EngineerProposal & { internalDoNotUseMetadata: { rid: string } } as EngineerProposal;
