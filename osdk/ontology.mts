import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2813 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objUnitIntakeRecord = defineObject({
  apiName: "UnitIntakeRecord",
  displayName: "Unit Intake Record",
  pluralDisplayName: "Unit Intake Records",
  description: "A manufactured pump, compressor, tap or valve unit received at the plant for downstream pressure-equipment processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitSerialNumber: str(),
    productCategory: str(),
    designPressureBar: dbl(),
    intakeTimestamp: ts(),
    isConformityVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformityVerification = defineObject({
  apiName: "ConformityVerification",
  displayName: "Conformity Verification",
  pluralDisplayName: "Conformity Verifications",
  description: "Per-jurisdiction design-rules and conformity assessment record verifying a unit against ASME BPVC or PED requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    verificationStandard: str(),
    verificationTimestamp: ts(),
    isPassed: bool(),
    nonConformityCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPressureTestScreening = defineObject({
  apiName: "PressureTestScreening",
  displayName: "Pressure Test Screening",
  pluralDisplayName: "Pressure Test Screenings",
  description: "Hydrostatic or pneumatic pressure-test screening record for a manufactured unit prior to dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testMethod: str(),
    testPressureBar: dbl(),
    holdDurationSeconds: int(),
    screeningTimestamp: ts(),
    isLeakFree: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotDispatchOrder = defineObject({
  apiName: "RobotDispatchOrder",
  displayName: "Robot Dispatch Order",
  pluralDisplayName: "Robot Dispatch Orders",
  description: "Robot unit-dispatch order coordinating automated handling and transport of a manufactured unit within the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotStationId: str(),
    dispatchTimestamp: ts(),
    destinationZone: str(),
    isCompleted: bool(),
    cycleTimeSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPressureTestCertificate = defineObject({
  apiName: "PressureTestCertificate",
  displayName: "Pressure Test Certificate",
  pluralDisplayName: "Pressure Test Certificates",
  description: "Finalized pressure-test-certificate record issued upon successful completion of all manufacturing and testing stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuanceTimestamp: ts(),
    certifyingAuthority: str(),
    isRevoked: bool(),
    validityExpiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit-ledger entry recording a governance event in the pressure-equipment manufacturing pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    actorId: str(),
    eventTimestamp: ts(),
    isImmutable: bool(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitIntakeHasConformityVerification = defineLink({
  apiName: "unitIntakeHasConformityVerification",
  one: {
    object: objUnitIntakeRecord,
    metadata: {
      apiName: "conformityVerifications",
      displayName: "conformityVerifications",
      pluralDisplayName: "conformityVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConformityVerification,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConformityVerificationTriggersPressureTestScreen = defineLink({
  apiName: "conformityVerificationTriggersPressureTestScreen",
  one: {
    object: objConformityVerification,
    metadata: {
      apiName: "pressureTestScreenings",
      displayName: "pressureTestScreenings",
      pluralDisplayName: "pressureTestScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressureTestScreening,
    metadata: {
      apiName: "conformityVerification",
      displayName: "conformityVerification",
      pluralDisplayName: "conformityVerification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPressureTestScreeningDispatchesRobotOrder = defineLink({
  apiName: "pressureTestScreeningDispatchesRobotOrder",
  one: {
    object: objPressureTestScreening,
    metadata: {
      apiName: "robotDispatchOrders",
      displayName: "robotDispatchOrders",
      pluralDisplayName: "robotDispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotDispatchOrder,
    metadata: {
      apiName: "pressureTestScreening",
      displayName: "pressureTestScreening",
      pluralDisplayName: "pressureTestScreening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotDispatchOrderYieldsCertificate = defineLink({
  apiName: "robotDispatchOrderYieldsCertificate",
  one: {
    object: objRobotDispatchOrder,
    metadata: {
      apiName: "pressureTestCertificates",
      displayName: "pressureTestCertificates",
      pluralDisplayName: "pressureTestCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressureTestCertificate,
    metadata: {
      apiName: "robotDispatchOrder",
      displayName: "robotDispatchOrder",
      pluralDisplayName: "robotDispatchOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitIntakeRecordedInAuditLedger = defineLink({
  apiName: "unitIntakeRecordedInAuditLedger",
  one: {
    object: objUnitIntakeRecord,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "unitIntakeRecord",
      displayName: "unitIntakeRecord",
      pluralDisplayName: "unitIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterUnitIntake = defineCreateObjectAction({
  objectType: objUnitIntakeRecord,
  apiName: "register-unit-intake",
  displayName: "Register Unit Intake",
  description: "Registers a newly manufactured pump, compressor, tap or valve unit into the plant intake pipeline for downstream processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitSerialNumber: reqStr(),
    productCategory: reqStr(),
    designPressureBar: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteConformityVerification = defineCreateObjectAction({
  objectType: objConformityVerification,
  apiName: "execute-conformity-verification",
  displayName: "Execute Conformity Verification",
  description: "Initiates and records a per-jurisdiction design-rules and conformity assessment against ASME BPVC or PED requirements for a unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    verificationStandard: reqStr(),
    verificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductPressureTestScreening = defineCreateObjectAction({
  objectType: objPressureTestScreening,
  apiName: "conduct-pressure-test-screening",
  displayName: "Conduct Pressure Test Screening",
  description: "Triggers and logs a hydrostatic or pneumatic pressure-test screening for a conformity-verified unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testMethod: reqStr(),
    testPressureBar: reqDbl(),
    holdDurationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotUnit = defineCreateObjectAction({
  objectType: objRobotDispatchOrder,
  apiName: "dispatch-robot-unit",
  displayName: "Dispatch Robot Unit",
  description: "Issues a robot unit-dispatch order to coordinate automated handling and transport of a screened unit within the plant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotStationId: reqStr(),
    dispatchTimestamp: reqTs(),
    destinationZone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssuePressureTestCertificate = defineCreateObjectAction({
  objectType: objPressureTestCertificate,
  apiName: "issue-pressure-test-certificate",
  displayName: "Issue Pressure Test Certificate",
  description: "Finalizes and issues a pressure-test-certificate for a unit that has passed all manufacturing, conformity and testing stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuanceTimestamp: reqTs(),
    certifyingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable governance event to the audit ledger for traceability across the manufacturing pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
