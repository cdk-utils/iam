// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/backup-external.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the backup-external service.
 */
export class BackupExternalActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "backup-external";

	/** [Write] backup-external:AppliancePlatform */
	static readonly AppliancePlatform = "backup-external:AppliancePlatform";
	/** [Write] backup-external:AssociateDisk */
	static readonly AssociateDisk = "backup-external:AssociateDisk";
	/** [Write] backup-external:CreateAppliance */
	static readonly CreateAppliance = "backup-external:CreateAppliance";
	/** [Write] backup-external:CreateResourceProvider */
	static readonly CreateResourceProvider =
		"backup-external:CreateResourceProvider";
	/** [Write] backup-external:DeleteAppliance */
	static readonly DeleteAppliance = "backup-external:DeleteAppliance";
	/** [Write] backup-external:DeleteNode */
	static readonly DeleteNode = "backup-external:DeleteNode";
	/** [Write] backup-external:DeleteResourceProvider */
	static readonly DeleteResourceProvider =
		"backup-external:DeleteResourceProvider";
	/** [Write] backup-external:DeleteResourceTarget */
	static readonly DeleteResourceTarget = "backup-external:DeleteResourceTarget";
	/** [Read] backup-external:GetActivationCredentials */
	static readonly actionGetActivationCredentials =
		"backup-external:GetActivationCredentials";
	/** [Read] backup-external:GetAgentDownload */
	static readonly actionGetAgentDownload = "backup-external:GetAgentDownload";
	/** [Read] backup-external:GetAgentUpgradeSettings */
	static readonly actionGetAgentUpgradeSettings =
		"backup-external:GetAgentUpgradeSettings";
	/** [Read] backup-external:GetAppliance */
	static readonly actionGetAppliance = "backup-external:GetAppliance";
	/** [Read] backup-external:GetApplianceSizingRecommendation */
	static readonly actionGetApplianceSizingRecommendation =
		"backup-external:GetApplianceSizingRecommendation";
	/** [Read] backup-external:GetNode */
	static readonly actionGetNode = "backup-external:GetNode";
	/** [Read] backup-external:GetResourceProvider */
	static readonly actionGetResourceProvider =
		"backup-external:GetResourceProvider";
	/** [Read] backup-external:GetResourceTarget */
	static readonly actionGetResourceTarget = "backup-external:GetResourceTarget";
	/** [Read] backup-external:ListAppliances */
	static readonly ListAppliances = "backup-external:ListAppliances";
	/** [Read] backup-external:ListDisks */
	static readonly ListDisks = "backup-external:ListDisks";
	/** [Read] backup-external:ListNodes */
	static readonly ListNodes = "backup-external:ListNodes";
	/** [Read] backup-external:ListResourceProviders */
	static readonly ListResourceProviders =
		"backup-external:ListResourceProviders";
	/** [Read] backup-external:ListResourceTargets */
	static readonly ListResourceTargets = "backup-external:ListResourceTargets";
	/** [Read] backup-external:ListTags */
	static readonly ListTags = "backup-external:ListTags";
	/** [Write] backup-external:PutAgentUpgradeSettings */
	static readonly PutAgentUpgradeSettings =
		"backup-external:PutAgentUpgradeSettings";
	/** [Write] backup-external:StartBackupJob */
	static readonly StartBackupJob = "backup-external:StartBackupJob";
	/** [Write] backup-external:StartCopyJob */
	static readonly StartCopyJob = "backup-external:StartCopyJob";
	/** [Write] backup-external:StartResourceProviderAgentUpgrade */
	static readonly StartResourceProviderAgentUpgrade =
		"backup-external:StartResourceProviderAgentUpgrade";
	/** [Write] backup-external:StartResourceProviderMigration */
	static readonly StartResourceProviderMigration =
		"backup-external:StartResourceProviderMigration";
	/** [Write] backup-external:StartResourceProviderSync */
	static readonly StartResourceProviderSync =
		"backup-external:StartResourceProviderSync";
	/** [Write] backup-external:StartRestoreJob */
	static readonly StartRestoreJob = "backup-external:StartRestoreJob";
	/** [Tagging] backup-external:TagResource */
	static readonly TagResource = "backup-external:TagResource";
	/** [Tagging] backup-external:UntagResource */
	static readonly UntagResource = "backup-external:UntagResource";
	/** [Write] backup-external:UpdateAppliance */
	static readonly UpdateAppliance = "backup-external:UpdateAppliance";
	/** [Write] backup-external:UpdateResourceProvider */
	static readonly UpdateResourceProvider =
		"backup-external:UpdateResourceProvider";
	/** [Write] backup-external:UpdateResourceTarget */
	static readonly UpdateResourceTarget = "backup-external:UpdateResourceTarget";
	/** [Write] backup-external:VerifyNodes */
	static readonly VerifyNodes = "backup-external:VerifyNodes";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		BackupExternalActions.actionGetActivationCredentials,
		BackupExternalActions.actionGetAgentDownload,
		BackupExternalActions.actionGetAgentUpgradeSettings,
		BackupExternalActions.actionGetAppliance,
		BackupExternalActions.actionGetApplianceSizingRecommendation,
		BackupExternalActions.actionGetNode,
		BackupExternalActions.actionGetResourceProvider,
		BackupExternalActions.actionGetResourceTarget,
		BackupExternalActions.ListAppliances,
		BackupExternalActions.ListDisks,
		BackupExternalActions.ListNodes,
		BackupExternalActions.ListResourceProviders,
		BackupExternalActions.ListResourceTargets,
		BackupExternalActions.ListTags,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		BackupExternalActions.AppliancePlatform,
		BackupExternalActions.AssociateDisk,
		BackupExternalActions.CreateAppliance,
		BackupExternalActions.CreateResourceProvider,
		BackupExternalActions.DeleteAppliance,
		BackupExternalActions.DeleteNode,
		BackupExternalActions.DeleteResourceProvider,
		BackupExternalActions.DeleteResourceTarget,
		BackupExternalActions.PutAgentUpgradeSettings,
		BackupExternalActions.StartBackupJob,
		BackupExternalActions.StartCopyJob,
		BackupExternalActions.StartResourceProviderAgentUpgrade,
		BackupExternalActions.StartResourceProviderMigration,
		BackupExternalActions.StartResourceProviderSync,
		BackupExternalActions.StartRestoreJob,
		BackupExternalActions.UpdateAppliance,
		BackupExternalActions.UpdateResourceProvider,
		BackupExternalActions.UpdateResourceTarget,
		BackupExternalActions.VerifyNodes,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		BackupExternalActions.TagResource,
		BackupExternalActions.UntagResource,
	];
}

