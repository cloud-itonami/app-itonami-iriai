<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-iriai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-iriai-v1`
- **Display Name**: Iriai Lifeline Commons
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `iriaiLifelineCommonsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `iriaiLifelineCommonsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LifelineAsset` (PK: `entityId`) — A physical or logical lifeline asset (hikari, mizuho, kama, tsuushin) held as commons property under iriai membership rights.
- `IriaiMember` (PK: `entityId`) — A registered member of the iriai commons holding 入会権 (right of use) over the shared lifeline resources.
- `CommonsFundingProposal` (PK: `entityId`) — A proposal for funding commons operations, subject to governance vote under 1 SBT = 1 vote rule.
- `GovernanceDecision` (PK: `entityId`) — A binding governance decision made by iriai members under the 1 SBT = 1 vote charter rule.
- `MaintenanceVerdict` (PK: `entityId`) — A maintenance verdict issued for a lifeline asset, determining repair, replacement, or decommission status.
- `LifelineCoverageMap` (PK: `entityId`) — A geographic mapping of lifeline coverage zones and their service status across the commons territory.
