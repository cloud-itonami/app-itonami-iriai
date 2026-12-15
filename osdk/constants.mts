export const REPO_FULL_NAME = "cloud-itonami/app-itonami-iriai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-iriai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iriailifelinecommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIriai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iriai Lifeline Commons Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the iriai (入会) commons-assessment actor that models four lifelines (electricity, water, gas, telecom) as collectively-held rights of use under 1 SBT = 1 vote governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iriai-lifeline-commons-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LifelineAsset": "entityId",
  "CommonsFundingProposal": "entityId",
  "GovernanceDecision": "entityId",
  "MaintenanceVerdict": "entityId",
  "LifelineCoverageMap": "entityId",
  "IriaiMember": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-asset-inspection": {
    "objectType": "LifelineAsset",
    "primaryKey": "entityId"
  },
  "submit-funding-proposal": {
    "objectType": "CommonsFundingProposal",
    "primaryKey": "entityId"
  },
  "cast-governance-vote": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "issue-maintenance-verdict": {
    "objectType": "MaintenanceVerdict",
    "primaryKey": "entityId"
  },
  "register-iriai-member": {
    "objectType": "IriaiMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