/**
 * Properties for building a Appliance ARN.
 */
export interface BackupExternalApplianceArnProps {
	/** The ApplianceId component of the ARN. */
	readonly applianceId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a Appliance ARN.
 */
export interface BackupExternalApplianceArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ApplianceId component. */
	readonly applianceId: string;
}

/**
 * Properties for building a ApplianceNode ARN.
 */
export interface BackupExternalApplianceNodeArnProps {
	/** The ApplianceNodeId component of the ARN. */
	readonly applianceNodeId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a ApplianceNode ARN.
 */
export interface BackupExternalApplianceNodeArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ApplianceNodeId component. */
	readonly applianceNodeId: string;
}

/**
 * Properties for building a ResourceProvider ARN.
 */
export interface BackupExternalResourceProviderArnProps {
	/** The ResourceProviderId component of the ARN. */
	readonly resourceProviderId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a ResourceProvider ARN.
 */
export interface BackupExternalResourceProviderArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ResourceProviderId component. */
	readonly resourceProviderId: string;
}

/**
 * Properties for building a ResourceTarget ARN.
 */
export interface BackupExternalResourceTargetArnProps {
	/** The ResourceTargetId component of the ARN. */
	readonly resourceTargetId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a ResourceTarget ARN.
 */
export interface BackupExternalResourceTargetArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ResourceTargetId component. */
	readonly resourceTargetId: string;
}

const ApplianceArnRegex =
	/^arn:(?<partition>[^:]+):backup-external:(?<region>[^:]*):(?<account>[^:]*):appliance:(?<applianceId>[^:/?]+)$/;
const ApplianceNodeArnRegex =
	/^arn:(?<partition>[^:]+):backup-external:(?<region>[^:]*):(?<account>[^:]*):appliance-node:(?<applianceNodeId>[^:/?]+)$/;
const ResourceProviderArnRegex =
	/^arn:(?<partition>[^:]+):backup-external:(?<region>[^:]*):(?<account>[^:]*):resource-provider:(?<resourceProviderId>[^:/?]+)$/;
