<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ses — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ses-v1`
- **Display Name**: SES Anken & Jokyo Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sesAnkenJokyoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sesAnkenJokyoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Anken` (PK: `entityId`) — An extracted SES placement offer representing a specific engineer engagement opportunity.
- `Engineer` (PK: `entityId`) — An engineer available for SES placement, with skills and availability tracking.
- `EngineerProposal` (PK: `entityId`) — A proposal linking a specific engineer to a specific placement offer.
- `HakenMoto` (PK: `entityId`) — The originating organization or channel from which a placement offer was received.
- `IngestedEmail` (PK: `entityId`) — A raw email ingested into the pipeline as a potential source of placement offers.
- `JokyoRecord` (PK: `entityId`) — A timestamped record of a state transition in the placement lifecycle.
