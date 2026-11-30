// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/credentialbroker.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the credentialbroker service.
 */
export class CredentialbrokerActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "credentialbroker";

	/** [Write] credentialbroker:Authorize */
	static readonly Authorize = "credentialbroker:Authorize";
	/** [Write] credentialbroker:Callback */
	static readonly Callback = "credentialbroker:Callback";
	/** [Write] credentialbroker:CompleteOAuthSessionBinding */
	static readonly CompleteOAuthSessionBinding =
		"credentialbroker:CompleteOAuthSessionBinding";
	/** [Write] credentialbroker:CreateCredentialProvider */
	static readonly CreateCredentialProvider =
		"credentialbroker:CreateCredentialProvider";
	/** [Write] credentialbroker:CreateCredentialProviderPool */
	static readonly CreateCredentialProviderPool =
		"credentialbroker:CreateCredentialProviderPool";
	/** [Write] credentialbroker:DeleteCredentialProvider */
	static readonly DeleteCredentialProvider =
		"credentialbroker:DeleteCredentialProvider";
	/** [Write] credentialbroker:DeleteCredentialProviderPool */
	static readonly DeleteCredentialProviderPool =
		"credentialbroker:DeleteCredentialProviderPool";
	/** [Read] credentialbroker:GetApiKey */
	static readonly actionGetApiKey = "credentialbroker:GetApiKey";
	/** [Read] credentialbroker:GetCredentialProvider */
	static readonly actionGetCredentialProvider =
		"credentialbroker:GetCredentialProvider";
	/** [Read] credentialbroker:GetCredentialProviderPool */
	static readonly actionGetCredentialProviderPool =
		"credentialbroker:GetCredentialProviderPool";
	/** [Write] credentialbroker:GetOAuthToken */
	static readonly actionGetOAuthToken = "credentialbroker:GetOAuthToken";
	/** [List] credentialbroker:ListCredentialProviderPools */
	static readonly ListCredentialProviderPools =
		"credentialbroker:ListCredentialProviderPools";
	/** [List] credentialbroker:ListCredentialProviders */
	static readonly ListCredentialProviders =
		"credentialbroker:ListCredentialProviders";
	/** [Read] credentialbroker:ListTagsForResource */
	static readonly ListTagsForResource = "credentialbroker:ListTagsForResource";
	/** [Write] credentialbroker:StartOAuthSession */
	static readonly StartOAuthSession = "credentialbroker:StartOAuthSession";
	/** [Tagging] credentialbroker:TagResource */
	static readonly TagResource = "credentialbroker:TagResource";
	/** [Tagging] credentialbroker:UntagResource */
	static readonly UntagResource = "credentialbroker:UntagResource";
	/** [Write] credentialbroker:UpdateCredentialProvider */
	static readonly UpdateCredentialProvider =
		"credentialbroker:UpdateCredentialProvider";
	/** [Write] credentialbroker:UpdateCredentialProviderPool */
	static readonly UpdateCredentialProviderPool =
		"credentialbroker:UpdateCredentialProviderPool";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		CredentialbrokerActions.actionGetApiKey,
		CredentialbrokerActions.actionGetCredentialProvider,
		CredentialbrokerActions.actionGetCredentialProviderPool,
		CredentialbrokerActions.ListTagsForResource,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		CredentialbrokerActions.Authorize,
		CredentialbrokerActions.Callback,
		CredentialbrokerActions.CompleteOAuthSessionBinding,
		CredentialbrokerActions.CreateCredentialProvider,
		CredentialbrokerActions.CreateCredentialProviderPool,
		CredentialbrokerActions.DeleteCredentialProvider,
		CredentialbrokerActions.DeleteCredentialProviderPool,
		CredentialbrokerActions.actionGetOAuthToken,
		CredentialbrokerActions.StartOAuthSession,
		CredentialbrokerActions.UpdateCredentialProvider,
		CredentialbrokerActions.UpdateCredentialProviderPool,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		CredentialbrokerActions.ListCredentialProviderPools,
		CredentialbrokerActions.ListCredentialProviders,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		CredentialbrokerActions.TagResource,
		CredentialbrokerActions.UntagResource,
	];
}

/**
 * Properties for building a credentialprovider ARN.
 */
export interface CredentialbrokerCredentialproviderArnProps {
	/** The CredentialProviderPoolId component of the ARN. */
	readonly credentialProviderPoolId: string;
	/** The CredentialProviderId component of the ARN. */
	readonly credentialProviderId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a credentialprovider ARN.
 */
export interface CredentialbrokerCredentialproviderArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CredentialProviderPoolId component. */
	readonly credentialProviderPoolId: string;
	/** The CredentialProviderId component. */
	readonly credentialProviderId: string;
}

/**
 * Properties for building a credentialproviderpool ARN.
 */
export interface CredentialbrokerCredentialproviderpoolArnProps {
	/** The CredentialProviderPoolId component of the ARN. */
	readonly credentialProviderPoolId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a credentialproviderpool ARN.
 */
export interface CredentialbrokerCredentialproviderpoolArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CredentialProviderPoolId component. */
	readonly credentialProviderPoolId: string;
}