const ResourceTargetArnRegex =
	/^arn:(?<partition>[^:]+):backup-external:(?<region>[^:]*):(?<account>[^:]*):resource-target:(?<resourceTargetId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for backup-external resources.
 */
export class BackupExternalResources {
	/**
	 * Builds an ARN for the Appliance resource.
	 */
	static appliance(props: BackupExternalApplianceArnProps): string {
		return `arn:${props.partition ?? "aws"}:backup-external:${props.region ?? "*"}:${props.account ?? "*"}:appliance:${props.applianceId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the Appliance resource.
	 */
	static isValidApplianceArn(arn: string): boolean {
		return ApplianceArnRegex.test(arn);
	}

	/**
	 * Parses a Appliance ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseApplianceArn(arn: string): BackupExternalApplianceArnComponents {
		const match = ApplianceArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid Appliance ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			applianceId: match.groups!.applianceId,
		};
	}

	/**
	 * Builds an ARN for the ApplianceNode resource.
	 */
	static applianceNode(props: BackupExternalApplianceNodeArnProps): string {
		return `arn:${props.partition ?? "aws"}:backup-external:${props.region ?? "*"}:${props.account ?? "*"}:appliance-node:${props.applianceNodeId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the ApplianceNode resource.
	 */
	static isValidApplianceNodeArn(arn: string): boolean {
		return ApplianceNodeArnRegex.test(arn);
	}

	/**
	 * Parses a ApplianceNode ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseApplianceNodeArn(
		arn: string,
	): BackupExternalApplianceNodeArnComponents {
		const match = ApplianceNodeArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid ApplianceNode ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			applianceNodeId: match.groups!.applianceNodeId,
		};
	}

	/**
	 * Builds an ARN for the ResourceProvider resource.
	 */
	static resourceProvider(
		props: BackupExternalResourceProviderArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:backup-external:${props.region ?? "*"}:${props.account ?? "*"}:resource-provider:${props.resourceProviderId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the ResourceProvider resource.
	 */
	static isValidResourceProviderArn(arn: string): boolean {
		return ResourceProviderArnRegex.test(arn);
	}

	/**
	 * Parses a ResourceProvider ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseResourceProviderArn(
		arn: string,
	): BackupExternalResourceProviderArnComponents {
		const match = ResourceProviderArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid ResourceProvider ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			resourceProviderId: match.groups!.resourceProviderId,
		};
	}

	/**
	 * Builds an ARN for the ResourceTarget resource.
	 */
	static resourceTarget(props: BackupExternalResourceTargetArnProps): string {
		return `arn:${props.partition ?? "aws"}:backup-external:${props.region ?? "*"}:${props.account ?? "*"}:resource-target:${props.resourceTargetId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the ResourceTarget resource.
	 */
	static isValidResourceTargetArn(arn: string): boolean {
		return ResourceTargetArnRegex.test(arn);
	}

	/**
	 * Parses a ResourceTarget ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseResourceTargetArn(
		arn: string,
	): BackupExternalResourceTargetArnComponents {
		const match = ResourceTargetArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid ResourceTarget ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			resourceTargetId: match.groups!.resourceTargetId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for backup-external.
 */
export class BackupExternalOperations {
	/** IAM actions required for the AssociateDisk API call. */
	static readonly AssociateDisk: string[] = ["backup-external:AssociateDisk"];
	/** IAM actions required for the CreateAppliance API call. */
	static readonly CreateAppliance: string[] = [
		"backup-external:CreateAppliance",
		"iam:PassRole",
		"backup-external:TagResource",
	];
	/** IAM actions required for the CreateResourceProvider API call. */
	static readonly CreateResourceProvider: string[] = [
		"backup-external:CreateResourceProvider",
		"backup-external:TagResource",
	];
	/** IAM actions required for the DeleteAppliance API call. */
	static readonly DeleteAppliance: string[] = [
		"backup-external:DeleteAppliance",
	];
	/** IAM actions required for the DeleteNode API call. */
	static readonly DeleteNode: string[] = ["backup-external:DeleteNode"];
	/** IAM actions required for the DeleteResourceProvider API call. */
	static readonly DeleteResourceProvider: string[] = [
		"backup-external:DeleteResourceProvider",
	];
	/** IAM actions required for the DeleteResourceTarget API call. */
	static readonly DeleteResourceTarget: string[] = [
		"backup-external:DeleteResourceTarget",
	];
	/** IAM actions required for the GetActivationCredentials API call. */
	static readonly opGetActivationCredentials: string[] = [
		"backup-external:GetActivationCredentials",
	];
	/** IAM actions required for the GetAgentDownload API call. */
	static readonly opGetAgentDownload: string[] = [
		"backup-external:GetAgentDownload",
	];
	/** IAM actions required for the GetAgentUpgradeSettings API call. */
	static readonly opGetAgentUpgradeSettings: string[] = [
		"backup-external:GetAgentUpgradeSettings",
	];
	/** IAM actions required for the GetAppliance API call. */
	static readonly opGetAppliance: string[] = ["backup-external:GetAppliance"];
	/** IAM actions required for the GetApplianceSizingRecommendation API call. */
	static readonly opGetApplianceSizingRecommendation: string[] = [
		"backup-external:GetApplianceSizingRecommendation",
	];
	/** IAM actions required for the GetNode API call. */
	static readonly opGetNode: string[] = ["backup-external:GetNode"];
	/** IAM actions required for the GetResourceProvider API call. */
	static readonly opGetResourceProvider: string[] = [
		"backup-external:GetResourceProvider",
	];
	/** IAM actions required for the GetResourceTarget API call. */
	static readonly opGetResourceTarget: string[] = [
		"backup-external:GetResourceTarget",
	];
	/** IAM actions required for the ListAppliances API call. */
	static readonly ListAppliances: string[] = ["backup-external:ListAppliances"];
	/** IAM actions required for the ListDisks API call. */
	static readonly ListDisks: string[] = ["backup-external:ListDisks"];
	/** IAM actions required for the ListNodes API call. */
	static readonly ListNodes: string[] = ["backup-external:ListNodes"];
	/** IAM actions required for the ListResourceProviders API call. */
	static readonly ListResourceProviders: string[] = [
		"backup-external:ListResourceProviders",
	];
	/** IAM actions required for the ListResourceTargets API call. */
	static readonly ListResourceTargets: string[] = [
		"backup-external:ListResourceTargets",
	];
	/** IAM actions required for the ListTags API call. */
	static readonly ListTags: string[] = ["backup-external:ListTags"];
	/** IAM actions required for the PutAgentUpgradeSettings API call. */
	static readonly PutAgentUpgradeSettings: string[] = [
		"backup-external:PutAgentUpgradeSettings",
	];
	/** IAM actions required for the StartResourceProviderAgentUpgrade API call. */
	static readonly StartResourceProviderAgentUpgrade: string[] = [
		"backup-external:StartResourceProviderAgentUpgrade",
	];
	/** IAM actions required for the StartResourceProviderMigration API call. */
	static readonly StartResourceProviderMigration: string[] = [
		"backup-external:StartResourceProviderMigration",
	];
	/** IAM actions required for the StartResourceProviderSync API call. */
	static readonly StartResourceProviderSync: string[] = [
		"backup-external:StartResourceProviderSync",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["backup-external:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["backup-external:UntagResource"];
	/** IAM actions required for the UpdateAppliance API call. */
	static readonly UpdateAppliance: string[] = [
		"iam:PassRole",
		"backup-external:UpdateAppliance",
	];
	/** IAM actions required for the UpdateResourceProvider API call. */
	static readonly UpdateResourceProvider: string[] = [
		"backup-external:TagResource",
		"backup-external:UpdateResourceProvider",
	];
	/** IAM actions required for the UpdateResourceTarget API call. */
	static readonly UpdateResourceTarget: string[] = [
		"backup-external:UpdateResourceTarget",
	];
	/** IAM actions required for the VerifyNodes API call. */
	static readonly VerifyNodes: string[] = ["backup-external:VerifyNodes"];
}

/**
 * Condition key constants and builders for backup-external.
 */
export class BackupExternalConditions {
	/** Condition keys applicable to the CreateAppliance action. */
	static readonly CreateApplianceConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateResourceProvider action. */
	static readonly CreateResourceProviderConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the TagResource action. */
	static readonly TagResourceConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the UntagResource action. */
	static readonly UntagResourceConditionKeys: string[] = ["aws:TagKeys"];

	/** Condition key: aws:RequestTag/${TagKey} (String) */
	static readonly AWS_REQUEST_TAG = "aws:RequestTag/${TagKey}";
	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: aws:TagKeys (ArrayOfString) */
	static readonly AWS_TAG_KEYS = "aws:TagKeys";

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
