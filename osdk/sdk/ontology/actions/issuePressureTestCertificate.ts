import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issuePressureTestCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateNumber: {
      displayName: 'CertificateNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certifyingAuthority: {
      displayName: 'CertifyingAuthority';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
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
    validityExpiryDate: {
      displayName: 'ValidityExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Finalizes and issues a pressure-test-certificate for a unit that has passed all manufacturing, conformity and testing stages.
   */
  export interface Params {
    readonly certificateNumber: ActionParam.PrimitiveType<'string'>;

    readonly certifyingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validityExpiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and issues a pressure-test-certificate for a unit that has passed all manufacturing, conformity and testing stages.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issuePressureTestCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issuePressureTestCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and issues a pressure-test-certificate for a unit that has passed all manufacturing, conformity and testing stages.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateNumber
 * @param {ActionParam.PrimitiveType<"string">} certifyingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [validityExpiryDate]
 */
export interface issuePressureTestCertificate extends ActionDefinition<issuePressureTestCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issuePressureTestCertificate';
    description: 'Finalizes and issues a pressure-test-certificate for a unit that has passed all manufacturing, conformity and testing stages.';
    displayName: 'Issue Pressure Test Certificate';
    modifiedEntities: {
      PressureTestCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issuePressureTestCertificate.ParamsDefinition;
    rid: 'ri.action.issue-pressure-test-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-pressure-test-certificate';

    signatures: issuePressureTestCertificate.Signatures;
  };
  apiName: 'issuePressureTestCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-pressure-test-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issuePressureTestCertificate: issuePressureTestCertificate = {
  apiName: 'issuePressureTestCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-pressure-test-certificate',
  osdkMetadata: $osdkMetadata,
};
