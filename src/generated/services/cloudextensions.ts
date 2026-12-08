// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/cloudextensions.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the cloudextensions service.
 */
export class CloudextensionsActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "cloudextensions";

	/** [Write] cloudextensions:CreateProfile */
	static readonly CreateProfile = "cloudextensions:CreateProfile";
	/** [Write] cloudextensions:CreateProfileEntry */
	static readonly CreateProfileEntry = "cloudextensions:CreateProfileEntry";
	/** [Write] cloudextensions:DeleteProfile */
	static readonly DeleteProfile = "cloudextensions:DeleteProfile";
	/** [Write] cloudextensions:DeleteProfileEntry */
	static readonly DeleteProfileEntry = "cloudextensions:DeleteProfileEntry";
	/** [Read] cloudextensions:GetExtension */
	static readonly actionGetExtension = "cloudextensions:GetExtension";
	/** [Read] cloudextensions:GetProfile */
	static readonly actionGetProfile = "cloudextensions:GetProfile";
	/** [Read] cloudextensions:GetProfileEntry */
	static readonly actionGetProfileEntry = "cloudextensions:GetProfileEntry";
	/** [List] cloudextensions:ListExtensionVersions */
	static readonly ListExtensionVersions =
		"cloudextensions:ListExtensionVersions";
	/** [List] cloudextensions:ListExtensions */
	static readonly ListExtensions = "cloudextensions:ListExtensions";
	/** [List] cloudextensions:ListProfileEntries */
	static readonly ListProfileEntries = "cloudextensions:ListProfileEntries";
	/** [List] cloudextensions:ListProfiles */
	static readonly ListProfiles = "cloudextensions:ListProfiles";
	/** [Read] cloudextensions:ListTagsForResource */
	static readonly ListTagsForResource = "cloudextensions:ListTagsForResource";
	/** [Write] cloudextensions:SyncState */
	static readonly SyncState = "cloudextensions:SyncState";
	/** [Tagging] cloudextensions:TagResource */
	static readonly TagResource = "cloudextensions:TagResource";
	/** [Tagging] cloudextensions:UntagResource */
	static readonly UntagResource = "cloudextensions:UntagResource";
	/** [Write] cloudextensions:UpdateProfile */
	static readonly UpdateProfile = "cloudextensions:UpdateProfile";
	/** [Write] cloudextensions:UpdateProfileEntry */
	static readonly UpdateProfileEntry = "cloudextensions:UpdateProfileEntry";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		CloudextensionsActions.actionGetExtension,
		CloudextensionsActions.actionGetProfile,
		CloudextensionsActions.actionGetProfileEntry,
		CloudextensionsActions.ListTagsForResource,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		CloudextensionsActions.CreateProfile,
		CloudextensionsActions.CreateProfileEntry,
		CloudextensionsActions.DeleteProfile,
		CloudextensionsActions.DeleteProfileEntry,
		CloudextensionsActions.SyncState,
		CloudextensionsActions.UpdateProfile,
		CloudextensionsActions.UpdateProfileEntry,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		CloudextensionsActions.ListExtensionVersions,
		CloudextensionsActions.ListExtensions,
		CloudextensionsActions.ListProfileEntries,
		CloudextensionsActions.ListProfiles,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		CloudextensionsActions.TagResource,
		CloudextensionsActions.UntagResource,
	];
}

/**
 * Properties for building a extension ARN.
 */
export interface CloudextensionsExtensionArnProps {
	/** The ExtensionId component of the ARN. */
	readonly extensionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a extension ARN.
 */
export interface CloudextensionsExtensionArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ExtensionId component. */
	readonly extensionId: string;
}

/**
 * Properties for building a profile ARN.
 */
export interface CloudextensionsProfileArnProps {
	/** The ProfileId component of the ARN. */
	readonly profileId: string;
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
export interface CloudextensionsProfileArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ProfileId component. */
	readonly profileId: string;
}

/**
 * Properties for building a profileentry ARN.
 */
export interface CloudextensionsProfileentryArnProps {
	/** The ProfileId component of the ARN. */
	readonly profileId: string;
	/** The ProfileEntryId component of the ARN. */
	readonly profileEntryId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a profileentry ARN.
 */
export interface CloudextensionsProfileentryArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ProfileId component. */
	readonly profileId: string;
	/** The ProfileEntryId component. */
	readonly profileEntryId: string;
}

const ExtensionArnRegex =
	/^arn:(?<partition>[^:]+):cloudextensions::aws:extensions\/(?<extensionId>[^:/?]+)$/;
const ProfileArnRegex =
	/^arn:(?<partition>[^:]+):cloudextensions:(?<region>[^:]*):(?<account>[^:]*):profiles\/(?<profileId>[^:/?]+)$/;
