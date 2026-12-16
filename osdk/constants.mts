export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ses" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ses-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sesankenjokyo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSes" as const;
export const ONTOLOGY_DISPLAY_NAME = "SES Anken & Jokyo Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the SES engineer-placement pipeline: ingests offers from email, extracts 案件 (anken), tracks 状況 (jokyo) through a state machine, and manages engineer proposals and 案件元 (anken source) recor" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sesAnkenJokyoToRepositoryAnchor",
    "fromObject": "Anken",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sesAnkenJokyoToCanonicalParent",
    "fromObject": "Anken",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/ses-anken-jokyo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Anken": "entityId",
  "Engineer": "entityId",
  "EngineerProposal": "entityId",
  "HakenMoto": "entityId",
  "IngestedEmail": "entityId",
  "JokyoRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "extract-anken-from-email": {
    "objectType": "Anken",
    "primaryKey": "entityId"
  },
  "register-haken-moto": {
    "objectType": "HakenMoto",
    "primaryKey": "entityId"
  },
  "submit-engineer-proposal": {
    "objectType": "EngineerProposal",
    "primaryKey": "entityId"
  },
  "transition-anken-jokyo": {
    "objectType": "JokyoRecord",
    "primaryKey": "entityId"
  },
  "close-anken": {
    "objectType": "Anken",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
