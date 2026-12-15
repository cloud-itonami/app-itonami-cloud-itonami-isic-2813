export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2813" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-281-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pressureequipmentmanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2813" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pressure Equipment Manufacture Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2813 pump/compressor/valve manufacturing covering unit intake, ASME BPVC/PED conformity verification, hydrostatic and pneumatic pressure-test screening, robot unit-dispatch, an" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pressure-equipment-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "UnitIntakeRecord": "entityId",
  "ConformityVerification": "entityId",
  "PressureTestScreening": "entityId",
  "RobotDispatchOrder": "entityId",
  "PressureTestCertificate": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-unit-intake": {
    "objectType": "UnitIntakeRecord",
    "primaryKey": "entityId"
  },
  "execute-conformity-verification": {
    "objectType": "ConformityVerification",
    "primaryKey": "entityId"
  },
  "conduct-pressure-test-screening": {
    "objectType": "PressureTestScreening",
    "primaryKey": "entityId"
  },
  "dispatch-robot-unit": {
    "objectType": "RobotDispatchOrder",
    "primaryKey": "entityId"
  },
  "issue-pressure-test-certificate": {
    "objectType": "PressureTestCertificate",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
