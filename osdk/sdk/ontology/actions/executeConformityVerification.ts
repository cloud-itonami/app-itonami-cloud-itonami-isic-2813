import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeConformityVerification {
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
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nonConformityCount: {
      displayName: 'NonConformityCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    verificationStandard: {
      displayName: 'VerificationStandard';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Initiates and records a per-jurisdiction design-rules and conformity assessment against ASME BPVC or PED requirements for a unit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly nonConformityCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStandard: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records a per-jurisdiction design-rules and conformity assessment against ASME BPVC or PED requirements for a unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeConformityVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeConformityVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and records a per-jurisdiction design-rules and conformity assessment against ASME BPVC or PED requirements for a unit.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassed]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"integer">} [nonConformityCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStandard
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationTimestamp
 */
export interface executeConformityVerification extends ActionDefinition<executeConformityVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeConformityVerification';
    description: 'Initiates and records a per-jurisdiction design-rules and conformity assessment against ASME BPVC or PED requirements for a unit.';
    displayName: 'Execute Conformity Verification';
    modifiedEntities: {
      ConformityVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: executeConformityVerification.ParamsDefinition;
    rid: 'ri.action.execute-conformity-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-conformity-verification';

    signatures: executeConformityVerification.Signatures;
  };
  apiName: 'executeConformityVerification';
  type: 'action';
  unsanitizedApiName: 'execute-conformity-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeConformityVerification: executeConformityVerification = {
  apiName: 'executeConformityVerification',
  type: 'action',
  unsanitizedApiName: 'execute-conformity-verification',
  osdkMetadata: $osdkMetadata,
};
