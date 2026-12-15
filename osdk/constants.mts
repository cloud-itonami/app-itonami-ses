export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ses" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ses-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sesengineerplacement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSes" as const;
export const ONTOLOGY_DISPLAY_NAME = "SES 案件・状況管理" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the SES (システムエンジニアリングサービス) engineer-placement pipeline: ingesting 案件 (anken) from email, extracting with LLM, tracking 状況 (jokyo) through a state machine, and serving via XRPC/MCP." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ses-engineer-placement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Anken": "ankenId",
  "Engineer": "engineerId",
  "HakenMoto": "hakenMotoId",
  "JokyoRecord": "jokyoRecordId",
  "IngestedEmail": "ingestedEmailId",
  "EngineerProposal": "proposalId"
} as const;
export const ACTION_BINDINGS = {
  "register-haken-moto": {
    "objectType": "HakenMoto",
    "primaryKey": "hakenMotoId"
  },
  "extract-anken-from-email": {
    "objectType": "Anken",
    "primaryKey": "ankenId"
  },
  "transition-anken-jokyo": {
    "objectType": "JokyoRecord",
    "primaryKey": "jokyoRecordId"
  },
  "submit-engineer-proposal": {
    "objectType": "EngineerProposal",
    "primaryKey": "proposalId"
  },
  "close-anken": {
    "objectType": "Anken",
    "primaryKey": "ankenId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
