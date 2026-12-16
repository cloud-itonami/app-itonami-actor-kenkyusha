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

export const objAcademicDiscipline = defineObject({
  apiName: "AcademicDiscipline",
  displayName: "Academic Discipline",
  pluralDisplayName: "Academic Disciplines",
  description: "A registered public academic discipline tracked by the kenkyusha actor for frontier detection and hypothesis grounding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disciplineName: str(),
    disciplineCode: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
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

export const objActorRun = defineObject({
  apiName: "ActorRun",
  displayName: "Actor Run",
  pluralDisplayName: "Actor Runs",
  description: "A single governed execution of the kenkyusha knowledge actor, tracking lifecycle from start through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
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

export const objResearchFrontier = defineObject({
  apiName: "ResearchFrontier",
  displayName: "Research Frontier",
  pluralDisplayName: "Research Frontiers",
  description: "A detected emerging research frontier identified by the kenkyusha actor across academic disciplines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frontierTitle: str(),
    confidenceScore: dbl(),
    detectedAt: ts(),
    disciplineScope: str(),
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

export const objHypothesis = defineObject({
  apiName: "Hypothesis",
  displayName: "Hypothesis",
  pluralDisplayName: "Hypothesises",
  description: "A proposed research hypothesis generated by the kenkyusha actor from a detected frontier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hypothesisStatement: str(),
    proposedAt: ts(),
    testableFlag: bool(),
    evidenceCount: int(),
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

export const objCitationEvidence = defineObject({
  apiName: "CitationEvidence",
  displayName: "Citation Evidence",
  pluralDisplayName: "Citation Evidences",
  description: "A citation-grounded evidence item gathered by the actor to support or challenge a hypothesis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDoi: str(),
    citationCount: int(),
    retrievedAt: ts(),
    relevanceScore: dbl(),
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

export const objMeshTrigger = defineObject({
  apiName: "MeshTrigger",
  displayName: "Mesh Trigger",
  pluralDisplayName: "Mesh Triggers",
  description: "A KOTOBA Mesh trigger event that initiates or routes work to the kenkyusha actor on the KSE.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topicPath: str(),
    triggerTimestamp: ts(),
    payloadDigest: str(),
    dispatchedFlag: bool(),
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

export const linkFrontierDiscipline = defineLink({
  apiName: "frontierDiscipline",
  one: {
    object: objResearchFrontier,
    metadata: {
      apiName: "frontierRecords",
      displayName: "frontierRecords",
      pluralDisplayName: "frontierRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcademicDiscipline,
    metadata: {
      apiName: "disciplineRecord",
      displayName: "disciplineRecord",
      pluralDisplayName: "disciplineRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHypothesisFrontier = defineLink({
  apiName: "hypothesisFrontier",
  one: {
    object: objHypothesis,
    metadata: {
      apiName: "hypothesisRecords",
      displayName: "hypothesisRecords",
      pluralDisplayName: "hypothesisRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchFrontier,
    metadata: {
      apiName: "frontierRecord",
      displayName: "frontierRecord",
      pluralDisplayName: "frontierRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceHypothesis = defineLink({
  apiName: "evidenceHypothesis",
  one: {
    object: objCitationEvidence,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHypothesis,
    metadata: {
      apiName: "hypothesisRecord",
      displayName: "hypothesisRecord",
      pluralDisplayName: "hypothesisRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunFrontier = defineLink({
  apiName: "runFrontier",
  one: {
    object: objActorRun,
    metadata: {
      apiName: "runRecords",
      displayName: "runRecords",
      pluralDisplayName: "runRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchFrontier,
    metadata: {
      apiName: "frontierRecordRef4",
      displayName: "frontierRecordRef4",
      pluralDisplayName: "frontierRecordRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggerRun = defineLink({
  apiName: "triggerRun",
  one: {
    object: objMeshTrigger,
    metadata: {
      apiName: "triggerRecords",
      displayName: "triggerRecords",
      pluralDisplayName: "triggerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorRun,
    metadata: {
      apiName: "runRecord",
      displayName: "runRecord",
      pluralDisplayName: "runRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "actorKenkyushaResearchFrontierToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "actorKenkyushaResearchFrontierGovernedRecords",
      displayName: "actorKenkyushaResearchFrontierGovernedRecords",
      pluralDisplayName: "actorKenkyushaResearchFrontierGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcademicDiscipline,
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
  apiName: "actorKenkyushaResearchFrontierToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "actorKenkyushaResearchFrontierDomainItems",
      displayName: "actorKenkyushaResearchFrontierDomainItems",
      pluralDisplayName: "actorKenkyushaResearchFrontierDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcademicDiscipline,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAcademicDiscipline = defineCreateObjectAction({
  objectType: objAcademicDiscipline,
  apiName: "register-academic-discipline",
  displayName: "Register Academic Discipline",
  description: "Registers a new academic discipline for frontier scanning by the kenkyusha actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disciplineName: reqStr(),
    disciplineCode: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartActorRun = defineCreateObjectAction({
  objectType: objActorRun,
  apiName: "start-actor-run",
  displayName: "Start Actor Run",
  description: "Initiates a new governed execution of the kenkyusha knowledge actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectResearchFrontier = defineCreateObjectAction({
  objectType: objResearchFrontier,
  apiName: "detect-research-frontier",
  displayName: "Detect Research Frontier",
  description: "Identifies and records a new emerging research frontier from citation and publication signals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frontierTitle: reqStr(),
    confidenceScore: reqDbl(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeHypothesis = defineCreateObjectAction({
  objectType: objHypothesis,
  apiName: "propose-hypothesis",
  displayName: "Propose Hypothesis",
  description: "Generates and records a testable research hypothesis linked to a detected frontier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hypothesisStatement: reqStr(),
    proposedAt: reqTs(),
    testableFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGatherCitationEvidence = defineCreateObjectAction({
  objectType: objCitationEvidence,
  apiName: "gather-citation-evidence",
  displayName: "Gather Citation Evidence",
  description: "Retrieves and records citation-grounded evidence supporting or challenging a hypothesis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceDoi: reqStr(),
    citationCount: reqInt(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteActorRun = defineCreateObjectAction({
  objectType: objActorRun,
  apiName: "complete-actor-run",
  displayName: "Complete Actor Run",
  description: "Marks an actor run as completed and records the final validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
