import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EngineerProposal } from './EngineerProposal.js';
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

export namespace Engineer {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'engineerAvailability'
    | 'engineerId'
    | 'engineerName'
    | 'engineerPrimaryStack'
    | 'engineerRegisteredAt'
    | 'engineerSkillLevel'
    | 'executionMode'
    | 'governanceStatus'
    | 'proposalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engineer: $SingleLinkAccessor<EngineerProposal>;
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
     *   display name: 'EngineerAvailability'
     */
    readonly engineerAvailability: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngineerId'
     */
    readonly engineerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EngineerName'
     */
    readonly engineerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngineerPrimaryStack'
     */
    readonly engineerPrimaryStack: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngineerRegisteredAt'
     */
    readonly engineerRegisteredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngineerSkillLevel'
     */
    readonly engineerSkillLevel: $PropType['integer'] | undefined;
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
    readonly proposalId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Engineer, Engineer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Engineer.Props = keyof Engineer.Props,
  > = $Osdk.Instance<Engineer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Engineer.Props = keyof Engineer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Engineer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Engineer';
  primaryKeyApiName: 'engineerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Engineer.ObjectSet;
    props: Engineer.Props;
    linksType: Engineer.Links;
    strictProps: Engineer.StrictProps;
    requiredProps: 'engineerId';
    apiName: 'Engineer';
    description: 'An individual engineer available for placement, tracked by the SES practice. Engineers are matched against 案件 during the 提案 phase.';
    displayName: 'エンジニア';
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
      engineer: $ObjectMetadata.Link<EngineerProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'engineerId';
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
       *   display name: 'EngineerAvailability'
       */
      engineerAvailability: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngineerId'
       */
      engineerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngineerName'
       */
      engineerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngineerPrimaryStack'
       */
      engineerPrimaryStack: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngineerRegisteredAt'
       */
      engineerRegisteredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngineerSkillLevel'
       */
      engineerSkillLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Engineer';
    status: 'ACTIVE';
    titleProperty: 'engineerId';
    type: 'object';
    visibility: undefined;
  };
}

export const Engineer = {
  type: 'object',
  apiName: 'Engineer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'engineerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Engineer',
  },
} satisfies Engineer & { internalDoNotUseMetadata: { rid: string } } as Engineer;
