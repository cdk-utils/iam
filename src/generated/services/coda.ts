// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/coda.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the coda service.
 */
export class CodaActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "coda";

	/** [PermissionManagement] coda:AcceptDelegation */
	static readonly AcceptDelegation = "coda:AcceptDelegation";
	/** [PermissionManagement] coda:AcceptDelegationRenewal */
	static readonly AcceptDelegationRenewal = "coda:AcceptDelegationRenewal";
	/** [PermissionManagement] coda:AssociateCapabilityGrant */
	static readonly AssociateCapabilityGrant = "coda:AssociateCapabilityGrant";
	/** [PermissionManagement] coda:CancelDelegation */
	static readonly CancelDelegation = "coda:CancelDelegation";
	/** [Write] coda:CreateAccessGroup */
	static readonly CreateAccessGroup = "coda:CreateAccessGroup";
	/** [Write] coda:CreateCapability */
	static readonly CreateCapability = "coda:CreateCapability";
	/** [Write] coda:CreateDelegation */
	static readonly CreateDelegation = "coda:CreateDelegation";
	/** [PermissionManagement] coda:CreateDelegationRenewal */
	static readonly CreateDelegationRenewal = "coda:CreateDelegationRenewal";
	/** [Write] coda:CreatePackage */
	static readonly CreatePackage = "coda:CreatePackage";
	/** [Write] coda:DeleteAccessGroup */
	static readonly DeleteAccessGroup = "coda:DeleteAccessGroup";
	/** [Write] coda:DeleteCapability */
	static readonly DeleteCapability = "coda:DeleteCapability";
	/** [Write] coda:DeletePackage */
	static readonly DeletePackage = "coda:DeletePackage";
	/** [PermissionManagement] coda:DisassociateCapabilityGrant */
	static readonly DisassociateCapabilityGrant =
		"coda:DisassociateCapabilityGrant";
	/** [Read] coda:GetAccessGroup */
	static readonly actionGetAccessGroup = "coda:GetAccessGroup";
	/** [Read] coda:GetAccessGroupPolicy */
	static readonly actionGetAccessGroupPolicy = "coda:GetAccessGroupPolicy";
	/** [Read] coda:GetCapability */
	static readonly actionGetCapability = "coda:GetCapability";
	/** [Read] coda:GetCapabilityGrant */
	static readonly actionGetCapabilityGrant = "coda:GetCapabilityGrant";
	/** [Read] coda:GetDelegation */
	static readonly actionGetDelegation = "coda:GetDelegation";
	/** [Read] coda:GetLinkedAccount */
	static readonly actionGetLinkedAccount = "coda:GetLinkedAccount";
	/** [Read] coda:GetPackage */
	static readonly actionGetPackage = "coda:GetPackage";
	/** [Read] coda:GetSettings */
	static readonly actionGetSettings = "coda:GetSettings";
	/** [List] coda:ListAccessGroups */
	static readonly ListAccessGroups = "coda:ListAccessGroups";
	/** [List] coda:ListCapabilities */
	static readonly ListCapabilities = "coda:ListCapabilities";
	/** [List] coda:ListCapabilityGrants */
	static readonly ListCapabilityGrants = "coda:ListCapabilityGrants";
	/** [List] coda:ListDelegations */
	static readonly ListDelegations = "coda:ListDelegations";
	/** [List] coda:ListLinkedAccounts */
	static readonly ListLinkedAccounts = "coda:ListLinkedAccounts";
	/** [List] coda:ListPackages */
	static readonly ListPackages = "coda:ListPackages";
	/** [Read] coda:ListTagsForResource */
	static readonly ListTagsForResource = "coda:ListTagsForResource";
	/** [PermissionManagement] coda:PutAccessGroupPolicy */
	static readonly PutAccessGroupPolicy = "coda:PutAccessGroupPolicy";
	/** [PermissionManagement] coda:RejectDelegation */
	static readonly RejectDelegation = "coda:RejectDelegation";
	/** [PermissionManagement] coda:RejectDelegationRenewal */
	static readonly RejectDelegationRenewal = "coda:RejectDelegationRenewal";
	/** [PermissionManagement] coda:RevokeDelegation */
	static readonly RevokeDelegation = "coda:RevokeDelegation";
	/** [Tagging] coda:TagResource */
	static readonly TagResource = "coda:TagResource";
	/** [Tagging] coda:UntagResource */
	static readonly UntagResource = "coda:UntagResource";
	/** [Write] coda:UpdateAccessGroup */
	static readonly UpdateAccessGroup = "coda:UpdateAccessGroup";
	/** [Write] coda:UpdateLinkedAccount */
	static readonly UpdateLinkedAccount = "coda:UpdateLinkedAccount";
	/** [Write] coda:UpdateSettings */
	static readonly UpdateSettings = "coda:UpdateSettings";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		CodaActions.actionGetAccessGroup,
		CodaActions.actionGetAccessGroupPolicy,
		CodaActions.actionGetCapability,
		CodaActions.actionGetCapabilityGrant,
		CodaActions.actionGetDelegation,
		CodaActions.actionGetLinkedAccount,
		CodaActions.actionGetPackage,
		CodaActions.actionGetSettings,
		CodaActions.ListTagsForResource,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		CodaActions.CreateAccessGroup,
		CodaActions.CreateCapability,
		CodaActions.CreateDelegation,
		CodaActions.CreatePackage,
		CodaActions.DeleteAccessGroup,
		CodaActions.DeleteCapability,
		CodaActions.DeletePackage,
		CodaActions.UpdateAccessGroup,
		CodaActions.UpdateLinkedAccount,
		CodaActions.UpdateSettings,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		CodaActions.ListAccessGroups,
		CodaActions.ListCapabilities,
		CodaActions.ListCapabilityGrants,
		CodaActions.ListDelegations,
		CodaActions.ListLinkedAccounts,
		CodaActions.ListPackages,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [
		CodaActions.AcceptDelegation,
		CodaActions.AcceptDelegationRenewal,
		CodaActions.AssociateCapabilityGrant,
		CodaActions.CancelDelegation,
		CodaActions.CreateDelegationRenewal,
		CodaActions.DisassociateCapabilityGrant,
		CodaActions.PutAccessGroupPolicy,
		CodaActions.RejectDelegation,
		CodaActions.RejectDelegationRenewal,
		CodaActions.RevokeDelegation,
	];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		CodaActions.TagResource,
		CodaActions.UntagResource,
	];
}

