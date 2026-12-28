// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/continuum.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the continuum service.
 */
export class ContinuumActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "continuum";

	/** [Write] continuum:AssociateCollector */
	static readonly AssociateCollector = "continuum:AssociateCollector";
	/** [Write] continuum:BatchDeletePentests */
	static readonly BatchDeletePentests = "continuum:BatchDeletePentests";
	/** [Read] continuum:BatchGetPentestFindings */
	static readonly BatchGetPentestFindings = "continuum:BatchGetPentestFindings";
	/** [Read] continuum:BatchGetPentestJobContentMetadata */
	static readonly BatchGetPentestJobContentMetadata =
		"continuum:BatchGetPentestJobContentMetadata";
	/** [Read] continuum:BatchGetPentestJobTasks */
	static readonly BatchGetPentestJobTasks = "continuum:BatchGetPentestJobTasks";
	/** [Read] continuum:BatchGetPentestJobs */
	static readonly BatchGetPentestJobs = "continuum:BatchGetPentestJobs";
	/** [Read] continuum:BatchGetPentestLoginValidationRuns */
	static readonly BatchGetPentestLoginValidationRuns =
		"continuum:BatchGetPentestLoginValidationRuns";
	/** [Read] continuum:BatchGetPentestThreatModelRuns */
	static readonly BatchGetPentestThreatModelRuns =
		"continuum:BatchGetPentestThreatModelRuns";
	/** [Read] continuum:BatchGetPentestThreats */
	static readonly BatchGetPentestThreats = "continuum:BatchGetPentestThreats";
	/** [Read] continuum:BatchGetPentests */
	static readonly BatchGetPentests = "continuum:BatchGetPentests";
	/** [Read] continuum:BatchGetTargetDomains */
	static readonly BatchGetTargetDomains = "continuum:BatchGetTargetDomains";
	/** [Write] continuum:CreateCodeFinding */
	static readonly CreateCodeFinding = "continuum:CreateCodeFinding";
	/** [Write] continuum:CreateCodeScan */
	static readonly CreateCodeScan = "continuum:CreateCodeScan";
	/** [Write] continuum:CreateCollector */
	static readonly CreateCollector = "continuum:CreateCollector";
	/** [Write] continuum:CreateEnvironment */
	static readonly CreateEnvironment = "continuum:CreateEnvironment";
	/** [Write] continuum:CreateIntegration */
	static readonly CreateIntegration = "continuum:CreateIntegration";
	/** [Write] continuum:CreatePackageDecision */
	static readonly CreatePackageDecision = "continuum:CreatePackageDecision";
	/** [Write] continuum:CreatePentest */
	static readonly CreatePentest = "continuum:CreatePentest";
	/** [Write] continuum:CreatePrivateConnection */
	static readonly CreatePrivateConnection = "continuum:CreatePrivateConnection";
	/** [Write] continuum:CreateSupplyChainPolicy */
	static readonly CreateSupplyChainPolicy = "continuum:CreateSupplyChainPolicy";
	/** [Write] continuum:CreateSupplyChainPolicyException */
	static readonly CreateSupplyChainPolicyException =
		"continuum:CreateSupplyChainPolicyException";
	/** [Write] continuum:CreateTargetDomain */
	static readonly CreateTargetDomain = "continuum:CreateTargetDomain";
	/** [Write] continuum:DeleteCollector */
	static readonly DeleteCollector = "continuum:DeleteCollector";
	/** [Write] continuum:DeleteEnvironment */
	static readonly DeleteEnvironment = "continuum:DeleteEnvironment";
	/** [Write] continuum:DeleteIntegration */
	static readonly DeleteIntegration = "continuum:DeleteIntegration";
	/** [Write] continuum:DeletePrivateConnection */
	static readonly DeletePrivateConnection = "continuum:DeletePrivateConnection";
	/** [Write] continuum:DeleteSupplyChainPolicy */
	static readonly DeleteSupplyChainPolicy = "continuum:DeleteSupplyChainPolicy";
	/** [Write] continuum:DeleteSupplyChainPolicyException */
	static readonly DeleteSupplyChainPolicyException =
		"continuum:DeleteSupplyChainPolicyException";
	/** [Write] continuum:DeleteTargetDomain */
	static readonly DeleteTargetDomain = "continuum:DeleteTargetDomain";
	/** [Write] continuum:DisassociateCollector */
	static readonly DisassociateCollector = "continuum:DisassociateCollector";
	/** [Read] continuum:GetCodeFinding */
	static readonly actionGetCodeFinding = "continuum:GetCodeFinding";
	/** [Read] continuum:GetCodeIssue */
	static readonly actionGetCodeIssue = "continuum:GetCodeIssue";
	/** [Read] continuum:GetCodeIssueArtifact */
	static readonly actionGetCodeIssueArtifact = "continuum:GetCodeIssueArtifact";
	/** [Read] continuum:GetCodeScan */
	static readonly actionGetCodeScan = "continuum:GetCodeScan";
	/** [Read] continuum:GetCollector */
	static readonly actionGetCollector = "continuum:GetCollector";
	/** [Read] continuum:GetCollectorDataAccessAuthorization */
	static readonly actionGetCollectorDataAccessAuthorization =
		"continuum:GetCollectorDataAccessAuthorization";
	/** [Read] continuum:GetEnvironment */
	static readonly actionGetEnvironment = "continuum:GetEnvironment";
	/** [Read] continuum:GetIntegration */
	static readonly actionGetIntegration = "continuum:GetIntegration";
	/** [Read] continuum:GetPackageDecision */
	static readonly actionGetPackageDecision = "continuum:GetPackageDecision";
	/** [Read] continuum:GetPentestEstimate */
	static readonly actionGetPentestEstimate = "continuum:GetPentestEstimate";
	/** [Read] continuum:GetPrivateConnection */
	static readonly actionGetPrivateConnection = "continuum:GetPrivateConnection";
	/** [Read] continuum:GetProviderRegistrationManifest */
	static readonly actionGetProviderRegistrationManifest =
		"continuum:GetProviderRegistrationManifest";
	/** [Read] continuum:GetResourcePolicy */
	static readonly actionGetResourcePolicy = "continuum:GetResourcePolicy";
	/** [Read] continuum:GetSupplyChainManagedPolicy */
	static readonly actionGetSupplyChainManagedPolicy =
		"continuum:GetSupplyChainManagedPolicy";
	/** [Read] continuum:GetSupplyChainPolicy */
	static readonly actionGetSupplyChainPolicy = "continuum:GetSupplyChainPolicy";
	/** [Read] continuum:GetSupplyChainPolicyException */
	static readonly actionGetSupplyChainPolicyException =
		"continuum:GetSupplyChainPolicyException";
	/** [Read] continuum:GetVulnerability */
	static readonly actionGetVulnerability = "continuum:GetVulnerability";
	/** [List] continuum:ListAssociatedCollectors */
	static readonly ListAssociatedCollectors =
		"continuum:ListAssociatedCollectors";
	/** [List] continuum:ListAssociatedEnvironments */
	static readonly ListAssociatedEnvironments =
		"continuum:ListAssociatedEnvironments";
	/** [List] continuum:ListCodeFindings */
	static readonly ListCodeFindings = "continuum:ListCodeFindings";
	/** [List] continuum:ListCodeIssueArtifacts */
	static readonly ListCodeIssueArtifacts = "continuum:ListCodeIssueArtifacts";
	/** [List] continuum:ListCodeIssues */
	static readonly ListCodeIssues = "continuum:ListCodeIssues";
	/** [List] continuum:ListCodeScans */
	static readonly ListCodeScans = "continuum:ListCodeScans";
	/** [List] continuum:ListCollectors */
	static readonly ListCollectors = "continuum:ListCollectors";
	/** [Read] continuum:ListDecisionEvidence */
	static readonly ListDecisionEvidence = "continuum:ListDecisionEvidence";
	/** [List] continuum:ListEnvironments */
	static readonly ListEnvironments = "continuum:ListEnvironments";
	/** [List] continuum:ListIntegrations */
	static readonly ListIntegrations = "continuum:ListIntegrations";
	/** [Read] continuum:ListPackageDecisions */
	static readonly ListPackageDecisions = "continuum:ListPackageDecisions";
	/** [List] continuum:ListPentestActorMessages */
	static readonly ListPentestActorMessages =
		"continuum:ListPentestActorMessages";
	/** [List] continuum:ListPentestDiscoveredDomains */
	static readonly ListPentestDiscoveredDomains =
		"continuum:ListPentestDiscoveredDomains";
	/** [List] continuum:ListPentestDiscoveredEndpoints */
	static readonly ListPentestDiscoveredEndpoints =
		"continuum:ListPentestDiscoveredEndpoints";
	/** [List] continuum:ListPentestFindings */
	static readonly ListPentestFindings = "continuum:ListPentestFindings";
	/** [List] continuum:ListPentestIntegratedResources */
	static readonly ListPentestIntegratedResources =
		"continuum:ListPentestIntegratedResources";
	/** [List] continuum:ListPentestJobTasks */
	static readonly ListPentestJobTasks = "continuum:ListPentestJobTasks";
	/** [List] continuum:ListPentestJobs */
	static readonly ListPentestJobs = "continuum:ListPentestJobs";
	/** [List] continuum:ListPentestResourcesFromIntegration */
	static readonly ListPentestResourcesFromIntegration =
		"continuum:ListPentestResourcesFromIntegration";
	/** [List] continuum:ListPentestThreatModelRuns */
	static readonly ListPentestThreatModelRuns =
		"continuum:ListPentestThreatModelRuns";
	/** [List] continuum:ListPentestThreats */
	static readonly ListPentestThreats = "continuum:ListPentestThreats";
	/** [List] continuum:ListPentests */
	static readonly ListPentests = "continuum:ListPentests";
	/** [List] continuum:ListPrivateConnections */
	static readonly ListPrivateConnections = "continuum:ListPrivateConnections";
	/** [List] continuum:ListSupplyChainPolicies */
	static readonly ListSupplyChainPolicies = "continuum:ListSupplyChainPolicies";
	/** [List] continuum:ListSupplyChainPolicyExceptions */
	static readonly ListSupplyChainPolicyExceptions =
		"continuum:ListSupplyChainPolicyExceptions";
	/** [Read] continuum:ListTagsForResource */
	static readonly ListTagsForResource = "continuum:ListTagsForResource";
	/** [List] continuum:ListTargetDomains */
	static readonly ListTargetDomains = "continuum:ListTargetDomains";
	/** [Write] continuum:PutResourcePolicy */
	static readonly PutResourcePolicy = "continuum:PutResourcePolicy";
	/** [Write] continuum:ResumePentestJob */
	static readonly ResumePentestJob = "continuum:ResumePentestJob";
	/** [Write] continuum:StartIntegrationAuthorization */
	static readonly StartIntegrationAuthorization =
		"continuum:StartIntegrationAuthorization";
	/** [Write] continuum:StartPentestCodeRemediation */
	static readonly StartPentestCodeRemediation =
		"continuum:StartPentestCodeRemediation";
	/** [Write] continuum:StartPentestEstimationRun */
	static readonly StartPentestEstimationRun =
		"continuum:StartPentestEstimationRun";
	/** [Write] continuum:StartPentestJob */
	static readonly StartPentestJob = "continuum:StartPentestJob";
	/** [Write] continuum:StartPentestLoginValidationRun */
	static readonly StartPentestLoginValidationRun =
		"continuum:StartPentestLoginValidationRun";
	/** [Write] continuum:StartPentestThreatModelRun */
	static readonly StartPentestThreatModelRun =
		"continuum:StartPentestThreatModelRun";
	/** [Write] continuum:StopPentestEstimationRun */
	static readonly StopPentestEstimationRun =
		"continuum:StopPentestEstimationRun";
	/** [Write] continuum:StopPentestJob */
	static readonly StopPentestJob = "continuum:StopPentestJob";
	/** [Write] continuum:StopPentestThreatModelRun */
	static readonly StopPentestThreatModelRun =
		"continuum:StopPentestThreatModelRun";
	/** [Tagging] continuum:TagResource */
	static readonly TagResource = "continuum:TagResource";
	/** [Tagging] continuum:UntagResource */
	static readonly UntagResource = "continuum:UntagResource";
	/** [Write] continuum:UpdateCollector */
	static readonly UpdateCollector = "continuum:UpdateCollector";
	/** [Write] continuum:UpdateEnvironment */
	static readonly UpdateEnvironment = "continuum:UpdateEnvironment";
	/** [Write] continuum:UpdateIntegration */
	static readonly UpdateIntegration = "continuum:UpdateIntegration";
	/** [Write] continuum:UpdatePentest */
	static readonly UpdatePentest = "continuum:UpdatePentest";
	/** [Write] continuum:UpdatePentestDiscoveredDomains */
	static readonly UpdatePentestDiscoveredDomains =
		"continuum:UpdatePentestDiscoveredDomains";
	/** [Write] continuum:UpdatePentestFinding */
	static readonly UpdatePentestFinding = "continuum:UpdatePentestFinding";
	/** [Write] continuum:UpdatePentestIntegratedResources */
	static readonly UpdatePentestIntegratedResources =
		"continuum:UpdatePentestIntegratedResources";
	/** [Write] continuum:UpdatePrivateConnectionCertificate */
	static readonly UpdatePrivateConnectionCertificate =
		"continuum:UpdatePrivateConnectionCertificate";
	/** [Write] continuum:UpdateSupplyChainPolicy */
	static readonly UpdateSupplyChainPolicy = "continuum:UpdateSupplyChainPolicy";
	/** [Write] continuum:UpdateSupplyChainPolicyException */
	static readonly UpdateSupplyChainPolicyException =
		"continuum:UpdateSupplyChainPolicyException";
	/** [Write] continuum:UpdateTargetDomain */
	static readonly UpdateTargetDomain = "continuum:UpdateTargetDomain";
	/** [Write] continuum:VerifyTargetDomain */
	static readonly VerifyTargetDomain = "continuum:VerifyTargetDomain";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		ContinuumActions.BatchGetPentestFindings,
		ContinuumActions.BatchGetPentestJobContentMetadata,
		ContinuumActions.BatchGetPentestJobTasks,
		ContinuumActions.BatchGetPentestJobs,
		ContinuumActions.BatchGetPentestLoginValidationRuns,
		ContinuumActions.BatchGetPentestThreatModelRuns,
		ContinuumActions.BatchGetPentestThreats,
		ContinuumActions.BatchGetPentests,
		ContinuumActions.BatchGetTargetDomains,
		ContinuumActions.actionGetCodeFinding,
		ContinuumActions.actionGetCodeIssue,
		ContinuumActions.actionGetCodeIssueArtifact,
		ContinuumActions.actionGetCodeScan,
		ContinuumActions.actionGetCollector,
		ContinuumActions.actionGetCollectorDataAccessAuthorization,
		ContinuumActions.actionGetEnvironment,
		ContinuumActions.actionGetIntegration,
		ContinuumActions.actionGetPackageDecision,
		ContinuumActions.actionGetPentestEstimate,
		ContinuumActions.actionGetPrivateConnection,
		ContinuumActions.actionGetProviderRegistrationManifest,
		ContinuumActions.actionGetResourcePolicy,
		ContinuumActions.actionGetSupplyChainManagedPolicy,
		ContinuumActions.actionGetSupplyChainPolicy,
		ContinuumActions.actionGetSupplyChainPolicyException,
		ContinuumActions.actionGetVulnerability,
		ContinuumActions.ListDecisionEvidence,
		ContinuumActions.ListPackageDecisions,
		ContinuumActions.ListTagsForResource,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		ContinuumActions.AssociateCollector,
		ContinuumActions.BatchDeletePentests,
		ContinuumActions.CreateCodeFinding,
		ContinuumActions.CreateCodeScan,
		ContinuumActions.CreateCollector,
		ContinuumActions.CreateEnvironment,
		ContinuumActions.CreateIntegration,
		ContinuumActions.CreatePackageDecision,
		ContinuumActions.CreatePentest,
		ContinuumActions.CreatePrivateConnection,
		ContinuumActions.CreateSupplyChainPolicy,
		ContinuumActions.CreateSupplyChainPolicyException,
		ContinuumActions.CreateTargetDomain,
		ContinuumActions.DeleteCollector,
		ContinuumActions.DeleteEnvironment,
		ContinuumActions.DeleteIntegration,
		ContinuumActions.DeletePrivateConnection,
		ContinuumActions.DeleteSupplyChainPolicy,
		ContinuumActions.DeleteSupplyChainPolicyException,
		ContinuumActions.DeleteTargetDomain,
		ContinuumActions.DisassociateCollector,
		ContinuumActions.PutResourcePolicy,
		ContinuumActions.ResumePentestJob,
		ContinuumActions.StartIntegrationAuthorization,
		ContinuumActions.StartPentestCodeRemediation,
		ContinuumActions.StartPentestEstimationRun,
		ContinuumActions.StartPentestJob,
		ContinuumActions.StartPentestLoginValidationRun,
		ContinuumActions.StartPentestThreatModelRun,
		ContinuumActions.StopPentestEstimationRun,
		ContinuumActions.StopPentestJob,
		ContinuumActions.StopPentestThreatModelRun,
		ContinuumActions.UpdateCollector,
		ContinuumActions.UpdateEnvironment,
		ContinuumActions.UpdateIntegration,
		ContinuumActions.UpdatePentest,
		ContinuumActions.UpdatePentestDiscoveredDomains,
		ContinuumActions.UpdatePentestFinding,
		ContinuumActions.UpdatePentestIntegratedResources,
		ContinuumActions.UpdatePrivateConnectionCertificate,
		ContinuumActions.UpdateSupplyChainPolicy,
		ContinuumActions.UpdateSupplyChainPolicyException,
		ContinuumActions.UpdateTargetDomain,
		ContinuumActions.VerifyTargetDomain,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		ContinuumActions.ListAssociatedCollectors,
		ContinuumActions.ListAssociatedEnvironments,
		ContinuumActions.ListCodeFindings,
		ContinuumActions.ListCodeIssueArtifacts,
		ContinuumActions.ListCodeIssues,
		ContinuumActions.ListCodeScans,
		ContinuumActions.ListCollectors,
		ContinuumActions.ListEnvironments,
		ContinuumActions.ListIntegrations,
		ContinuumActions.ListPentestActorMessages,
		ContinuumActions.ListPentestDiscoveredDomains,
		ContinuumActions.ListPentestDiscoveredEndpoints,
		ContinuumActions.ListPentestFindings,
		ContinuumActions.ListPentestIntegratedResources,
		ContinuumActions.ListPentestJobTasks,
		ContinuumActions.ListPentestJobs,
		ContinuumActions.ListPentestResourcesFromIntegration,
		ContinuumActions.ListPentestThreatModelRuns,
		ContinuumActions.ListPentestThreats,
		ContinuumActions.ListPentests,
		ContinuumActions.ListPrivateConnections,
		ContinuumActions.ListSupplyChainPolicies,
		ContinuumActions.ListSupplyChainPolicyExceptions,
		ContinuumActions.ListTargetDomains,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		ContinuumActions.TagResource,
		ContinuumActions.UntagResource,
	];
}

