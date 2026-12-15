import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitFundingProposal {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    purpose: {
      displayName: 'Purpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedAmount: {
      displayName: 'RequestedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Submit a new funding proposal for lifeline maintenance or improvement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly purpose: ActionParam.PrimitiveType<'string'>;

    readonly requestedAmount: ActionParam.PrimitiveType<'double'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new funding proposal for lifeline maintenance or improvement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitFundingProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitFundingProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new funding proposal for lifeline maintenance or improvement.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} purpose
 * @param {ActionParam.PrimitiveType<"double">} requestedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitFundingProposal extends ActionDefinition<submitFundingProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFundingProposal';
    description: 'Submit a new funding proposal for lifeline maintenance or improvement.';
    displayName: 'Submit Funding Proposal';
    modifiedEntities: {
      CommonsFundingProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitFundingProposal.ParamsDefinition;
    rid: 'ri.action.submit-funding-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-funding-proposal';

    signatures: submitFundingProposal.Signatures;
  };
  apiName: 'submitFundingProposal';
  type: 'action';
  unsanitizedApiName: 'submit-funding-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitFundingProposal: submitFundingProposal = {
  apiName: 'submitFundingProposal',
  type: 'action',
  unsanitizedApiName: 'submit-funding-proposal',
  osdkMetadata: $osdkMetadata,
};
