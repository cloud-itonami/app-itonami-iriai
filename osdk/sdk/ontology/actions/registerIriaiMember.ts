import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIriaiMember {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sbtAddress: {
      displayName: 'SbtAddress';
      multiplicity: false;
      nullable: false;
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
   * Register a new member into the commons with their SBT address and membership tier.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly joinedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly membershipTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly sbtAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new member into the commons with their SBT address and membership tier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIriaiMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIriaiMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new member into the commons with their SBT address and membership tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} joinedAt
 * @param {ActionParam.PrimitiveType<"string">} [membershipTier]
 * @param {ActionParam.PrimitiveType<"string">} sbtAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIriaiMember extends ActionDefinition<registerIriaiMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIriaiMember';
    description: 'Register a new member into the commons with their SBT address and membership tier.';
    displayName: 'Register Iriai Member';
    modifiedEntities: {
      IriaiMember: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIriaiMember.ParamsDefinition;
    rid: 'ri.action.register-iriai-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-iriai-member';

    signatures: registerIriaiMember.Signatures;
  };
  apiName: 'registerIriaiMember';
  type: 'action';
  unsanitizedApiName: 'register-iriai-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIriaiMember: registerIriaiMember = {
  apiName: 'registerIriaiMember',
  type: 'action',
  unsanitizedApiName: 'register-iriai-member',
  osdkMetadata: $osdkMetadata,
};
