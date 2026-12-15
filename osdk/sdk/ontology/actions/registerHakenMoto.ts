import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerHakenMoto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hakenMotoEmail: {
      displayName: 'HakenMotoEmail';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hakenMotoId: {
      displayName: 'HakenMotoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hakenMotoIsActive: {
      displayName: 'HakenMotoIsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    hakenMotoName: {
      displayName: 'HakenMotoName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hakenMotoRegisteredAt: {
      displayName: 'HakenMotoRegisteredAt';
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
   * Register a new 派遣元 (dispatching entity) into the SES pipeline so its emails can be ingested and 案件 extracted.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hakenMotoEmail: ActionParam.PrimitiveType<'string'>;

    readonly hakenMotoId: ActionParam.PrimitiveType<'string'>;

    readonly hakenMotoIsActive: ActionParam.PrimitiveType<'boolean'>;

    readonly hakenMotoName: ActionParam.PrimitiveType<'string'>;

    readonly hakenMotoRegisteredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new 派遣元 (dispatching entity) into the SES pipeline so its emails can be ingested and 案件 extracted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerHakenMoto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerHakenMoto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new 派遣元 (dispatching entity) into the SES pipeline so its emails can be ingested and 案件 extracted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hakenMotoEmail
 * @param {ActionParam.PrimitiveType<"string">} hakenMotoId
 * @param {ActionParam.PrimitiveType<"boolean">} hakenMotoIsActive
 * @param {ActionParam.PrimitiveType<"string">} hakenMotoName
 * @param {ActionParam.PrimitiveType<"timestamp">} [hakenMotoRegisteredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerHakenMoto extends ActionDefinition<registerHakenMoto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHakenMoto';
    description: 'Register a new 派遣元 (dispatching entity) into the SES pipeline so its emails can be ingested and 案件 extracted.';
    displayName: '派遣元登録';
    modifiedEntities: {
      HakenMoto: {
        created: true;
        modified: false;
      };
    };
    parameters: registerHakenMoto.ParamsDefinition;
    rid: 'ri.action.register-haken-moto';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-haken-moto';

    signatures: registerHakenMoto.Signatures;
  };
  apiName: 'registerHakenMoto';
  type: 'action';
  unsanitizedApiName: 'register-haken-moto';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerHakenMoto: registerHakenMoto = {
  apiName: 'registerHakenMoto',
  type: 'action',
  unsanitizedApiName: 'register-haken-moto',
  osdkMetadata: $osdkMetadata,
};