/**
 * Properties for building a access-group ARN.
 */
export interface CodaAccessGroupArnProps {
	/** The AccessGroupId component of the ARN. */
	readonly accessGroupId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a access-group ARN.
 */
export interface CodaAccessGroupArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AccessGroupId component. */
	readonly accessGroupId: string;
}

/**
 * Properties for building a capability ARN.
 */
export interface CodaCapabilityArnProps {
	/** The CapabilityId component of the ARN. */
	readonly capabilityId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a capability ARN.
 */
export interface CodaCapabilityArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CapabilityId component. */
	readonly capabilityId: string;
}

/**
 * Properties for building a capability-grant ARN.
 */
export interface CodaCapabilityGrantArnProps {
	/** The CapabilityGrantId component of the ARN. */
	readonly capabilityGrantId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a capability-grant ARN.
 */
export interface CodaCapabilityGrantArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CapabilityGrantId component. */
	readonly capabilityGrantId: string;
}

/**
 * Properties for building a delegation ARN.
 */
export interface CodaDelegationArnProps {
	/** The DelegationId component of the ARN. */
	readonly delegationId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a delegation ARN.
 */
export interface CodaDelegationArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The DelegationId component. */
	readonly delegationId: string;
}

/**
 * Properties for building a linked-account ARN.
 */
export interface CodaLinkedAccountArnProps {
	/** The LinkedAccountId component of the ARN. */
	readonly linkedAccountId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a linked-account ARN.
 */
export interface CodaLinkedAccountArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The LinkedAccountId component. */
	readonly linkedAccountId: string;
}

/**
 * Properties for building a package ARN.
 */
export interface CodaPackageArnProps {
	/** The PackageId component of the ARN. */
	readonly packageId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a package ARN.
 */
export interface CodaPackageArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The PackageId component. */
	readonly packageId: string;
}

const AccessGroupArnRegex =
	/^arn:(?<partition>[^:]+):coda::(?<account>[^:]*):access-group\/(?<accessGroupId>[^:/?]+)$/;
const CapabilityArnRegex =
	/^arn:(?<partition>[^:]+):coda::(?<account>[^:]*):capability\/(?<capabilityId>[^:/?]+)$/;
const CapabilityGrantArnRegex =
	/^arn:(?<partition>[^:]+):coda::(?<account>[^:]*):capability-grant\/(?<capabilityGrantId>[^:/?]+)$/;
const DelegationArnRegex =
	/^arn:(?<partition>[^:]+):coda::(?<account>[^:]*):delegation\/(?<delegationId>[^:/?]+)$/;
const LinkedAccountArnRegex =
	/^arn:(?<partition>[^:]+):coda::(?<account>[^:]*):linked-account\/(?<linkedAccountId>[^:/?]+)$/;
