import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductPressureTestScreening {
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
    holdDurationSeconds: {
      displayName: 'HoldDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isLeakFree: {
      displayName: 'IsLeakFree';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    testMethod: {
      displayName: 'TestMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testPressureBar: {
      displayName: 'TestPressureBar';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Triggers and logs a hydrostatic or pneumatic pressure-test screening for a conformity-verified unit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdDurationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly isLeakFree?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testMethod: ActionParam.PrimitiveType<'string'>;

    readonly testPressureBar: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers and logs a hydrostatic or pneumatic pressure-test screening for a conformity-verified unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductPressureTestScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductPressureTestScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers and logs a hydrostatic or pneumatic pressure-test screening for a conformity-verified unit.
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
 * @param {ActionParam.PrimitiveType<"integer">} holdDurationSeconds
 * @param {ActionParam.PrimitiveType<"boolean">} [isLeakFree]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} testMethod
 * @param {ActionParam.PrimitiveType<"double">} testPressureBar
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductPressureTestScreening extends ActionDefinition<conductPressureTestScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductPressureTestScreening';
    description: 'Triggers and logs a hydrostatic or pneumatic pressure-test screening for a conformity-verified unit.';
    displayName: 'Conduct Pressure Test Screening';
    modifiedEntities: {
      PressureTestScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductPressureTestScreening.ParamsDefinition;
    rid: 'ri.action.conduct-pressure-test-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-pressure-test-screening';

    signatures: conductPressureTestScreening.Signatures;
  };
  apiName: 'conductPressureTestScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-pressure-test-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductPressureTestScreening: conductPressureTestScreening = {
  apiName: 'conductPressureTestScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-pressure-test-screening',
  osdkMetadata: $osdkMetadata,
};
