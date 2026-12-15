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
  description: "Common governed interface for cloud-itonami/app-itonami-iriai under ADR-2608130100 and ADR-0093.",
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

export const objLifelineAsset = defineObject({
  apiName: "LifelineAsset",
  displayName: "Lifeline Asset",
  pluralDisplayName: "Lifeline Assets",
  description: "A physical or logical lifeline resource (hikari, mizuho, kamado, noroshi) held as commons property.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lifelineType: str(),
    conditionScore: dbl(),
    lastInspection: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommonsFundingProposal = defineObject({
  apiName: "CommonsFundingProposal",
  displayName: "Commons Funding Proposal",
  pluralDisplayName: "Commons Funding Proposals",
  description: "A proposal for funding allocation to maintain or improve a lifeline under the commons model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestedAmount: dbl(),
    purpose: str(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A binding decision made under 1 SBT = 1 vote governance for the commons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    votesFor: int(),
    votesAgainst: int(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceVerdict = defineObject({
  apiName: "MaintenanceVerdict",
  displayName: "Maintenance Verdict",
  pluralDisplayName: "Maintenance Verdicts",
  description: "An assessment verdict on whether a lifeline asset requires maintenance intervention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdict: str(),
    urgencyLevel: int(),
    assessedAt: ts(),
    requiresFunding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLifelineCoverageMap = defineObject({
  apiName: "LifelineCoverageMap",
  displayName: "Lifeline Coverage Map",
  pluralDisplayName: "Lifeline Coverage Maps",
  description: "A geographic or population coverage map showing which areas are served by which lifelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageRegion: str(),
    populationServed: int(),
    coverageRatio: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIriaiMember = defineObject({
  apiName: "IriaiMember",
  displayName: "Iriai Member (入会員)",
  pluralDisplayName: "Iriai Member (入会員)s",
  description: "A member holding iriai rights of use over the commons lifelines, identified by SBT.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sbtAddress: str(),
    joinedAt: ts(),
    isActive: bool(),
    membershipTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssetHasMaintenanceVerdict = defineLink({
  apiName: "assetHasMaintenanceVerdict",
  one: {
    object: objLifelineAsset,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceVerdict,
    metadata: {
      apiName: "asset",
      displayName: "asset",
      pluralDisplayName: "asset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictTriggersFunding = defineLink({
  apiName: "verdictTriggersFunding",
  one: {
    object: objMaintenanceVerdict,
    metadata: {
      apiName: "fundingProposals",
      displayName: "fundingProposals",
      pluralDisplayName: "fundingProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonsFundingProposal,
    metadata: {
      apiName: "triggeringVerdict",
      displayName: "triggeringVerdict",
      pluralDisplayName: "triggeringVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalGovernedByDecision = defineLink({
  apiName: "proposalGovernedByDecision",
  one: {
    object: objCommonsFundingProposal,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedProposal",
      displayName: "governedProposal",
      pluralDisplayName: "governedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberVotesOnDecision = defineLink({
  apiName: "memberVotesOnDecision",
  one: {
    object: objIriaiMember,
    metadata: {
      apiName: "castVotes",
      displayName: "castVotes",
      pluralDisplayName: "castVotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssetCoveredByMap = defineLink({
  apiName: "assetCoveredByMap",
  one: {
    object: objLifelineAsset,
    metadata: {
      apiName: "coverageMaps",
      displayName: "coverageMaps",
      pluralDisplayName: "coverageMaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLifelineCoverageMap,
    metadata: {
      apiName: "coveredAsset",
      displayName: "coveredAsset",
      pluralDisplayName: "coveredAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordAssetInspection = defineCreateObjectAction({
  objectType: objLifelineAsset,
  apiName: "record-asset-inspection",
  displayName: "Record Asset Inspection",
  description: "Record a new condition inspection for a lifeline asset, updating conditionScore and lastInspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lifelineType: reqStr(),
    conditionScore: reqDbl(),
    lastInspection: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFundingProposal = defineCreateObjectAction({
  objectType: objCommonsFundingProposal,
  apiName: "submit-funding-proposal",
  displayName: "Submit Funding Proposal",
  description: "Submit a new funding proposal for lifeline maintenance or improvement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestedAmount: reqDbl(),
    purpose: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCastGovernanceVote = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "cast-governance-vote",
  displayName: "Cast Governance Vote",
  description: "Record a member's vote (for/against) on a governance decision under 1 SBT = 1 vote.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    votesFor: reqInt(),
    votesAgainst: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMaintenanceVerdict = defineCreateObjectAction({
  objectType: objMaintenanceVerdict,
  apiName: "issue-maintenance-verdict",
  displayName: "Issue Maintenance Verdict",
  description: "Issue a maintenance verdict for a lifeline asset based on condition assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdict: reqStr(),
    urgencyLevel: reqInt(),
    assessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIriaiMember = defineCreateObjectAction({
  objectType: objIriaiMember,
  apiName: "register-iriai-member",
  displayName: "Register Iriai Member",
  description: "Register a new member into the commons with their SBT address and membership tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sbtAddress: reqStr(),
    joinedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