const PackageArnRegex =
	/^arn:(?<partition>[^:]+):coda::(?<account>[^:]*):package\/(?<packageId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for coda resources.
 */
export class CodaResources {
	/**
	 * Builds an ARN for the access-group resource.
	 */
	static accessGroup(props: CodaAccessGroupArnProps): string {
		return `arn:${props.partition ?? "aws"}:coda::${props.account ?? "*"}:access-group/${props.accessGroupId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the access-group resource.
	 */
	static isValidAccessGroupArn(arn: string): boolean {
		return AccessGroupArnRegex.test(arn);
	}

	/**
	 * Parses a access-group ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAccessGroupArn(arn: string): CodaAccessGroupArnComponents {
		const match = AccessGroupArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid access-group ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			accessGroupId: match.groups!.accessGroupId,
		};
	}

	/**
	 * Builds an ARN for the capability resource.
	 */
	static capability(props: CodaCapabilityArnProps): string {
		return `arn:${props.partition ?? "aws"}:coda::${props.account ?? "*"}:capability/${props.capabilityId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the capability resource.
	 */
	static isValidCapabilityArn(arn: string): boolean {
		return CapabilityArnRegex.test(arn);
	}

	/**
	 * Parses a capability ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCapabilityArn(arn: string): CodaCapabilityArnComponents {
		const match = CapabilityArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid capability ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			capabilityId: match.groups!.capabilityId,
		};
	}

	/**
	 * Builds an ARN for the capability-grant resource.
	 */
	static capabilityGrant(props: CodaCapabilityGrantArnProps): string {
		return `arn:${props.partition ?? "aws"}:coda::${props.account ?? "*"}:capability-grant/${props.capabilityGrantId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the capability-grant resource.
	 */
	static isValidCapabilityGrantArn(arn: string): boolean {
		return CapabilityGrantArnRegex.test(arn);
	}

	/**
	 * Parses a capability-grant ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCapabilityGrantArn(
		arn: string,
	): CodaCapabilityGrantArnComponents {
		const match = CapabilityGrantArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid capability-grant ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			capabilityGrantId: match.groups!.capabilityGrantId,
		};
	}

	/**
	 * Builds an ARN for the delegation resource.
	 */
	static delegation(props: CodaDelegationArnProps): string {
		return `arn:${props.partition ?? "aws"}:coda::${props.account ?? "*"}:delegation/${props.delegationId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the delegation resource.
	 */
	static isValidDelegationArn(arn: string): boolean {
		return DelegationArnRegex.test(arn);
	}

	/**
	 * Parses a delegation ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseDelegationArn(arn: string): CodaDelegationArnComponents {
		const match = DelegationArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid delegation ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			delegationId: match.groups!.delegationId,
		};
	}

	/**
	 * Builds an ARN for the linked-account resource.
	 */
	static linkedAccount(props: CodaLinkedAccountArnProps): string {
		return `arn:${props.partition ?? "aws"}:coda::${props.account ?? "*"}:linked-account/${props.linkedAccountId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the linked-account resource.
	 */
	static isValidLinkedAccountArn(arn: string): boolean {
		return LinkedAccountArnRegex.test(arn);
	}

	/**
	 * Parses a linked-account ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseLinkedAccountArn(arn: string): CodaLinkedAccountArnComponents {
		const match = LinkedAccountArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid linked-account ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			linkedAccountId: match.groups!.linkedAccountId,
		};
	}

	/**
	 * Builds an ARN for the package resource.
	 */
	static package(props: CodaPackageArnProps): string {
		return `arn:${props.partition ?? "aws"}:coda::${props.account ?? "*"}:package/${props.packageId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the package resource.
	 */
	static isValidPackageArn(arn: string): boolean {
		return PackageArnRegex.test(arn);
	}

	/**
	 * Parses a package ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parsePackageArn(arn: string): CodaPackageArnComponents {
		const match = PackageArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid package ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			packageId: match.groups!.packageId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for coda.
 */
export class CodaOperations {
	/** IAM actions required for the AcceptDelegation API call. */
	static readonly AcceptDelegation: string[] = ["coda:AcceptDelegation"];
	/** IAM actions required for the AcceptDelegationRenewal API call. */
	static readonly AcceptDelegationRenewal: string[] = [
		"coda:AcceptDelegationRenewal",
	];
	/** IAM actions required for the AssociateCapabilityGrant API call. */
	static readonly AssociateCapabilityGrant: string[] = [
		"coda:AssociateCapabilityGrant",
	];
	/** IAM actions required for the CancelDelegation API call. */
	static readonly CancelDelegation: string[] = ["coda:CancelDelegation"];
	/** IAM actions required for the CreateAccessGroup API call. */
	static readonly CreateAccessGroup: string[] = [
		"coda:CreateAccessGroup",
		"coda:TagResource",
	];
	/** IAM actions required for the CreateCapability API call. */
	static readonly CreateCapability: string[] = [
		"coda:CreateCapability",
		"coda:TagResource",
	];
	/** IAM actions required for the CreateDelegation API call. */
	static readonly CreateDelegation: string[] = [
		"coda:CreateDelegation",
		"coda:TagResource",
	];
	/** IAM actions required for the CreateDelegationRenewal API call. */
	static readonly CreateDelegationRenewal: string[] = [
		"coda:CreateDelegationRenewal",
	];
	/** IAM actions required for the CreatePackage API call. */
	static readonly CreatePackage: string[] = [
		"coda:CreatePackage",
		"coda:TagResource",
	];
	/** IAM actions required for the DeleteAccessGroup API call. */
	static readonly DeleteAccessGroup: string[] = ["coda:DeleteAccessGroup"];
	/** IAM actions required for the DeleteCapability API call. */
	static readonly DeleteCapability: string[] = ["coda:DeleteCapability"];
	/** IAM actions required for the DeletePackage API call. */
	static readonly DeletePackage: string[] = ["coda:DeletePackage"];
	/** IAM actions required for the DisassociateCapabilityGrant API call. */
	static readonly DisassociateCapabilityGrant: string[] = [
		"coda:DisassociateCapabilityGrant",
	];
	/** IAM actions required for the GetAccessGroup API call. */
	static readonly opGetAccessGroup: string[] = ["coda:GetAccessGroup"];
	/** IAM actions required for the GetAccessGroupPolicy API call. */
	static readonly opGetAccessGroupPolicy: string[] = [
		"coda:GetAccessGroupPolicy",
	];
	/** IAM actions required for the GetCapability API call. */
	static readonly opGetCapability: string[] = ["coda:GetCapability"];
	/** IAM actions required for the GetCapabilityGrant API call. */
	static readonly opGetCapabilityGrant: string[] = ["coda:GetCapabilityGrant"];
	/** IAM actions required for the GetDelegation API call. */
	static readonly opGetDelegation: string[] = ["coda:GetDelegation"];
	/** IAM actions required for the GetLinkedAccount API call. */
	static readonly opGetLinkedAccount: string[] = ["coda:GetLinkedAccount"];
	/** IAM actions required for the GetPackage API call. */
	static readonly opGetPackage: string[] = ["coda:GetPackage"];
	/** IAM actions required for the GetSettings API call. */
	static readonly opGetSettings: string[] = ["coda:GetSettings"];
	/** IAM actions required for the ListAccessGroups API call. */
	static readonly ListAccessGroups: string[] = ["coda:ListAccessGroups"];
	/** IAM actions required for the ListCapabilities API call. */
	static readonly ListCapabilities: string[] = ["coda:ListCapabilities"];
	/** IAM actions required for the ListCapabilityGrants API call. */
	static readonly ListCapabilityGrants: string[] = [
		"coda:ListCapabilityGrants",
	];
	/** IAM actions required for the ListDelegations API call. */
	static readonly ListDelegations: string[] = ["coda:ListDelegations"];
	/** IAM actions required for the ListLinkedAccounts API call. */
	static readonly ListLinkedAccounts: string[] = ["coda:ListLinkedAccounts"];
	/** IAM actions required for the ListPackages API call. */
	static readonly ListPackages: string[] = ["coda:ListPackages"];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = ["coda:ListTagsForResource"];
	/** IAM actions required for the PutAccessGroupPolicy API call. */
	static readonly PutAccessGroupPolicy: string[] = [
		"coda:PutAccessGroupPolicy",
	];
	/** IAM actions required for the RejectDelegation API call. */
	static readonly RejectDelegation: string[] = ["coda:RejectDelegation"];
	/** IAM actions required for the RejectDelegationRenewal API call. */
	static readonly RejectDelegationRenewal: string[] = [
		"coda:RejectDelegationRenewal",
	];
	/** IAM actions required for the RevokeDelegation API call. */
	static readonly RevokeDelegation: string[] = ["coda:RevokeDelegation"];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["coda:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["coda:UntagResource"];
	/** IAM actions required for the UpdateAccessGroup API call. */
	static readonly UpdateAccessGroup: string[] = ["coda:UpdateAccessGroup"];
	/** IAM actions required for the UpdateLinkedAccount API call. */
	static readonly UpdateLinkedAccount: string[] = ["coda:UpdateLinkedAccount"];
	/** IAM actions required for the UpdateSettings API call. */
	static readonly UpdateSettings: string[] = ["coda:UpdateSettings"];
}

/**
 * Condition key constants and builders for coda.
 */
export class CodaConditions {
	/** Condition keys applicable to the CreateAccessGroup action. */
	static readonly CreateAccessGroupConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateCapability action. */
	static readonly CreateCapabilityConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateDelegation action. */
	static readonly CreateDelegationConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreatePackage action. */
	static readonly CreatePackageConditionKeys: string[] = [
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
