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
  description: "Common governed interface for cloud-itonami/app-itonami-ses under ADR-2608130100 and ADR-0093.",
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

export const objAnken = defineObject({
  apiName: "Anken",
  displayName: "案件",
  pluralDisplayName: "案件s",
  description: "An open placement (案件) extracted from an incoming email by the LLM pipeline. Each 案件 represents a specific engineer-placement opportunity offered by a 派遣元.",
  primaryKeyPropertyApiName: "ankenId",
  titlePropertyApiName: "ankenId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ankenId: str(),
    ankenTitle: str(),
    ankenDescription: str(),
    ankenBudget: dbl(),
    ankenStatus: str(),
    ankenReceivedAt: ts(),
    ankenUpdatedAt: ts(),
    ingestedEmailId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineer = defineObject({
  apiName: "Engineer",
  displayName: "エンジニア",
  pluralDisplayName: "エンジニアs",
  description: "An individual engineer available for placement, tracked by the SES practice. Engineers are matched against 案件 during the 提案 phase.",
  primaryKeyPropertyApiName: "engineerId",
  titlePropertyApiName: "engineerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    engineerId: str(),
    engineerName: str(),
    engineerSkillLevel: int(),
    engineerPrimaryStack: str(),
    engineerAvailability: bool(),
    engineerRegisteredAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHakenMoto = defineObject({
  apiName: "HakenMoto",
  displayName: "派遣元",
  pluralDisplayName: "派遣元s",
  description: "The originating company or entity that sends placement offers (案件) into the SES pipeline, typically via email.",
  primaryKeyPropertyApiName: "hakenMotoId",
  titlePropertyApiName: "hakenMotoId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hakenMotoId: str(),
    hakenMotoName: str(),
    hakenMotoEmail: str(),
    hakenMotoIsActive: bool(),
    hakenMotoRegisteredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJokyoRecord = defineObject({
  apiName: "JokyoRecord",
  displayName: "状況記録",
  pluralDisplayName: "状況記録s",
  description: "A single state-transition record in the 状況 (placement status) state machine for a given 案件. Tracks progression through states like 新規 → 提案中 → 成約/失注.",
  primaryKeyPropertyApiName: "jokyoRecordId",
  titlePropertyApiName: "jokyoRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jokyoRecordId: str(),
    jokyoFromState: str(),
    jokyoToState: str(),
    jokyoReason: str(),
    jokyoTransitionedAt: ts(),
    jokyoIsTerminal: bool(),
    ankenId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestedEmail = defineObject({
  apiName: "IngestedEmail",
  displayName: "受信箱メール",
  pluralDisplayName: "受信箱メールs",
  description: "A raw email ingested into the SES pipeline. The LLM extracts 案件 from each email and links them to the originating 派遣元.",
  primaryKeyPropertyApiName: "ingestedEmailId",
  titlePropertyApiName: "ingestedEmailId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ingestedEmailId: str(),
    ingestedEmailSubject: str(),
    ingestedEmailFrom: str(),
    ingestedEmailReceivedAt: ts(),
    ingestedEmailProcessed: bool(),
    ingestedEmailExtractionConfidence: dbl(),
    hakenMotoId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineerProposal = defineObject({
  apiName: "EngineerProposal",
  displayName: "提案",
  pluralDisplayName: "提案s",
  description: "A proposal linking a specific engineer to a 案件 during the 提案中 phase. Tracks whether the proposal was accepted or rejected.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposalRate: dbl(),
    proposalStatus: str(),
    proposalSubmittedAt: ts(),
    proposalIsAccepted: bool(),
    ankenId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAnkenHasJokyoRecord = defineLink({
  apiName: "ankenHasJokyoRecord",
  one: {
    object: objAnken,
    metadata: {
      apiName: "jokyoRecords",
      displayName: "jokyoRecords",
      pluralDisplayName: "jokyoRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJokyoRecord,
    metadata: {
      apiName: "anken",
      displayName: "anken",
      pluralDisplayName: "anken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ankenId",
});

export const linkAnkenHasEngineerProposal = defineLink({
  apiName: "ankenHasEngineerProposal",
  one: {
    object: objAnken,
    metadata: {
      apiName: "engineerProposals",
      displayName: "engineerProposals",
      pluralDisplayName: "engineerProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineerProposal,
    metadata: {
      apiName: "anken",
      displayName: "anken",
      pluralDisplayName: "anken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ankenId",
});

export const linkEngineerProposalTargetsEngineer = defineLink({
  apiName: "engineerProposalTargetsEngineer",
  one: {
    object: objEngineerProposal,
    metadata: {
      apiName: "engineerProposals",
      displayName: "engineerProposals",
      pluralDisplayName: "engineerProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineer,
    metadata: {
      apiName: "engineer",
      displayName: "engineer",
      pluralDisplayName: "engineer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkHakenMotoSentIngestedEmail = defineLink({
  apiName: "hakenMotoSentIngestedEmail",
  one: {
    object: objHakenMoto,
    metadata: {
      apiName: "ingestedEmails",
      displayName: "ingestedEmails",
      pluralDisplayName: "ingestedEmails",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIngestedEmail,
    metadata: {
      apiName: "hakenMoto",
      displayName: "hakenMoto",
      pluralDisplayName: "hakenMoto",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hakenMotoId",
});

export const linkIngestedEmailYieldsAnken = defineLink({
  apiName: "ingestedEmailYieldsAnken",
  one: {
    object: objIngestedEmail,
    metadata: {
      apiName: "anken",
      displayName: "anken",
      pluralDisplayName: "anken",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnken,
    metadata: {
      apiName: "ingestedEmails",
      displayName: "ingestedEmails",
      pluralDisplayName: "ingestedEmails",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ingestedEmailId",
});

export const actionRegisterHakenMoto = defineCreateObjectAction({
  objectType: objHakenMoto,
  apiName: "register-haken-moto",
  displayName: "派遣元登録",
  description: "Register a new 派遣元 (dispatching entity) into the SES pipeline so its emails can be ingested and 案件 extracted.",
  status: "active",
  parameterConfiguration: {
    hakenMotoId: reqStr(),
    hakenMotoName: reqStr(),
    hakenMotoEmail: reqStr(),
    hakenMotoIsActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractAnkenFromEmail = defineCreateObjectAction({
  objectType: objAnken,
  apiName: "extract-anken-from-email",
  displayName: "案件抽出",
  description: "Trigger LLM extraction of a 案件 from an ingested email, creating a new Anken object linked to the source IngestedEmail.",
  status: "active",
  parameterConfiguration: {
    ankenId: reqStr(),
    ankenTitle: reqStr(),
    ankenDescription: reqStr(),
    ankenBudget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionAnkenJokyo = defineCreateObjectAction({
  objectType: objJokyoRecord,
  apiName: "transition-anken-jokyo",
  displayName: "状況遷移",
  description: "Record a state-machine transition for a 案件's 状況, advancing it through states like 新規 → 提案中 → 成約.",
  status: "active",
  parameterConfiguration: {
    jokyoRecordId: reqStr(),
    jokyoFromState: reqStr(),
    jokyoToState: reqStr(),
    jokyoReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEngineerProposal = defineCreateObjectAction({
  objectType: objEngineerProposal,
  apiName: "submit-engineer-proposal",
  displayName: "エンジニア提案",
  description: "Submit a proposal linking a specific engineer to a 案件 during the 提案中 phase.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalRate: reqDbl(),
    proposalStatus: reqStr(),
    proposalSubmittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseAnken = defineCreateObjectAction({
  objectType: objAnken,
  apiName: "close-anken",
  displayName: "案件クローズ",
  description: "Mark a 案件 as closed (成約 or 失注), setting its terminal state and preventing further 状況 transitions.",
  status: "active",
  parameterConfiguration: {
    ankenId: reqStr(),
    ankenTitle: reqStr(),
    ankenDescription: reqStr(),
    ankenBudget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
