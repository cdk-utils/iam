// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/elasticfilesystem-endpoint.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the elasticfilesystem-endpoint service.
 */
export class ElasticfilesystemEndpointActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "elasticfilesystem-endpoint";

	/** [Read] elasticfilesystem-endpoint:ClientMount */
	static readonly ClientMount = "elasticfilesystem-endpoint:ClientMount";
	/** [Write] elasticfilesystem-endpoint:ClientRootAccess */
	static readonly ClientRootAccess =
		"elasticfilesystem-endpoint:ClientRootAccess";
	/** [Write] elasticfilesystem-endpoint:ClientWrite */
	static readonly ClientWrite = "elasticfilesystem-endpoint:ClientWrite";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		ElasticfilesystemEndpointActions.ClientMount,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		ElasticfilesystemEndpointActions.ClientRootAccess,
		ElasticfilesystemEndpointActions.ClientWrite,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [];
}

/**
 * Properties for building a access-point ARN.
 */
export interface ElasticfilesystemEndpointAccessPointArnProps {
	/** The AccessPointId component of the ARN. */
	readonly accessPointId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a access-point ARN.
 */
export interface ElasticfilesystemEndpointAccessPointArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AccessPointId component. */
	readonly accessPointId: string;
}

/**
 * Properties for building a file-system ARN.
 */
export interface ElasticfilesystemEndpointFileSystemArnProps {
	/** The FileSystemId component of the ARN. */
	readonly fileSystemId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a file-system ARN.
 */
export interface ElasticfilesystemEndpointFileSystemArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The FileSystemId component. */
	readonly fileSystemId: string;
}

const AccessPointArnRegex =
	/^arn:(?<partition>[^:]+):elasticfilesystem:(?<region>[^:]*):(?<account>[^:]*):access-point\/(?<accessPointId>[^:/?]+)$/;
const FileSystemArnRegex =
	/^arn:(?<partition>[^:]+):elasticfilesystem:(?<region>[^:]*):(?<account>[^:]*):file-system\/(?<fileSystemId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for elasticfilesystem-endpoint resources.
 */
export class ElasticfilesystemEndpointResources {
	/**
	 * Builds an ARN for the access-point resource.
	 */
	static accessPoint(
		props: ElasticfilesystemEndpointAccessPointArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:elasticfilesystem:${props.region ?? "*"}:${props.account ?? "*"}:access-point/${props.accessPointId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the access-point resource.
	 */
	static isValidAccessPointArn(arn: string): boolean {
		return AccessPointArnRegex.test(arn);
	}

	/**
	 * Parses a access-point ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAccessPointArn(
		arn: string,
	): ElasticfilesystemEndpointAccessPointArnComponents {
		const match = AccessPointArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid access-point ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			accessPointId: match.groups!.accessPointId,
		};
	}

	/**
	 * Builds an ARN for the file-system resource.
	 */
	static fileSystem(
		props: ElasticfilesystemEndpointFileSystemArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:elasticfilesystem:${props.region ?? "*"}:${props.account ?? "*"}:file-system/${props.fileSystemId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the file-system resource.
	 */
	static isValidFileSystemArn(arn: string): boolean {
		return FileSystemArnRegex.test(arn);
	}

	/**
	 * Parses a file-system ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseFileSystemArn(
		arn: string,
	): ElasticfilesystemEndpointFileSystemArnComponents {
		const match = FileSystemArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid file-system ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			fileSystemId: match.groups!.fileSystemId,
		};
	}
}

/**
 * Condition key constants and builders for elasticfilesystem-endpoint.
 */
export class ElasticfilesystemEndpointConditions {
	/** Condition keys applicable to the ClientMount action. */
	static readonly ClientMountConditionKeys: string[] = [
		"elasticfilesystem:AccessPointArn",
		"elasticfilesystem:AccessedViaMountTarget",
		"elasticfilesystem:AccessedViaRegionalEndpoint",
	];
	/** Condition keys applicable to the ClientRootAccess action. */
	static readonly ClientRootAccessConditionKeys: string[] = [
		"elasticfilesystem:AccessPointArn",
		"elasticfilesystem:AccessedViaMountTarget",
		"elasticfilesystem:AccessedViaRegionalEndpoint",
	];
	/** Condition keys applicable to the ClientWrite action. */
	static readonly ClientWriteConditionKeys: string[] = [
		"elasticfilesystem:AccessPointArn",
		"elasticfilesystem:AccessedViaMountTarget",
		"elasticfilesystem:AccessedViaRegionalEndpoint",
	];

	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: elasticfilesystem:AccessPointArn (ARN) */
	static readonly ACCESS_POINT_ARN = "elasticfilesystem:AccessPointArn";
	/** Condition key: elasticfilesystem:AccessedViaMountTarget (Bool) */
	static readonly ACCESSED_VIA_MOUNT_TARGET =
		"elasticfilesystem:AccessedViaMountTarget";
	/** Condition key: elasticfilesystem:AccessedViaRegionalEndpoint (Bool) */
	static readonly ACCESSED_VIA_REGIONAL_ENDPOINT =
		"elasticfilesystem:AccessedViaRegionalEndpoint";

	/**
	 * Generates a condition block for `aws:ResourceTag/${TagKey}`.
	 */
	static resourceTag(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "aws:ResourceTag/${TagKey}": value } };
	}
}