/**
 * Properties for building a code-findings ARN.
 */
export interface ContinuumCodeFindingsArnProps {
	/** The EnvironmentId component of the ARN. */
	readonly environmentId: string;
	/** The FindingId component of the ARN. */
	readonly findingId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a code-findings ARN.
 */
export interface ContinuumCodeFindingsArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The EnvironmentId component. */
	readonly environmentId: string;
	/** The FindingId component. */
	readonly findingId: string;
}

/**
 * Properties for building a code-issues ARN.
 */
export interface ContinuumCodeIssuesArnProps {
	/** The EnvironmentId component of the ARN. */
	readonly environmentId: string;
	/** The IssueId component of the ARN. */
	readonly issueId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a code-issues ARN.
 */
export interface ContinuumCodeIssuesArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The EnvironmentId component. */
	readonly environmentId: string;
	/** The IssueId component. */
	readonly issueId: string;
}

/**
 * Properties for building a code-scans ARN.
 */
export interface ContinuumCodeScansArnProps {
	/** The EnvironmentId component of the ARN. */
	readonly environmentId: string;
	/** The ScanRunId component of the ARN. */
	readonly scanRunId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a code-scans ARN.
 */
export interface ContinuumCodeScansArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The EnvironmentId component. */
	readonly environmentId: string;
	/** The ScanRunId component. */
	readonly scanRunId: string;
}

