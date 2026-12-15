import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionAnkenJokyo {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ankenId: {
      displayName: 'AnkenId';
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
    jokyoFromState: {
      displayName: 'JokyoFromState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jokyoIsTerminal: {
      displayName: 'JokyoIsTerminal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jokyoReason: {
      displayName: 'JokyoReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jokyoRecordId: {
      displayName: 'JokyoRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jokyoToState: {
      displayName: 'JokyoToState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jokyoTransitionedAt: {
      displayName: 'JokyoTransitionedAt';
      multiplicity: false;
      nullable: true;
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
   * Record a state-machine transition for a 案件's 状況, advancing it through states like 新規 → 提案中 → 成約.
   */
  export interface Params {
    readonly ankenId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jokyoFromState: ActionParam.PrimitiveType<'string'>;

    readonly jokyoIsTerminal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jokyoReason: ActionParam.PrimitiveType<'string'>;

    readonly jokyoRecordId: ActionParam.PrimitiveType<'string'>;

    readonly jokyoToState: ActionParam.PrimitiveType<'string'>;

    readonly jokyoTransitionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a state-machine transition for a 案件's 状況, advancing it through states like 新規 → 提案中 → 成約.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionAnkenJokyo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionAnkenJokyo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a state-machine transition for a 案件's 状況, advancing it through states like 新規 → 提案中 → 成約.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [ankenId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jokyoFromState
 * @param {ActionParam.PrimitiveType<"boolean">} [jokyoIsTerminal]
 * @param {ActionParam.PrimitiveType<"string">} jokyoReason
 * @param {ActionParam.PrimitiveType<"string">} jokyoRecordId
 * @param {ActionParam.PrimitiveType<"string">} jokyoToState
 * @param {ActionParam.PrimitiveType<"timestamp">} [jokyoTransitionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionAnkenJokyo extends ActionDefinition<transitionAnkenJokyo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionAnkenJokyo';
    description: "Record a state-machine transition for a 案件's 状況, advancing it through states like 新規 → 提案中 → 成約.";
    displayName: '状況遷移';
    modifiedEntities: {
      JokyoRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionAnkenJokyo.ParamsDefinition;
    rid: 'ri.action.transition-anken-jokyo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-anken-jokyo';

    signatures: transitionAnkenJokyo.Signatures;
  };
  apiName: 'transitionAnkenJokyo';
  type: 'action';
  unsanitizedApiName: 'transition-anken-jokyo';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionAnkenJokyo: transitionAnkenJokyo = {
  apiName: 'transitionAnkenJokyo',
  type: 'action',
  unsanitizedApiName: 'transition-anken-jokyo',
  osdkMetadata: $osdkMetadata,
};
