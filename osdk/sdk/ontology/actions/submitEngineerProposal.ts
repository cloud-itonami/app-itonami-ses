import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEngineerProposal {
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalIsAccepted: {
      displayName: 'ProposalIsAccepted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalRate: {
      displayName: 'ProposalRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposalStatus: {
      displayName: 'ProposalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalSubmittedAt: {
      displayName: 'ProposalSubmittedAt';
      multiplicity: false;
      nullable: false;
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
   * Submit a proposal linking a specific engineer to a 案件 during the 提案中 phase.
   */
  export interface Params {
    readonly ankenId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposalIsAccepted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalRate: ActionParam.PrimitiveType<'double'>;

    readonly proposalStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalSubmittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a proposal linking a specific engineer to a 案件 during the 提案中 phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEngineerProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEngineerProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a proposal linking a specific engineer to a 案件 during the 提案中 phase.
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
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"boolean">} [proposalIsAccepted]
 * @param {ActionParam.PrimitiveType<"double">} proposalRate
 * @param {ActionParam.PrimitiveType<"string">} proposalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} proposalSubmittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEngineerProposal extends ActionDefinition<submitEngineerProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEngineerProposal';
    description: 'Submit a proposal linking a specific engineer to a 案件 during the 提案中 phase.';
    displayName: 'エンジニア提案';
    modifiedEntities: {
      EngineerProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEngineerProposal.ParamsDefinition;
    rid: 'ri.action.submit-engineer-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-engineer-proposal';

    signatures: submitEngineerProposal.Signatures;
  };
  apiName: 'submitEngineerProposal';
  type: 'action';
  unsanitizedApiName: 'submit-engineer-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEngineerProposal: submitEngineerProposal = {
  apiName: 'submitEngineerProposal',
  type: 'action',
  unsanitizedApiName: 'submit-engineer-proposal',
  osdkMetadata: $osdkMetadata,
};
