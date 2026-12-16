// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/coda-access.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the coda-access service.
 */
export class CodaAccessActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "coda-access";

	/** [Write] coda-access:IssueGrantContext */
	static readonly IssueGrantContext = "coda-access:IssueGrantContext";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		CodaAccessActions.IssueGrantContext,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [];
}

/**
 * Properties for building a capability-grant ARN.
 */
export interface CodaAccessCapabilityGrantArnProps {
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
export interface CodaAccessCapabilityGrantArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CapabilityGrantId component. */
	readonly capabilityGrantId: string;
}

const CapabilityGrantArnRegex =
	/^arn:(?<partition>[^:]+):coda::(?<account>[^:]*):capability-grant\/(?<capabilityGrantId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for coda-access resources.
 */
export class CodaAccessResources {
	/**
	 * Builds an ARN for the capability-grant resource.
	 */
	static capabilityGrant(props: CodaAccessCapabilityGrantArnProps): string {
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
	): CodaAccessCapabilityGrantArnComponents {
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
}

/**
 * API operation to required IAM actions mapping for coda-access.
 */
export class CodaAccessOperations {
	/** IAM actions required for the IssueGrantContext API call. */
	static readonly IssueGrantContext: string[] = [
		"coda-access:IssueGrantContext",
	];
}

/**
 * Condition key constants and builders for coda-access.
 */
export class CodaAccessConditions {
	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: coda:CapabilityArn (ARN) */
	static readonly CAPABILITY_ARN = "coda:CapabilityArn";
	/** Condition key: coda:DelegationArn (ARN) */
	static readonly DELEGATION_ARN = "coda:DelegationArn";
	/** Condition key: coda:GrantType (String) */
	static readonly GRANT_TYPE = "coda:GrantType";
	/** Condition key: coda:LinkedAccountId (String) */
	static readonly LINKED_ACCOUNT_ID = "coda:LinkedAccountId";

	/**
	 * Generates a condition block for `aws:ResourceTag/${TagKey}`.
	 */
	static resourceTag(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "aws:ResourceTag/${TagKey}": value } };
	}
}
