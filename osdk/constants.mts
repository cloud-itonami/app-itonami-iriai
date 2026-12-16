export const REPO_FULL_NAME = "cloud-itonami/app-itonami-iriai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-iriai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iriailifelinecommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIriai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iriai Lifeline Commons" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the iriai (入会) commons-assessment actor managing four lifelines (electricity, water, gas, telecom) as collectively-held rights of use under 1 SBT = 1 vote governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "iriaiLifelineCommonsToRepositoryAnchor",
    "fromObject": "LifelineAsset",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "iriaiLifelineCommonsToCanonicalParent",
    "fromObject": "LifelineAsset",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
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
  "IriaiMember": "entityId",
  "CommonsFundingProposal": "entityId",
  "GovernanceDecision": "entityId",
  "MaintenanceVerdict": "entityId",
  "LifelineCoverageMap": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-iriai-member": {
    "objectType": "IriaiMember",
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
  "record-asset-inspection": {
    "objectType": "LifelineAsset",
    "primaryKey": "entityId"
  },
  "issue-maintenance-verdict": {
    "objectType": "MaintenanceVerdict",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