const CredentialproviderArnRegex =
	/^arn:(?<partition>[^:]+):credentialbroker:(?<region>[^:]*):(?<account>[^:]*):credentialproviderpool\/(?<credentialProviderPoolId>[^:/?]+)\/credentialprovider\/(?<credentialProviderId>[^:/?]+)$/;
const CredentialproviderpoolArnRegex =
	/^arn:(?<partition>[^:]+):credentialbroker:(?<region>[^:]*):(?<account>[^:]*):credentialproviderpool\/(?<credentialProviderPoolId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for credentialbroker resources.
 */
export class CredentialbrokerResources {
	/**
	 * Builds an ARN for the credentialprovider resource.
	 */
	static credentialprovider(
		props: CredentialbrokerCredentialproviderArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:credentialbroker:${props.region ?? "*"}:${props.account ?? "*"}:credentialproviderpool/${props.credentialProviderPoolId}/credentialprovider/${props.credentialProviderId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the credentialprovider resource.
	 */
	static isValidCredentialproviderArn(arn: string): boolean {
		return CredentialproviderArnRegex.test(arn);
	}

	/**
	 * Parses a credentialprovider ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCredentialproviderArn(
		arn: string,
	): CredentialbrokerCredentialproviderArnComponents {
		const match = CredentialproviderArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid credentialprovider ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			credentialProviderPoolId: match.groups!.credentialProviderPoolId,
			credentialProviderId: match.groups!.credentialProviderId,
		};
	}

	/**
	 * Builds an ARN for the credentialproviderpool resource.
	 */
	static credentialproviderpool(
		props: CredentialbrokerCredentialproviderpoolArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:credentialbroker:${props.region ?? "*"}:${props.account ?? "*"}:credentialproviderpool/${props.credentialProviderPoolId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the credentialproviderpool resource.
	 */
	static isValidCredentialproviderpoolArn(arn: string): boolean {
		return CredentialproviderpoolArnRegex.test(arn);
	}

	/**
	 * Parses a credentialproviderpool ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCredentialproviderpoolArn(
		arn: string,
	): CredentialbrokerCredentialproviderpoolArnComponents {
		const match = CredentialproviderpoolArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid credentialproviderpool ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			credentialProviderPoolId: match.groups!.credentialProviderPoolId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for credentialbroker.
 */
export class CredentialbrokerOperations {
	/** IAM actions required for the CompleteOAuthSessionBinding API call. */
	static readonly CompleteOAuthSessionBinding: string[] = [
		"credentialbroker:CompleteOAuthSessionBinding",
	];
	/** IAM actions required for the CreateCredentialProvider API call. */
	static readonly CreateCredentialProvider: string[] = [
		"credentialbroker:CreateCredentialProvider",
		"credentialbroker:TagResource",
	];
	/** IAM actions required for the CreateCredentialProviderPool API call. */
	static readonly CreateCredentialProviderPool: string[] = [
		"credentialbroker:CreateCredentialProviderPool",
		"credentialbroker:TagResource",
	];
	/** IAM actions required for the DeleteCredentialProvider API call. */
	static readonly DeleteCredentialProvider: string[] = [
		"credentialbroker:DeleteCredentialProvider",
	];
	/** IAM actions required for the DeleteCredentialProviderPool API call. */
	static readonly DeleteCredentialProviderPool: string[] = [
		"credentialbroker:DeleteCredentialProviderPool",
	];
	/** IAM actions required for the GetApiKey API call. */
	static readonly opGetApiKey: string[] = ["credentialbroker:GetApiKey"];
	/** IAM actions required for the GetCredentialProvider API call. */
	static readonly opGetCredentialProvider: string[] = [
		"credentialbroker:GetCredentialProvider",
	];
	/** IAM actions required for the GetCredentialProviderPool API call. */
	static readonly opGetCredentialProviderPool: string[] = [
		"credentialbroker:GetCredentialProviderPool",
	];
	/** IAM actions required for the GetOAuthToken API call. */
	static readonly opGetOAuthToken: string[] = [
		"credentialbroker:GetOAuthToken",
	];
	/** IAM actions required for the ListCredentialProviderPools API call. */
	static readonly ListCredentialProviderPools: string[] = [
		"credentialbroker:ListCredentialProviderPools",
	];
	/** IAM actions required for the ListCredentialProviders API call. */
	static readonly ListCredentialProviders: string[] = [
		"credentialbroker:ListCredentialProviders",
	];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"credentialbroker:ListTagsForResource",
	];
	/** IAM actions required for the StartOAuthSession API call. */
	static readonly StartOAuthSession: string[] = [
		"credentialbroker:StartOAuthSession",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["credentialbroker:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["credentialbroker:UntagResource"];
	/** IAM actions required for the UpdateCredentialProvider API call. */
	static readonly UpdateCredentialProvider: string[] = [
		"credentialbroker:UpdateCredentialProvider",
	];
	/** IAM actions required for the UpdateCredentialProviderPool API call. */
	static readonly UpdateCredentialProviderPool: string[] = [
		"credentialbroker:UpdateCredentialProviderPool",
	];
}

/**
 * Condition key constants and builders for credentialbroker.
 */
export class CredentialbrokerConditions {
	/** Condition keys applicable to the CreateCredentialProvider action. */
	static readonly CreateCredentialProviderConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateCredentialProviderPool action. */
	static readonly CreateCredentialProviderPoolConditionKeys: string[] = [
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