/**
 * Properties for building a collectors ARN.
 */
export interface ContinuumCollectorsArnProps {
	/** The CollectorId component of the ARN. */
	readonly collectorId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a collectors ARN.
 */
export interface ContinuumCollectorsArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CollectorId component. */
	readonly collectorId: string;
}

/**
 * Properties for building a environments ARN.
 */
export interface ContinuumEnvironmentsArnProps {
	/** The EnvironmentId component of the ARN. */
	readonly environmentId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a environments ARN.
 */
export interface ContinuumEnvironmentsArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The EnvironmentId component. */
	readonly environmentId: string;
}

/**
 * Properties for building a integrations ARN.
 */
export interface ContinuumIntegrationsArnProps {
	/** The IntegrationId component of the ARN. */
	readonly integrationId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a integrations ARN.
 */
export interface ContinuumIntegrationsArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The IntegrationId component. */
	readonly integrationId: string;
}

/**
 * Properties for building a private-connections ARN.
 */
export interface ContinuumPrivateConnectionsArnProps {
	/** The PrivateConnectionId component of the ARN. */
	readonly privateConnectionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a private-connections ARN.
 */
export interface ContinuumPrivateConnectionsArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The PrivateConnectionId component. */
	readonly privateConnectionId: string;
}

/**
 * Properties for building a supply-chain-managed-policy ARN.
 */
