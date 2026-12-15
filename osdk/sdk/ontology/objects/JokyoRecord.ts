import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace JokyoRecord {
  export type PropertyKeys =
    | 'ankenId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jokyoFromState'
    | 'jokyoIsTerminal'
    | 'jokyoReason'
    | 'jokyoRecordId'
    | 'jokyoToState'
    | 'jokyoTransitionedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anken: $SingleLinkAccessor<Anken>;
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
     *   display name: 'JokyoFromState'
     */
    readonly jokyoFromState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JokyoIsTerminal'
     */
    readonly jokyoIsTerminal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JokyoReason'
     */
    readonly jokyoReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JokyoRecordId'
     */
    readonly jokyoRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'JokyoToState'
     */
    readonly jokyoToState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JokyoTransitionedAt'
     */
    readonly jokyoTransitionedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JokyoRecord, JokyoRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JokyoRecord.Props = keyof JokyoRecord.Props,
  > = $Osdk.Instance<JokyoRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JokyoRecord.Props = keyof JokyoRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JokyoRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JokyoRecord';
  primaryKeyApiName: 'jokyoRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JokyoRecord.ObjectSet;
    props: JokyoRecord.Props;
    linksType: JokyoRecord.Links;
    strictProps: JokyoRecord.StrictProps;
    requiredProps: 'jokyoRecordId';
    apiName: 'JokyoRecord';
    description: 'A single state-transition record in the 状況 (placement status) state machine for a given 案件. Tracks progression through states like 新規 → 提案中 → 成約/失注.';
    displayName: '状況記録';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jokyoRecordId';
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
       *   display name: 'JokyoFromState'
       */
      jokyoFromState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JokyoIsTerminal'
       */
      jokyoIsTerminal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JokyoReason'
       */
      jokyoReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JokyoRecordId'
       */
      jokyoRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JokyoToState'
       */
      jokyoToState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JokyoTransitionedAt'
       */
      jokyoTransitionedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.JokyoRecord';
    status: 'ACTIVE';
    titleProperty: 'jokyoRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const JokyoRecord = {
  type: 'object',
  apiName: 'JokyoRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jokyoRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JokyoRecord',
  },
} satisfies JokyoRecord & { internalDoNotUseMetadata: { rid: string } } as JokyoRecord;
