import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAnken = defineObject({
  apiName: "Anken",
  displayName: "案件 (Placement Offer)",
  pluralDisplayName: "案件 (Placement Offer)s",
  description: "An extracted SES placement offer representing a specific engineer engagement opportunity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ankenTitle: str(),
    ankenJokyoState: str(),
    monthlyBudget: dbl(),
    isRequired: bool(),
    extractedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineer = defineObject({
  apiName: "Engineer",
  displayName: "エンジニア (Engineer)",
  pluralDisplayName: "エンジニア (Engineer)s",
  description: "An engineer available for SES placement, with skills and availability tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engineerName: str(),
    primarySkillSet: str(),
    yearsOfExperience: int(),
    isAvailable: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineerProposal = defineObject({
  apiName: "EngineerProposal",
  displayName: "提案書 (Proposal)",
  pluralDisplayName: "提案書 (Proposal)s",
  description: "A proposal linking a specific engineer to a specific placement offer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalSummary: str(),
    proposedRate: dbl(),
    isApproved: bool(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHakenMoto = defineObject({
  apiName: "HakenMoto",
  displayName: "案件元 (Placement Source)",
  pluralDisplayName: "案件元 (Placement Source)s",
  description: "The originating organization or channel from which a placement offer was received.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceType: str(),
    isActive: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestedEmail = defineObject({
  apiName: "IngestedEmail",
  displayName: "受信箱メール (Ingested Email)",
  pluralDisplayName: "受信箱メール (Ingested Email)s",
  description: "A raw email ingested into the pipeline as a potential source of placement offers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    senderAddress: str(),
    subjectLine: str(),
    isProcessed: bool(),
    receivedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJokyoRecord = defineObject({
  apiName: "JokyoRecord",
  displayName: "状況記録 (Status Record)",
  pluralDisplayName: "状況記録 (Status Record)s",
  description: "A timestamped record of a state transition in the placement lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    previousState: str(),
    currentState: str(),
    transitionReason: str(),
    transitionedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAnkenHasProposal = defineLink({
  apiName: "ankenHasProposal",
  one: {
    object: objAnken,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineerProposal,
    metadata: {
      apiName: "parentAnken",
      displayName: "parentAnken",
      pluralDisplayName: "parentAnken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalForEngineer = defineLink({
  apiName: "proposalForEngineer",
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
      apiName: "parentProposal",
      displayName: "parentProposal",
      pluralDisplayName: "parentProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnkenFromSource = defineLink({
  apiName: "ankenFromSource",
  one: {
    object: objAnken,
    metadata: {
      apiName: "sourceAnken",
      displayName: "sourceAnken",
      pluralDisplayName: "sourceAnken",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHakenMoto,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEmailYieldsAnken = defineLink({
  apiName: "emailYieldsAnken",
  one: {
    object: objIngestedEmail,
    metadata: {
      apiName: "extractedAnken",
      displayName: "extractedAnken",
      pluralDisplayName: "extractedAnken",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnken,
    metadata: {
      apiName: "sourceEmail",
      displayName: "sourceEmail",
      pluralDisplayName: "sourceEmail",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnkenHasJokyo = defineLink({
  apiName: "ankenHasJokyo",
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
      apiName: "parentAnken",
      displayName: "parentAnken",
      pluralDisplayName: "parentAnken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sesAnkenJokyoToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sesAnkenJokyoGovernedRecords",
      displayName: "sesAnkenJokyoGovernedRecords",
      pluralDisplayName: "sesAnkenJokyoGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnken,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sesAnkenJokyoToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sesAnkenJokyoDomainItems",
      displayName: "sesAnkenJokyoDomainItems",
      pluralDisplayName: "sesAnkenJokyoDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnken,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionExtractAnkenFromEmail = defineCreateObjectAction({
  objectType: objAnken,
  apiName: "extract-anken-from-email",
  displayName: "Extract Anken from Email",
  description: "Uses LLM extraction to parse a placement offer from an ingested email and create an Anken object.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ankenTitle: reqStr(),
    ankenJokyoState: reqStr(),
    monthlyBudget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterHakenMoto = defineCreateObjectAction({
  objectType: objHakenMoto,
  apiName: "register-haken-moto",
  displayName: "Register HakenMoto",
  description: "Registers a new placement source (案件元) into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceType: reqStr(),
    isActive: reqBool(),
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
  displayName: "Submit Engineer Proposal",
  description: "Creates a proposal linking an engineer to a specific placement offer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalSummary: reqStr(),
    proposedRate: reqDbl(),
    isApproved: reqBool(),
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
  displayName: "Transition Anken Jokyo",
  description: "Records a state transition for a placement offer's 状況 lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    previousState: reqStr(),
    currentState: reqStr(),
    transitionReason: reqStr(),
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
  displayName: "Close Anken",
  description: "Marks a placement offer as closed (filled or cancelled).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ankenTitle: reqStr(),
    ankenJokyoState: reqStr(),
    monthlyBudget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
