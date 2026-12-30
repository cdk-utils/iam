// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/q.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the q service.
 */
export class QActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "q";

	/** [Write] q:AssignSeats */
	static readonly AssignSeats = "q:AssignSeats";
	/** [Write] q:AssociateConnectorResource */
	static readonly AssociateConnectorResource = "q:AssociateConnectorResource";
	/** [Write] q:AssociateCrewAccess */
	static readonly AssociateCrewAccess = "q:AssociateCrewAccess";
	/** [Write] q:AssociateEnterpriseManagementResource */
	static readonly AssociateEnterpriseManagementResource =
		"q:AssociateEnterpriseManagementResource";
	/** [Write] q:AssociateLoginDomain */
	static readonly AssociateLoginDomain = "q:AssociateLoginDomain";
	/** [Read] q:BatchDescribeGroups */
	static readonly BatchDescribeGroups = "q:BatchDescribeGroups";
	/** [Read] q:BatchDescribeUsers */
	static readonly BatchDescribeUsers = "q:BatchDescribeUsers";
	/** [Read] q:BatchGetGroups */
	static readonly BatchGetGroups = "q:BatchGetGroups";
	/** [Read] q:BatchGetUsers */
	static readonly BatchGetUsers = "q:BatchGetUsers";
	/** [Write] q:CreateArtifact */
	static readonly CreateArtifact = "q:CreateArtifact";
	/** [Write] q:CreateAssignment */
	static readonly CreateAssignment = "q:CreateAssignment";
	/** [Write] q:CreateAuthGrant */
	static readonly CreateAuthGrant = "q:CreateAuthGrant";
	/** [Write] q:CreateCrewApiKey */
	static readonly CreateCrewApiKey = "q:CreateCrewApiKey";
	/** [Write] q:CreateCrewIdentity */
	static readonly CreateCrewIdentity = "q:CreateCrewIdentity";
	/** [Write] q:CreateEnterpriseManagementResource */
	static readonly CreateEnterpriseManagementResource =
		"q:CreateEnterpriseManagementResource";
	/** [Write] q:CreateOAuthAppConnection */
	static readonly CreateOAuthAppConnection = "q:CreateOAuthAppConnection";
	/** [Write] q:CreatePlugin */
	static readonly CreatePlugin = "q:CreatePlugin";
	/** [Write] q:CreatePrivateConnection */
	static readonly CreatePrivateConnection = "q:CreatePrivateConnection";
	/** [Write] q:CreateScimAccessToken */
	static readonly CreateScimAccessToken = "q:CreateScimAccessToken";
	/** [Write] q:CreateVpcConnection */
	static readonly CreateVpcConnection = "q:CreateVpcConnection";
	/** [Write] q:DeleteAssignment */
	static readonly DeleteAssignment = "q:DeleteAssignment";
	/** [Write] q:DeleteConversation */
	static readonly DeleteConversation = "q:DeleteConversation";
	/** [Write] q:DeleteCrewApiKey */
	static readonly DeleteCrewApiKey = "q:DeleteCrewApiKey";
	/** [Write] q:DeleteCrewIdentity */
	static readonly DeleteCrewIdentity = "q:DeleteCrewIdentity";
	/** [Write] q:DeleteEnterpriseManagementResource */
	static readonly DeleteEnterpriseManagementResource =
		"q:DeleteEnterpriseManagementResource";
	/** [Write] q:DeleteEnterpriseManagementResourceDraft */
	static readonly DeleteEnterpriseManagementResourceDraft =
		"q:DeleteEnterpriseManagementResourceDraft";
	/** [Write] q:DeleteEnterpriseManagementResourceFile */
	static readonly DeleteEnterpriseManagementResourceFile =
		"q:DeleteEnterpriseManagementResourceFile";
	/** [Write] q:DeleteOAuthAppConnection */
	static readonly DeleteOAuthAppConnection = "q:DeleteOAuthAppConnection";
	/** [Write] q:DeletePlugin */
	static readonly DeletePlugin = "q:DeletePlugin";
	/** [Write] q:DeletePrivateConnection */
	static readonly DeletePrivateConnection = "q:DeletePrivateConnection";
	/** [Write] q:DeleteScimAccessToken */
	static readonly DeleteScimAccessToken = "q:DeleteScimAccessToken";
	/** [Write] q:DeleteSeats */
	static readonly DeleteSeats = "q:DeleteSeats";
	/** [Write] q:DeleteVpcConnection */
	static readonly DeleteVpcConnection = "q:DeleteVpcConnection";
	/** [Write] q:DisassociateCrewAccess */
	static readonly DisassociateCrewAccess = "q:DisassociateCrewAccess";
	/** [Write] q:DisassociateEnterpriseManagementResource */
	static readonly DisassociateEnterpriseManagementResource =
		"q:DisassociateEnterpriseManagementResource";
	/** [Write] q:DisassociateLoginDomain */
	static readonly DisassociateLoginDomain = "q:DisassociateLoginDomain";
	/** [Write] q:DiscoverVpc */
	static readonly DiscoverVpc = "q:DiscoverVpc";
	/** [Read] q:GenerateCodeFromCommands */
	static readonly GenerateCodeFromCommands = "q:GenerateCodeFromCommands";
	/** [Read] q:GenerateCodeRecommendations */
	static readonly GenerateCodeRecommendations = "q:GenerateCodeRecommendations";
	/** [Read] q:GetArtifact */
	static readonly actionGetArtifact = "q:GetArtifact";
	/** [Read] q:GetArtifactActionResult */
	static readonly actionGetArtifactActionResult = "q:GetArtifactActionResult";
	/** [Read] q:GetConnector */
	static readonly actionGetConnector = "q:GetConnector";
	/** [Read] q:GetConversation */
	static readonly actionGetConversation = "q:GetConversation";
	/** [Read] q:GetCrewIdentity */
	static readonly actionGetCrewIdentity = "q:GetCrewIdentity";
	/** [Read] q:GetEffectiveEnterpriseManagementResource */
	static readonly actionGetEffectiveEnterpriseManagementResource =
		"q:GetEffectiveEnterpriseManagementResource";
	/** [Read] q:GetEnterpriseManagementResource */
	static readonly actionGetEnterpriseManagementResource =
		"q:GetEnterpriseManagementResource";
	/** [Read] q:GetEnterpriseManagementResourceFile */
	static readonly actionGetEnterpriseManagementResourceFile =
		"q:GetEnterpriseManagementResourceFile";
	/** [Read] q:GetIdentityMetadata */
	static readonly actionGetIdentityMetadata = "q:GetIdentityMetadata";
	/** [Read] q:GetPaymentModelEligibility */
	static readonly actionGetPaymentModelEligibility =
		"q:GetPaymentModelEligibility";
	/** [Read] q:GetPlugin */
	static readonly actionGetPlugin = "q:GetPlugin";
	/** [Read] q:GetPrivateConnection */
	static readonly actionGetPrivateConnection = "q:GetPrivateConnection";
	/** [Read] q:GetPrivateConnectionOptions */
	static readonly actionGetPrivateConnectionOptions =
		"q:GetPrivateConnectionOptions";
	/** [Read] q:GetTroubleshootingResults */
	static readonly actionGetTroubleshootingResults =
		"q:GetTroubleshootingResults";
	/** [Read] q:GetVpcConnection */
	static readonly actionGetVpcConnection = "q:GetVpcConnection";
	/** [List] q:ListAssignments */
	static readonly ListAssignments = "q:ListAssignments";
	/** [Read] q:ListConversations */
	static readonly ListConversations = "q:ListConversations";
	/** [List] q:ListCreditPurchases */
	static readonly ListCreditPurchases = "q:ListCreditPurchases";
	/** [List] q:ListCrewAccess */
	static readonly ListCrewAccess = "q:ListCrewAccess";
	/** [List] q:ListCrewApiKeys */
	static readonly ListCrewApiKeys = "q:ListCrewApiKeys";
	/** [List] q:ListCrewIdentities */
	static readonly ListCrewIdentities = "q:ListCrewIdentities";
	/** [List] q:ListDashboardMetrics */
	static readonly ListDashboardMetrics = "q:ListDashboardMetrics";
	/** [List] q:ListEnterpriseManagementResourceFiles */
	static readonly ListEnterpriseManagementResourceFiles =
		"q:ListEnterpriseManagementResourceFiles";
	/** [List] q:ListEnterpriseManagementResourceRevisions */
	static readonly ListEnterpriseManagementResourceRevisions =
		"q:ListEnterpriseManagementResourceRevisions";
	/** [List] q:ListEnterpriseManagementResources */
	static readonly ListEnterpriseManagementResources =
		"q:ListEnterpriseManagementResources";
	/** [List] q:ListGroups */
	static readonly ListGroups = "q:ListGroups";
	/** [List] q:ListLoginDomains */
	static readonly ListLoginDomains = "q:ListLoginDomains";
	/** [List] q:ListPluginProviders */
	static readonly ListPluginProviders = "q:ListPluginProviders";
	/** [List] q:ListPlugins */
	static readonly ListPlugins = "q:ListPlugins";
	/** [List] q:ListPrivateConnections */
	static readonly ListPrivateConnections = "q:ListPrivateConnections";
	/** [List] q:ListScimAccessTokens */
	static readonly ListScimAccessTokens = "q:ListScimAccessTokens";
	/** [List] q:ListTagsForResource */
	static readonly ListTagsForResource = "q:ListTagsForResource";
	/** [List] q:ListUsageLimits */
	static readonly ListUsageLimits = "q:ListUsageLimits";
	/** [List] q:ListUsers */
	static readonly ListUsers = "q:ListUsers";
	/** [List] q:ListVpcConnections */
	static readonly ListVpcConnections = "q:ListVpcConnections";
	/** [Write] q:PassRequest */
	static readonly PassRequest = "q:PassRequest";
	/** [Write] q:PerformArtifactAction */
	static readonly PerformArtifactAction = "q:PerformArtifactAction";
	/** [Write] q:PublishEnterpriseManagementResource */
	static readonly PublishEnterpriseManagementResource =
		"q:PublishEnterpriseManagementResource";
	/** [Write] q:PurchaseCredits */
	static readonly PurchaseCredits = "q:PurchaseCredits";
	/** [Write] q:PutEnterpriseManagementResourceFiles */
	static readonly PutEnterpriseManagementResourceFiles =
		"q:PutEnterpriseManagementResourceFiles";
	/** [Write] q:RejectConnector */
	static readonly RejectConnector = "q:RejectConnector";
	/** [Write] q:RestoreEnterpriseManagementResource */
	static readonly RestoreEnterpriseManagementResource =
		"q:RestoreEnterpriseManagementResource";
	/** [Write] q:RotateCrewApiKey */
	static readonly RotateCrewApiKey = "q:RotateCrewApiKey";
	/** [Write] q:SendEvent */
	static readonly SendEvent = "q:SendEvent";
	/** [Write] q:SendMessage */
	static readonly SendMessage = "q:SendMessage";
	/** [Write] q:SetUsageLimit */
	static readonly actionSetUsageLimit = "q:SetUsageLimit";
	/** [Write] q:StartConversation */
	static readonly StartConversation = "q:StartConversation";
	/** [Write] q:StartTroubleshootingAnalysis */
	static readonly StartTroubleshootingAnalysis =
		"q:StartTroubleshootingAnalysis";
	/** [Write] q:StartTroubleshootingResolutionExplanation */
	static readonly StartTroubleshootingResolutionExplanation =
		"q:StartTroubleshootingResolutionExplanation";
	/** [Tagging] q:TagResource */
	static readonly TagResource = "q:TagResource";
	/** [Tagging] q:UntagResource */
	static readonly UntagResource = "q:UntagResource";
	/** [Write] q:UpdateAssignment */
	static readonly UpdateAssignment = "q:UpdateAssignment";
	/** [Write] q:UpdateAuthGrant */
	static readonly UpdateAuthGrant = "q:UpdateAuthGrant";
	/** [Write] q:UpdateConversation */
	static readonly UpdateConversation = "q:UpdateConversation";
	/** [Write] q:UpdateCrewIdentity */
	static readonly UpdateCrewIdentity = "q:UpdateCrewIdentity";
	/** [Write] q:UpdateCrewWorkloadIdentity */
	static readonly UpdateCrewWorkloadIdentity = "q:UpdateCrewWorkloadIdentity";
	/** [Write] q:UpdateEnterpriseManagementResource */
	static readonly UpdateEnterpriseManagementResource =
		"q:UpdateEnterpriseManagementResource";
	/** [Write] q:UpdateOAuthAppConnection */
	static readonly UpdateOAuthAppConnection = "q:UpdateOAuthAppConnection";
	/** [Write] q:UpdatePlugin */
	static readonly UpdatePlugin = "q:UpdatePlugin";
	/** [Write] q:UpdatePrivateConnectionCertificate */
	static readonly UpdatePrivateConnectionCertificate =
		"q:UpdatePrivateConnectionCertificate";
	/** [Write] q:UpdateTroubleshootingCommandResult */
	static readonly UpdateTroubleshootingCommandResult =
		"q:UpdateTroubleshootingCommandResult";
	/** [Write] q:UsePlugin */
	static readonly UsePlugin = "q:UsePlugin";
	/** [Read] q:ValidateEnterpriseManagementResource */
	static readonly ValidateEnterpriseManagementResource =
		"q:ValidateEnterpriseManagementResource";
	/** [Write] q:VerifyOAuthAppConnection */
	static readonly VerifyOAuthAppConnection = "q:VerifyOAuthAppConnection";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		QActions.BatchDescribeGroups,
		QActions.BatchDescribeUsers,
		QActions.BatchGetGroups,
		QActions.BatchGetUsers,
		QActions.GenerateCodeFromCommands,
		QActions.GenerateCodeRecommendations,
		QActions.actionGetArtifact,
		QActions.actionGetArtifactActionResult,
		QActions.actionGetConnector,
		QActions.actionGetConversation,
		QActions.actionGetCrewIdentity,
		QActions.actionGetEffectiveEnterpriseManagementResource,
		QActions.actionGetEnterpriseManagementResource,
		QActions.actionGetEnterpriseManagementResourceFile,
		QActions.actionGetIdentityMetadata,
		QActions.actionGetPaymentModelEligibility,
		QActions.actionGetPlugin,
		QActions.actionGetPrivateConnection,
		QActions.actionGetPrivateConnectionOptions,
		QActions.actionGetTroubleshootingResults,
		QActions.actionGetVpcConnection,
		QActions.ListConversations,
		QActions.ValidateEnterpriseManagementResource,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		QActions.AssignSeats,
		QActions.AssociateConnectorResource,
		QActions.AssociateCrewAccess,
		QActions.AssociateEnterpriseManagementResource,
		QActions.AssociateLoginDomain,
		QActions.CreateArtifact,
		QActions.CreateAssignment,
		QActions.CreateAuthGrant,
		QActions.CreateCrewApiKey,
		QActions.CreateCrewIdentity,
		QActions.CreateEnterpriseManagementResource,
		QActions.CreateOAuthAppConnection,
		QActions.CreatePlugin,
		QActions.CreatePrivateConnection,
		QActions.CreateScimAccessToken,
		QActions.CreateVpcConnection,
		QActions.DeleteAssignment,
		QActions.DeleteConversation,
		QActions.DeleteCrewApiKey,
		QActions.DeleteCrewIdentity,
		QActions.DeleteEnterpriseManagementResource,
		QActions.DeleteEnterpriseManagementResourceDraft,
		QActions.DeleteEnterpriseManagementResourceFile,
		QActions.DeleteOAuthAppConnection,
		QActions.DeletePlugin,
		QActions.DeletePrivateConnection,
		QActions.DeleteScimAccessToken,
		QActions.DeleteSeats,
		QActions.DeleteVpcConnection,
		QActions.DisassociateCrewAccess,
		QActions.DisassociateEnterpriseManagementResource,
		QActions.DisassociateLoginDomain,
		QActions.DiscoverVpc,
		QActions.PassRequest,
		QActions.PerformArtifactAction,
		QActions.PublishEnterpriseManagementResource,
		QActions.PurchaseCredits,
		QActions.PutEnterpriseManagementResourceFiles,
		QActions.RejectConnector,
		QActions.RestoreEnterpriseManagementResource,
		QActions.RotateCrewApiKey,
		QActions.SendEvent,
		QActions.SendMessage,
		QActions.actionSetUsageLimit,
		QActions.StartConversation,
		QActions.StartTroubleshootingAnalysis,
		QActions.StartTroubleshootingResolutionExplanation,
		QActions.UpdateAssignment,
		QActions.UpdateAuthGrant,
		QActions.UpdateConversation,
		QActions.UpdateCrewIdentity,
		QActions.UpdateCrewWorkloadIdentity,
		QActions.UpdateEnterpriseManagementResource,
		QActions.UpdateOAuthAppConnection,
		QActions.UpdatePlugin,
		QActions.UpdatePrivateConnectionCertificate,
		QActions.UpdateTroubleshootingCommandResult,
		QActions.UsePlugin,
		QActions.VerifyOAuthAppConnection,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		QActions.ListAssignments,
		QActions.ListCreditPurchases,
		QActions.ListCrewAccess,
		QActions.ListCrewApiKeys,
		QActions.ListCrewIdentities,
		QActions.ListDashboardMetrics,
		QActions.ListEnterpriseManagementResourceFiles,
		QActions.ListEnterpriseManagementResourceRevisions,
		QActions.ListEnterpriseManagementResources,
		QActions.ListGroups,
		QActions.ListLoginDomains,
		QActions.ListPluginProviders,
		QActions.ListPlugins,
		QActions.ListPrivateConnections,
		QActions.ListScimAccessTokens,
		QActions.ListTagsForResource,
		QActions.ListUsageLimits,
		QActions.ListUsers,
		QActions.ListVpcConnections,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		QActions.TagResource,
		QActions.UntagResource,
	];
}

