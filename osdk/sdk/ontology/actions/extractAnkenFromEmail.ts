import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractAnkenFromEmail {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ankenBudget: {
      displayName: 'AnkenBudget';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ankenDescription: {
      displayName: 'AnkenDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ankenId: {
      displayName: 'AnkenId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ankenReceivedAt: {
      displayName: 'AnkenReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ankenStatus: {
      displayName: 'AnkenStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ankenTitle: {
      displayName: 'AnkenTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ankenUpdatedAt: {
      displayName: 'AnkenUpdatedAt';
      multiplicity: false;
      nullable: true;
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
    ingestedEmailId: {
      displayName: 'IngestedEmailId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Trigger LLM extraction of a 案件 from an ingested email, creating a new Anken object linked to the source IngestedEmail.
   */
  export interface Params {
    readonly ankenBudget: ActionParam.PrimitiveType<'double'>;

    readonly ankenDescription: ActionParam.PrimitiveType<'string'>;

    readonly ankenId: ActionParam.PrimitiveType<'string'>;

    readonly ankenReceivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ankenStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly ankenTitle: ActionParam.PrimitiveType<'string'>;

    readonly ankenUpdatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedEmailId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger LLM extraction of a 案件 from an ingested email, creating a new Anken object linked to the source IngestedEmail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractAnkenFromEmail.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractAnkenFromEmail.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger LLM extraction of a 案件 from an ingested email, creating a new Anken object linked to the source IngestedEmail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} ankenBudget
 * @param {ActionParam.PrimitiveType<"string">} ankenDescription
 * @param {ActionParam.PrimitiveType<"string">} ankenId
 * @param {ActionParam.PrimitiveType<"timestamp">} [ankenReceivedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ankenStatus]
 * @param {ActionParam.PrimitiveType<"string">} ankenTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [ankenUpdatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ingestedEmailId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractAnkenFromEmail extends ActionDefinition<extractAnkenFromEmail.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractAnkenFromEmail';
    description: 'Trigger LLM extraction of a 案件 from an ingested email, creating a new Anken object linked to the source IngestedEmail.';
    displayName: '案件抽出';
    modifiedEntities: {
      Anken: {
        created: true;
        modified: false;
      };
    };
    parameters: extractAnkenFromEmail.ParamsDefinition;
    rid: 'ri.action.extract-anken-from-email';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-anken-from-email';

    signatures: extractAnkenFromEmail.Signatures;
  };
  apiName: 'extractAnkenFromEmail';
  type: 'action';
  unsanitizedApiName: 'extract-anken-from-email';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractAnkenFromEmail: extractAnkenFromEmail = {
  apiName: 'extractAnkenFromEmail',
  type: 'action',
  unsanitizedApiName: 'extract-anken-from-email',
  osdkMetadata: $osdkMetadata,
};
