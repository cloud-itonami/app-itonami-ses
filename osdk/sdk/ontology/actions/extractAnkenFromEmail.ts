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
    ankenJokyoState: {
      displayName: 'AnkenJokyoState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ankenTitle: {
      displayName: 'AnkenTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extractedAt: {
      displayName: 'ExtractedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRequired: {
      displayName: 'IsRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyBudget: {
      displayName: 'MonthlyBudget';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Uses LLM extraction to parse a placement offer from an ingested email and create an Anken object.
   */
  export interface Params {
    readonly ankenJokyoState: ActionParam.PrimitiveType<'string'>;

    readonly ankenTitle: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyBudget: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Uses LLM extraction to parse a placement offer from an ingested email and create an Anken object.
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
 * Uses LLM extraction to parse a placement offer from an ingested email and create an Anken object.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} ankenJokyoState
 * @param {ActionParam.PrimitiveType<"string">} ankenTitle
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRequired]
 * @param {ActionParam.PrimitiveType<"double">} monthlyBudget
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractAnkenFromEmail extends ActionDefinition<extractAnkenFromEmail.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractAnkenFromEmail';
    description: 'Uses LLM extraction to parse a placement offer from an ingested email and create an Anken object.';
    displayName: 'Extract Anken from Email';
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