const ProfileentryArnRegex =
	/^arn:(?<partition>[^:]+):cloudextensions:(?<region>[^:]*):(?<account>[^:]*):profiles\/(?<profileId>[^:/?]+)\/entries\/(?<profileEntryId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for cloudextensions resources.
 */
export class CloudextensionsResources {
	/**
	 * Builds an ARN for the extension resource.
	 */
	static extension(props: CloudextensionsExtensionArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudextensions::aws:extensions/${props.extensionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the extension resource.
	 */
	static isValidExtensionArn(arn: string): boolean {
		return ExtensionArnRegex.test(arn);
	}

	/**
	 * Parses a extension ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseExtensionArn(arn: string): CloudextensionsExtensionArnComponents {
		const match = ExtensionArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid extension ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			extensionId: match.groups!.extensionId,
		};
	}

	/**
	 * Builds an ARN for the profile resource.
	 */
	static profile(props: CloudextensionsProfileArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudextensions:${props.region ?? "*"}:${props.account ?? "*"}:profiles/${props.profileId}`;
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
	static parseProfileArn(arn: string): CloudextensionsProfileArnComponents {
		const match = ProfileArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid profile ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			profileId: match.groups!.profileId,
		};
	}

	/**
	 * Builds an ARN for the profileentry resource.
	 */
	static profileentry(props: CloudextensionsProfileentryArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudextensions:${props.region ?? "*"}:${props.account ?? "*"}:profiles/${props.profileId}/entries/${props.profileEntryId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the profileentry resource.
	 */
	static isValidProfileentryArn(arn: string): boolean {
		return ProfileentryArnRegex.test(arn);
	}

	/**
	 * Parses a profileentry ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseProfileentryArn(
		arn: string,
	): CloudextensionsProfileentryArnComponents {
		const match = ProfileentryArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid profileentry ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			profileId: match.groups!.profileId,
			profileEntryId: match.groups!.profileEntryId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for cloudextensions.
 */
export class CloudextensionsOperations {
	/** IAM actions required for the CreateProfile API call. */
	static readonly CreateProfile: string[] = [
		"cloudextensions:CreateProfile",
		"iam:PassRole",
		"cloudextensions:TagResource",
	];
	/** IAM actions required for the CreateProfileEntry API call. */
	static readonly CreateProfileEntry: string[] = [
		"cloudextensions:CreateProfileEntry",
		"iam:PassRole",
		"cloudextensions:TagResource",
	];
	/** IAM actions required for the DeleteProfile API call. */
	static readonly DeleteProfile: string[] = ["cloudextensions:DeleteProfile"];
	/** IAM actions required for the DeleteProfileEntry API call. */
	static readonly DeleteProfileEntry: string[] = [
		"cloudextensions:DeleteProfileEntry",
	];
	/** IAM actions required for the GetExtension API call. */
	static readonly opGetExtension: string[] = ["cloudextensions:GetExtension"];
	/** IAM actions required for the GetProfile API call. */
	static readonly opGetProfile: string[] = ["cloudextensions:GetProfile"];
	/** IAM actions required for the GetProfileEntry API call. */
	static readonly opGetProfileEntry: string[] = [
		"cloudextensions:GetProfileEntry",
	];
	/** IAM actions required for the ListExtensionVersions API call. */
	static readonly ListExtensionVersions: string[] = [
		"cloudextensions:ListExtensionVersions",
	];
	/** IAM actions required for the ListExtensions API call. */
	static readonly ListExtensions: string[] = ["cloudextensions:ListExtensions"];
	/** IAM actions required for the ListProfileEntries API call. */
	static readonly ListProfileEntries: string[] = [
		"cloudextensions:ListProfileEntries",
	];
	/** IAM actions required for the ListProfiles API call. */
	static readonly ListProfiles: string[] = ["cloudextensions:ListProfiles"];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"cloudextensions:ListTagsForResource",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["cloudextensions:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["cloudextensions:UntagResource"];
	/** IAM actions required for the UpdateProfile API call. */
	static readonly UpdateProfile: string[] = [
		"iam:PassRole",
		"cloudextensions:UpdateProfile",
	];
	/** IAM actions required for the UpdateProfileEntry API call. */
	static readonly UpdateProfileEntry: string[] = [
		"iam:PassRole",
		"cloudextensions:UpdateProfileEntry",
	];
}

/**
 * Condition key constants and builders for cloudextensions.
 */
export class CloudextensionsConditions {
	/** Condition keys applicable to the CreateProfile action. */
	static readonly CreateProfileConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateProfileEntry action. */
	static readonly CreateProfileEntryConditionKeys: string[] = [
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