export interface ContinuumSupplyChainManagedPolicyArnProps {
	/** The ManagedPolicyId component of the ARN. */
	readonly managedPolicyId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a supply-chain-managed-policy ARN.
 */
export interface ContinuumSupplyChainManagedPolicyArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ManagedPolicyId component. */
	readonly managedPolicyId: string;
}

/**
 * Properties for building a supply-chain-policy ARN.
 */
export interface ContinuumSupplyChainPolicyArnProps {
	/** The PolicyId component of the ARN. */
	readonly policyId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a supply-chain-policy ARN.
 */
export interface ContinuumSupplyChainPolicyArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The PolicyId component. */
	readonly policyId: string;
}

/**
 * Properties for building a supply-chain-policy-exception ARN.
 */
export interface ContinuumSupplyChainPolicyExceptionArnProps {
	/** The PolicyExceptionId component of the ARN. */
	readonly policyExceptionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a supply-chain-policy-exception ARN.
 */
export interface ContinuumSupplyChainPolicyExceptionArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The PolicyExceptionId component. */
	readonly policyExceptionId: string;
}

/**
 * Properties for building a target-domain ARN.
 */
export interface ContinuumTargetDomainArnProps {
	/** The TargetDomainId component of the ARN. */
	readonly targetDomainId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a target-domain ARN.
 */
export interface ContinuumTargetDomainArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The TargetDomainId component. */
	readonly targetDomainId: string;
}

const CodeFindingsArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):environments\/(?<environmentId>[^:/?]+)\/code-findings\/(?<findingId>[^:/?]+)$/;
const CodeIssuesArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):environments\/(?<environmentId>[^:/?]+)\/code-issues\/(?<issueId>[^:/?]+)$/;
const CodeScansArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):environments\/(?<environmentId>[^:/?]+)\/code-scans\/(?<scanRunId>[^:/?]+)$/;
const CollectorsArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):collectors\/(?<collectorId>[^:/?]+)$/;
const EnvironmentsArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):environments\/(?<environmentId>[^:/?]+)$/;
const IntegrationsArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):integrations\/(?<integrationId>[^:/?]+)$/;
const PrivateConnectionsArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):private-connections\/(?<privateConnectionId>[^:/?]+)$/;
const SupplyChainManagedPolicyArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):supply-chain-managed-policy\/(?<managedPolicyId>[^:/?]+)$/;
const SupplyChainPolicyArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):supply-chain-policy\/(?<policyId>[^:/?]+)$/;
const SupplyChainPolicyExceptionArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):supply-chain-policy-exception\/(?<policyExceptionId>[^:/?]+)$/;
const TargetDomainArnRegex =
	/^arn:(?<partition>[^:]+):continuum:(?<region>[^:]*):(?<account>[^:]*):target-domain\/(?<targetDomainId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for continuum resources.
 */
export class ContinuumResources {
	/**
	 * Builds an ARN for the code-findings resource.
	 */
	static codeFindings(props: ContinuumCodeFindingsArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:environments/${props.environmentId}/code-findings/${props.findingId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the code-findings resource.
	 */
	static isValidCodeFindingsArn(arn: string): boolean {
		return CodeFindingsArnRegex.test(arn);
	}

	/**
	 * Parses a code-findings ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCodeFindingsArn(arn: string): ContinuumCodeFindingsArnComponents {
		const match = CodeFindingsArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid code-findings ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			environmentId: match.groups!.environmentId,
			findingId: match.groups!.findingId,
		};
	}

	/**
	 * Builds an ARN for the code-issues resource.
	 */
	static codeIssues(props: ContinuumCodeIssuesArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:environments/${props.environmentId}/code-issues/${props.issueId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the code-issues resource.
	 */
	static isValidCodeIssuesArn(arn: string): boolean {
		return CodeIssuesArnRegex.test(arn);
	}

	/**
	 * Parses a code-issues ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCodeIssuesArn(arn: string): ContinuumCodeIssuesArnComponents {
		const match = CodeIssuesArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid code-issues ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			environmentId: match.groups!.environmentId,
			issueId: match.groups!.issueId,
		};
	}

	/**
	 * Builds an ARN for the code-scans resource.
	 */
	static codeScans(props: ContinuumCodeScansArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:environments/${props.environmentId}/code-scans/${props.scanRunId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the code-scans resource.
	 */
	static isValidCodeScansArn(arn: string): boolean {
		return CodeScansArnRegex.test(arn);
	}

	/**
	 * Parses a code-scans ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCodeScansArn(arn: string): ContinuumCodeScansArnComponents {
		const match = CodeScansArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid code-scans ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			environmentId: match.groups!.environmentId,
			scanRunId: match.groups!.scanRunId,
		};
	}

	/**
	 * Builds an ARN for the collectors resource.
	 */
	static collectors(props: ContinuumCollectorsArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:collectors/${props.collectorId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the collectors resource.
	 */
	static isValidCollectorsArn(arn: string): boolean {
		return CollectorsArnRegex.test(arn);
	}

	/**
	 * Parses a collectors ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCollectorsArn(arn: string): ContinuumCollectorsArnComponents {
		const match = CollectorsArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid collectors ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			collectorId: match.groups!.collectorId,
		};
	}

	/**
	 * Builds an ARN for the environments resource.
	 */
	static environments(props: ContinuumEnvironmentsArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:environments/${props.environmentId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the environments resource.
	 */
	static isValidEnvironmentsArn(arn: string): boolean {
		return EnvironmentsArnRegex.test(arn);
	}

	/**
	 * Parses a environments ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseEnvironmentsArn(arn: string): ContinuumEnvironmentsArnComponents {
		const match = EnvironmentsArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid environments ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			environmentId: match.groups!.environmentId,
		};
	}

	/**
	 * Builds an ARN for the integrations resource.
	 */
	static integrations(props: ContinuumIntegrationsArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:integrations/${props.integrationId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the integrations resource.
	 */
	static isValidIntegrationsArn(arn: string): boolean {
		return IntegrationsArnRegex.test(arn);
	}

	/**
	 * Parses a integrations ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseIntegrationsArn(arn: string): ContinuumIntegrationsArnComponents {
		const match = IntegrationsArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid integrations ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			integrationId: match.groups!.integrationId,
		};
	}

	/**
	 * Builds an ARN for the private-connections resource.
	 */
	static privateConnections(
		props: ContinuumPrivateConnectionsArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:private-connections/${props.privateConnectionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the private-connections resource.
	 */
	static isValidPrivateConnectionsArn(arn: string): boolean {
		return PrivateConnectionsArnRegex.test(arn);
	}

	/**
	 * Parses a private-connections ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parsePrivateConnectionsArn(
		arn: string,
	): ContinuumPrivateConnectionsArnComponents {
		const match = PrivateConnectionsArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid private-connections ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			privateConnectionId: match.groups!.privateConnectionId,
		};
	}

	/**
	 * Builds an ARN for the supply-chain-managed-policy resource.
	 */
	static supplyChainManagedPolicy(
		props: ContinuumSupplyChainManagedPolicyArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:supply-chain-managed-policy/${props.managedPolicyId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the supply-chain-managed-policy resource.
	 */
	static isValidSupplyChainManagedPolicyArn(arn: string): boolean {
		return SupplyChainManagedPolicyArnRegex.test(arn);
	}

	/**
	 * Parses a supply-chain-managed-policy ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseSupplyChainManagedPolicyArn(
		arn: string,
	): ContinuumSupplyChainManagedPolicyArnComponents {
		const match = SupplyChainManagedPolicyArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid supply-chain-managed-policy ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			managedPolicyId: match.groups!.managedPolicyId,
		};
	}

	/**
	 * Builds an ARN for the supply-chain-policy resource.
	 */
	static supplyChainPolicy(props: ContinuumSupplyChainPolicyArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:supply-chain-policy/${props.policyId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the supply-chain-policy resource.
	 */
	static isValidSupplyChainPolicyArn(arn: string): boolean {
		return SupplyChainPolicyArnRegex.test(arn);
	}

	/**
	 * Parses a supply-chain-policy ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseSupplyChainPolicyArn(
		arn: string,
	): ContinuumSupplyChainPolicyArnComponents {
		const match = SupplyChainPolicyArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid supply-chain-policy ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			policyId: match.groups!.policyId,
		};
	}

	/**
	 * Builds an ARN for the supply-chain-policy-exception resource.
	 */
	static supplyChainPolicyException(
		props: ContinuumSupplyChainPolicyExceptionArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:supply-chain-policy-exception/${props.policyExceptionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the supply-chain-policy-exception resource.
	 */
	static isValidSupplyChainPolicyExceptionArn(arn: string): boolean {
		return SupplyChainPolicyExceptionArnRegex.test(arn);
	}

	/**
	 * Parses a supply-chain-policy-exception ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseSupplyChainPolicyExceptionArn(
		arn: string,
	): ContinuumSupplyChainPolicyExceptionArnComponents {
		const match = SupplyChainPolicyExceptionArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid supply-chain-policy-exception ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			policyExceptionId: match.groups!.policyExceptionId,
		};
	}

	/**
	 * Builds an ARN for the target-domain resource.
	 */
	static targetDomain(props: ContinuumTargetDomainArnProps): string {
		return `arn:${props.partition ?? "aws"}:continuum:${props.region ?? "*"}:${props.account ?? "*"}:target-domain/${props.targetDomainId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the target-domain resource.
	 */
	static isValidTargetDomainArn(arn: string): boolean {
		return TargetDomainArnRegex.test(arn);
	}

	/**
	 * Parses a target-domain ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseTargetDomainArn(arn: string): ContinuumTargetDomainArnComponents {
		const match = TargetDomainArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid target-domain ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			targetDomainId: match.groups!.targetDomainId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for continuum.
 */
export class ContinuumOperations {
	/** IAM actions required for the AssociateCollector API call. */
	static readonly AssociateCollector: string[] = [
		"continuum:AssociateCollector",
		"iam:PassRole",
	];
	/** IAM actions required for the BatchDeletePentests API call. */
	static readonly BatchDeletePentests: string[] = [
		"continuum:BatchDeletePentests",
	];
	/** IAM actions required for the BatchGetPentestFindings API call. */
	static readonly BatchGetPentestFindings: string[] = [
		"continuum:BatchGetPentestFindings",
	];
	/** IAM actions required for the BatchGetPentestJobTasks API call. */
	static readonly BatchGetPentestJobTasks: string[] = [
		"continuum:BatchGetPentestJobTasks",
	];
	/** IAM actions required for the BatchGetPentestJobs API call. */
	static readonly BatchGetPentestJobs: string[] = [
		"continuum:BatchGetPentestJobs",
	];
	/** IAM actions required for the BatchGetPentestThreatModelRuns API call. */
	static readonly BatchGetPentestThreatModelRuns: string[] = [
		"continuum:BatchGetPentestThreatModelRuns",
	];
	/** IAM actions required for the BatchGetPentestThreats API call. */
	static readonly BatchGetPentestThreats: string[] = [
		"continuum:BatchGetPentestThreats",
	];
	/** IAM actions required for the BatchGetPentests API call. */
	static readonly BatchGetPentests: string[] = ["continuum:BatchGetPentests"];
	/** IAM actions required for the BatchGetTargetDomains API call. */
	static readonly BatchGetTargetDomains: string[] = [
		"continuum:BatchGetTargetDomains",
	];
	/** IAM actions required for the CreateCodeFinding API call. */
	static readonly CreateCodeFinding: string[] = ["continuum:CreateCodeFinding"];
	/** IAM actions required for the CreateCodeScan API call. */
	static readonly CreateCodeScan: string[] = ["continuum:CreateCodeScan"];
	/** IAM actions required for the CreateCollector API call. */
	static readonly CreateCollector: string[] = [
		"continuum:CreateCollector",
		"iam:PassRole",
		"continuum:TagResource",
	];
	/** IAM actions required for the CreateEnvironment API call. */
	static readonly CreateEnvironment: string[] = [
		"continuum:CreateEnvironment",
		"iam:PassRole",
		"continuum:TagResource",
	];
	/** IAM actions required for the CreateIntegration API call. */
	static readonly CreateIntegration: string[] = [
		"continuum:CreateIntegration",
		"iam:PassRole",
		"continuum:TagResource",
	];
	/** IAM actions required for the CreatePackageDecision API call. */
	static readonly CreatePackageDecision: string[] = [];
	/** IAM actions required for the CreatePentest API call. */
	static readonly CreatePentest: string[] = ["continuum:CreatePentest"];
	/** IAM actions required for the CreateSupplyChainPolicy API call. */
	static readonly CreateSupplyChainPolicy: string[] = [
		"continuum:CreateSupplyChainPolicy",
		"continuum:TagResource",
	];
	/** IAM actions required for the CreateSupplyChainPolicyException API call. */
	static readonly CreateSupplyChainPolicyException: string[] = [
		"continuum:CreateSupplyChainPolicyException",
		"continuum:TagResource",
	];
	/** IAM actions required for the CreateTargetDomain API call. */
	static readonly CreateTargetDomain: string[] = [
		"continuum:CreateTargetDomain",
		"continuum:TagResource",
	];
	/** IAM actions required for the DeleteCollector API call. */
	static readonly DeleteCollector: string[] = ["continuum:DeleteCollector"];
	/** IAM actions required for the DeleteEnvironment API call. */
	static readonly DeleteEnvironment: string[] = ["continuum:DeleteEnvironment"];
	/** IAM actions required for the DeleteIntegration API call. */
	static readonly DeleteIntegration: string[] = ["continuum:DeleteIntegration"];
	/** IAM actions required for the DeleteSupplyChainPolicy API call. */
	static readonly DeleteSupplyChainPolicy: string[] = [
		"continuum:DeleteSupplyChainPolicy",
	];
	/** IAM actions required for the DeleteSupplyChainPolicyException API call. */
	static readonly DeleteSupplyChainPolicyException: string[] = [
		"continuum:DeleteSupplyChainPolicyException",
	];
	/** IAM actions required for the DeleteTargetDomain API call. */
	static readonly DeleteTargetDomain: string[] = [
		"continuum:DeleteTargetDomain",
	];
	/** IAM actions required for the DisassociateCollector API call. */
	static readonly DisassociateCollector: string[] = [
		"continuum:DisassociateCollector",
	];
	/** IAM actions required for the GetCodeFinding API call. */
	static readonly opGetCodeFinding: string[] = ["continuum:GetCodeFinding"];
	/** IAM actions required for the GetCodeIssue API call. */
	static readonly opGetCodeIssue: string[] = ["continuum:GetCodeIssue"];
	/** IAM actions required for the GetCodeIssueArtifact API call. */
	static readonly opGetCodeIssueArtifact: string[] = [
		"continuum:GetCodeIssueArtifact",
	];
	/** IAM actions required for the GetCodeScan API call. */
	static readonly opGetCodeScan: string[] = ["continuum:GetCodeScan"];
	/** IAM actions required for the GetCollector API call. */
	static readonly opGetCollector: string[] = ["continuum:GetCollector"];
	/** IAM actions required for the GetCollectorDataAccessAuthorization API call. */
	static readonly opGetCollectorDataAccessAuthorization: string[] = [
		"continuum:GetCollectorDataAccessAuthorization",
	];
	/** IAM actions required for the GetEnvironment API call. */
	static readonly opGetEnvironment: string[] = ["continuum:GetEnvironment"];
	/** IAM actions required for the GetIntegration API call. */
	static readonly opGetIntegration: string[] = ["continuum:GetIntegration"];
	/** IAM actions required for the GetPackageDecision API call. */
	static readonly opGetPackageDecision: string[] = [];
	/** IAM actions required for the GetResourcePolicy API call. */
	static readonly opGetResourcePolicy: string[] = [
		"continuum:GetResourcePolicy",
	];
	/** IAM actions required for the GetSupplyChainManagedPolicy API call. */
	static readonly opGetSupplyChainManagedPolicy: string[] = [
		"continuum:GetSupplyChainManagedPolicy",
	];
	/** IAM actions required for the GetSupplyChainPolicy API call. */
	static readonly opGetSupplyChainPolicy: string[] = [
		"continuum:GetSupplyChainPolicy",
	];
	/** IAM actions required for the GetSupplyChainPolicyException API call. */
	static readonly opGetSupplyChainPolicyException: string[] = [
		"continuum:GetSupplyChainPolicyException",
	];
	/** IAM actions required for the GetVulnerability API call. */
	static readonly opGetVulnerability: string[] = [];
	/** IAM actions required for the ListAssociatedCollectors API call. */
	static readonly ListAssociatedCollectors: string[] = [
		"continuum:ListAssociatedCollectors",
	];
	/** IAM actions required for the ListAssociatedEnvironments API call. */
	static readonly ListAssociatedEnvironments: string[] = [
		"continuum:ListAssociatedEnvironments",
	];
	/** IAM actions required for the ListCodeFindings API call. */
	static readonly ListCodeFindings: string[] = ["continuum:ListCodeFindings"];
	/** IAM actions required for the ListCodeIssueArtifacts API call. */
	static readonly ListCodeIssueArtifacts: string[] = [
		"continuum:ListCodeIssueArtifacts",
	];
	/** IAM actions required for the ListCodeIssues API call. */
	static readonly ListCodeIssues: string[] = ["continuum:ListCodeIssues"];
	/** IAM actions required for the ListCodeScans API call. */
	static readonly ListCodeScans: string[] = ["continuum:ListCodeScans"];
	/** IAM actions required for the ListCollectors API call. */
	static readonly ListCollectors: string[] = ["continuum:ListCollectors"];
	/** IAM actions required for the ListDecisionEvidence API call. */
	static readonly ListDecisionEvidence: string[] = [];
	/** IAM actions required for the ListEnvironments API call. */
	static readonly ListEnvironments: string[] = ["continuum:ListEnvironments"];
	/** IAM actions required for the ListIntegrations API call. */
	static readonly ListIntegrations: string[] = ["continuum:ListIntegrations"];
	/** IAM actions required for the ListPackageDecisions API call. */
	static readonly ListPackageDecisions: string[] = [];
	/** IAM actions required for the ListPentestActorMessages API call. */
	static readonly ListPentestActorMessages: string[] = [
		"continuum:ListPentestActorMessages",
	];
	/** IAM actions required for the ListPentestDiscoveredEndpoints API call. */
	static readonly ListPentestDiscoveredEndpoints: string[] = [
		"continuum:ListPentestDiscoveredEndpoints",
	];
	/** IAM actions required for the ListPentestFindings API call. */
	static readonly ListPentestFindings: string[] = [
		"continuum:ListPentestFindings",
	];
	/** IAM actions required for the ListPentestIntegratedResources API call. */
	static readonly ListPentestIntegratedResources: string[] = [
		"continuum:ListPentestIntegratedResources",
	];
	/** IAM actions required for the ListPentestJobTasks API call. */
	static readonly ListPentestJobTasks: string[] = [
		"continuum:ListPentestJobTasks",
	];
	/** IAM actions required for the ListPentestJobs API call. */
	static readonly ListPentestJobs: string[] = ["continuum:ListPentestJobs"];
	/** IAM actions required for the ListPentestThreatModelRuns API call. */
	static readonly ListPentestThreatModelRuns: string[] = [
		"continuum:ListPentestThreatModelRuns",
	];
	/** IAM actions required for the ListPentestThreats API call. */
	static readonly ListPentestThreats: string[] = [
		"continuum:ListPentestThreats",
	];
	/** IAM actions required for the ListPentests API call. */
	static readonly ListPentests: string[] = ["continuum:ListPentests"];
	/** IAM actions required for the ListSupplyChainPolicies API call. */
	static readonly ListSupplyChainPolicies: string[] = [
		"continuum:ListSupplyChainPolicies",
	];
	/** IAM actions required for the ListSupplyChainPolicyExceptions API call. */
	static readonly ListSupplyChainPolicyExceptions: string[] = [
		"continuum:ListSupplyChainPolicyExceptions",
	];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"continuum:ListTagsForResource",
	];
	/** IAM actions required for the ListTargetDomains API call. */
	static readonly ListTargetDomains: string[] = ["continuum:ListTargetDomains"];
	/** IAM actions required for the PutResourcePolicy API call. */
	static readonly PutResourcePolicy: string[] = ["continuum:PutResourcePolicy"];
	/** IAM actions required for the StartIntegrationAuthorization API call. */
	static readonly StartIntegrationAuthorization: string[] = [
		"continuum:StartIntegrationAuthorization",
	];
	/** IAM actions required for the StartPentestCodeRemediation API call. */
	static readonly StartPentestCodeRemediation: string[] = [
		"continuum:StartPentestCodeRemediation",
	];
	/** IAM actions required for the StartPentestJob API call. */
	static readonly StartPentestJob: string[] = ["continuum:StartPentestJob"];
	/** IAM actions required for the StartPentestThreatModelRun API call. */
	static readonly StartPentestThreatModelRun: string[] = [
		"continuum:StartPentestThreatModelRun",
	];
	/** IAM actions required for the StopPentestJob API call. */
	static readonly StopPentestJob: string[] = ["continuum:StopPentestJob"];
	/** IAM actions required for the StopPentestThreatModelRun API call. */
	static readonly StopPentestThreatModelRun: string[] = [
		"continuum:StopPentestThreatModelRun",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["continuum:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["continuum:UntagResource"];
	/** IAM actions required for the UpdateCollector API call. */
	static readonly UpdateCollector: string[] = [
		"iam:PassRole",
		"continuum:UpdateCollector",
	];
	/** IAM actions required for the UpdateEnvironment API call. */
	static readonly UpdateEnvironment: string[] = [
		"iam:PassRole",
		"continuum:UpdateEnvironment",
	];
	/** IAM actions required for the UpdateIntegration API call. */
	static readonly UpdateIntegration: string[] = [
		"iam:PassRole",
		"continuum:UpdateIntegration",
	];
	/** IAM actions required for the UpdatePentest API call. */
	static readonly UpdatePentest: string[] = ["continuum:UpdatePentest"];
	/** IAM actions required for the UpdatePentestFinding API call. */
	static readonly UpdatePentestFinding: string[] = [
		"continuum:UpdatePentestFinding",
	];
	/** IAM actions required for the UpdatePentestIntegratedResources API call. */
	static readonly UpdatePentestIntegratedResources: string[] = [
		"continuum:UpdatePentestIntegratedResources",
	];
	/** IAM actions required for the UpdateSupplyChainPolicy API call. */
	static readonly UpdateSupplyChainPolicy: string[] = [
		"continuum:UpdateSupplyChainPolicy",
	];
	/** IAM actions required for the UpdateSupplyChainPolicyException API call. */
	static readonly UpdateSupplyChainPolicyException: string[] = [
		"continuum:UpdateSupplyChainPolicyException",
	];
	/** IAM actions required for the UpdateTargetDomain API call. */
	static readonly UpdateTargetDomain: string[] = [
		"continuum:UpdateTargetDomain",
	];
	/** IAM actions required for the VerifyTargetDomain API call. */
	static readonly VerifyTargetDomain: string[] = [
		"continuum:VerifyTargetDomain",
	];
}

/**
 * Condition key constants and builders for continuum.
 */
export class ContinuumConditions {
	/** Condition keys applicable to the AssociateCollector action. */
	static readonly AssociateCollectorConditionKeys: string[] = [
		"continuum:CollectorArn",
	];
	/** Condition keys applicable to the CreateCollector action. */
	static readonly CreateCollectorConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateEnvironment action. */
	static readonly CreateEnvironmentConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"continuum:RepositoryName",
	];
	/** Condition keys applicable to the CreateIntegration action. */
	static readonly CreateIntegrationConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"continuum:S3BucketName",
	];
	/** Condition keys applicable to the CreatePrivateConnection action. */
	static readonly CreatePrivateConnectionConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateSupplyChainPolicy action. */
	static readonly CreateSupplyChainPolicyConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateSupplyChainPolicyException action. */
	static readonly CreateSupplyChainPolicyExceptionConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateTargetDomain action. */
	static readonly CreateTargetDomainConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the DisassociateCollector action. */
	static readonly DisassociateCollectorConditionKeys: string[] = [
		"continuum:CollectorArn",
	];
	/** Condition keys applicable to the GetCollectorDataAccessAuthorization action. */
	static readonly actionGetCollectorDataAccessAuthorizationConditionKeys: string[] =
		["continuum:EnvironmentArn"];
	/** Condition keys applicable to the TagResource action. */
	static readonly TagResourceConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the UntagResource action. */
	static readonly UntagResourceConditionKeys: string[] = ["aws:TagKeys"];
	/** Condition keys applicable to the UpdateEnvironment action. */
	static readonly UpdateEnvironmentConditionKeys: string[] = [
		"continuum:RepositoryName",
	];

	/** Condition key: aws:RequestTag/${TagKey} (String) */
	static readonly AWS_REQUEST_TAG = "aws:RequestTag/${TagKey}";
	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: aws:TagKeys (ArrayOfString) */
	static readonly AWS_TAG_KEYS = "aws:TagKeys";
	/** Condition key: continuum:CollectorArn (ArrayOfARN) */
	static readonly COLLECTOR_ARN = "continuum:CollectorArn";
	/** Condition key: continuum:EnvironmentArn (ARN) */
	static readonly ENVIRONMENT_ARN = "continuum:EnvironmentArn";
	/** Condition key: continuum:RepositoryName (ArrayOfString) */
	static readonly REPOSITORY_NAME = "continuum:RepositoryName";
	/** Condition key: continuum:S3BucketName (String) */
	static readonly S3_BUCKET_NAME = "continuum:S3BucketName";

	/**
	 * Generates a condition block for `aws:RequestTag/${TagKey}`.
	 */
	static requestTag(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "aws:RequestTag/${TagKey}": value } };
	}

	/**
	 * Generates a condition block for `aws:ResourceTag/${TagKey}`.
	 */
	static resourceTag(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "aws:ResourceTag/${TagKey}": value } };
	}

	/**
	 * Generates a condition block for `aws:TagKeys`.
	 */
	static tagKeys(values: string[]): Record<string, Record<string, string[]>> {
		return { "ForAllValues:StringEquals": { "aws:TagKeys": values } };
	}

	/**
	 * Generates a condition block for `continuum:CollectorArn`.
	 */
	static collectorARN(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return { "ForAllValues:ArnEquals": { "continuum:CollectorArn": values } };
	}

	/**
	 * Generates a condition block for `continuum:EnvironmentArn`.
	 */
	static environmentARN(value: string): Record<string, Record<string, string>> {
		return { ArnEquals: { "continuum:EnvironmentArn": value } };
	}

	/**
	 * Generates a condition block for `continuum:RepositoryName`.
	 */
	static repositoryName(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": { "continuum:RepositoryName": values },
		};
	}

	/**
	 * Generates a condition block for `continuum:S3BucketName`.
	 */
	static s3BucketName(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "continuum:S3BucketName": value } };
	}
}