/**
 * Properties for building a plugin ARN.
 */
export interface QPluginArnProps {
	/** The Identifier component of the ARN. */
	readonly identifier: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a plugin ARN.
 */
export interface QPluginArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The Identifier component. */
	readonly identifier: string;
}

/**
 * Properties for building a profile ARN.
 */
export interface QProfileArnProps {
	/** The Identifier component of the ARN. */
	readonly identifier: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a profile ARN.
 */
export interface QProfileArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The Identifier component. */
	readonly identifier: string;
}

const PluginArnRegex =
	/^arn:(?<partition>[^:]+):qdeveloper:(?<region>[^:]*):(?<account>[^:]*):plugin\/(?<identifier>[^:/?]+)$/;
const ProfileArnRegex =
	/^arn:(?<partition>[^:]+):codewhisperer:(?<region>[^:]*):(?<account>[^:]*):profile\/(?<identifier>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for q resources.
 */
export class QResources {
	/**
	 * Builds an ARN for the plugin resource.
	 */
	static plugin(props: QPluginArnProps): string {
		return `arn:${props.partition ?? "aws"}:qdeveloper:${props.region ?? "*"}:${props.account ?? "*"}:plugin/${props.identifier}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the plugin resource.
	 */
	static isValidPluginArn(arn: string): boolean {
		return PluginArnRegex.test(arn);
	}

	/**
	 * Parses a plugin ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parsePluginArn(arn: string): QPluginArnComponents {
		const match = PluginArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid plugin ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			identifier: match.groups!.identifier,
		};
	}

	/**
	 * Builds an ARN for the profile resource.
	 */
	static profile(props: QProfileArnProps): string {
		return `arn:${props.partition ?? "aws"}:codewhisperer:${props.region ?? "*"}:${props.account ?? "*"}:profile/${props.identifier}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the profile resource.
	 */
	static isValidProfileArn(arn: string): boolean {
		return ProfileArnRegex.test(arn);
	}

	/**
	 * Parses a profile ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseProfileArn(arn: string): QProfileArnComponents {
		const match = ProfileArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid profile ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			identifier: match.groups!.identifier,
		};
	}
}

/**
 * API operation to required IAM actions mapping for q.
 */
export class QOperations {
	/** IAM actions required for the BatchDescribeGroups API call. */
	static readonly BatchDescribeGroups: string[] = ["q:BatchDescribeGroups"];
	/** IAM actions required for the BatchDescribeUsers API call. */
	static readonly BatchDescribeUsers: string[] = ["q:BatchDescribeUsers"];
	/** IAM actions required for the CreateAssignment API call. */
	static readonly CreateAssignment: string[] = ["q:CreateAssignment"];
	/** IAM actions required for the CreateProfile API call. */
	static readonly CreateProfile: string[] = [
		"codewhisperer:CreateProfile",
		"iam:PassRole",
		"codewhisperer:TagResource",
	];
	/** IAM actions required for the DeleteAssignment API call. */
	static readonly DeleteAssignment: string[] = ["q:DeleteAssignment"];
	/** IAM actions required for the DeleteProfile API call. */
	static readonly DeleteProfile: string[] = ["codewhisperer:DeleteProfile"];
	/** IAM actions required for the GetPaymentModelEligibility API call. */
	static readonly opGetPaymentModelEligibility: string[] = [
		"q:GetPaymentModelEligibility",
	];
	/** IAM actions required for the ListAssignments API call. */
	static readonly ListAssignments: string[] = ["q:ListAssignments"];
	/** IAM actions required for the ListCreditPurchases API call. */
	static readonly ListCreditPurchases: string[] = ["q:ListCreditPurchases"];
	/** IAM actions required for the ListGroups API call. */
	static readonly ListGroups: string[] = ["q:ListGroups"];
	/** IAM actions required for the ListProfiles API call. */
	static readonly ListProfiles: string[] = ["codewhisperer:ListProfiles"];
	/** IAM actions required for the ListUsageLimits API call. */
	static readonly ListUsageLimits: string[] = ["q:ListUsageLimits"];
	/** IAM actions required for the ListUsers API call. */
	static readonly ListUsers: string[] = ["q:ListUsers"];
	/** IAM actions required for the SetUsageLimit API call. */
	static readonly opSetUsageLimit: string[] = ["q:SetUsageLimit"];
	/** IAM actions required for the UpdateAssignment API call. */
	static readonly UpdateAssignment: string[] = ["q:UpdateAssignment"];
	/** IAM actions required for the UpdateProfile API call. */
	static readonly UpdateProfile: string[] = ["codewhisperer:UpdateProfile"];
}

/**
 * Condition key constants and builders for q.
 */
export class QConditions {
	/** Condition keys applicable to the CreateAssignment action. */
	static readonly CreateAssignmentConditionKeys: string[] = [
		"identitystore:GroupId",
		"identitystore:UserId",
	];
	/** Condition keys applicable to the CreatePlugin action. */
	static readonly CreatePluginConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the DeleteAssignment action. */
	static readonly DeleteAssignmentConditionKeys: string[] = [
		"identitystore:GroupId",
		"identitystore:UserId",
	];
	/** Condition keys applicable to the DeletePlugin action. */
	static readonly DeletePluginConditionKeys: string[] = [
		"aws:ResourceTag/${TagKey}",
	];
	/** Condition keys applicable to the GetPlugin action. */
	static readonly actionGetPluginConditionKeys: string[] = [
		"aws:ResourceTag/${TagKey}",
	];
	/** Condition keys applicable to the ListTagsForResource action. */
	static readonly ListTagsForResourceConditionKeys: string[] = [
		"aws:ResourceTag/${TagKey}",
	];
	/** Condition keys applicable to the TagResource action. */
	static readonly TagResourceConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:ResourceTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the UntagResource action. */
	static readonly UntagResourceConditionKeys: string[] = [
		"aws:ResourceTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the UpdateAssignment action. */
	static readonly UpdateAssignmentConditionKeys: string[] = [
		"identitystore:GroupId",
		"identitystore:UserId",
	];
	/** Condition keys applicable to the UpdatePlugin action. */
	static readonly UpdatePluginConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];

	/** Condition key: aws:RequestTag/${TagKey} (String) */
	static readonly AWS_REQUEST_TAG = "aws:RequestTag/${TagKey}";
	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: aws:TagKeys (ArrayOfString) */
	static readonly AWS_TAG_KEYS = "aws:TagKeys";
	/** Condition key: identitystore:GroupId (ArrayOfString) */
	static readonly GROUP_ID = "identitystore:GroupId";
	/** Condition key: identitystore:UserId (ArrayOfString) */
	static readonly USER_ID = "identitystore:UserId";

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
}
