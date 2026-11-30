// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/s3files-endpoint.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the s3files-endpoint service.
 */
export class S3filesEndpointActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "s3files-endpoint";

	/** [Read] s3files-endpoint:ClientMount */
	static readonly ClientMount = "s3files-endpoint:ClientMount";
	/** [Write] s3files-endpoint:ClientRootAccess */
	static readonly ClientRootAccess = "s3files-endpoint:ClientRootAccess";
	/** [Write] s3files-endpoint:ClientWrite */
	static readonly ClientWrite = "s3files-endpoint:ClientWrite";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		S3filesEndpointActions.ClientMount,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		S3filesEndpointActions.ClientRootAccess,
		S3filesEndpointActions.ClientWrite,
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
export interface S3filesEndpointAccessPointArnProps {
	/** The FileSystemId component of the ARN. */
	readonly fileSystemId: string;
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
export interface S3filesEndpointAccessPointArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The FileSystemId component. */
	readonly fileSystemId: string;
	/** The AccessPointId component. */
	readonly accessPointId: string;
}

/**
 * Properties for building a file-system ARN.
 */
export interface S3filesEndpointFileSystemArnProps {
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
export interface S3filesEndpointFileSystemArnComponents {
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
	/^arn:(?<partition>[^:]+):s3files:(?<region>[^:]*):(?<account>[^:]*):file-system\/(?<fileSystemId>[^:/?]+)\/access-point\/(?<accessPointId>[^:/?]+)$/;
const FileSystemArnRegex =
	/^arn:(?<partition>[^:]+):s3files:(?<region>[^:]*):(?<account>[^:]*):file-system\/(?<fileSystemId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for s3files-endpoint resources.
 */
export class S3filesEndpointResources {
	/**
	 * Builds an ARN for the access-point resource.
	 */
	static accessPoint(props: S3filesEndpointAccessPointArnProps): string {
		return `arn:${props.partition ?? "aws"}:s3files:${props.region ?? "*"}:${props.account ?? "*"}:file-system/${props.fileSystemId}/access-point/${props.accessPointId}`;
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
	): S3filesEndpointAccessPointArnComponents {
		const match = AccessPointArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid access-point ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			fileSystemId: match.groups!.fileSystemId,
			accessPointId: match.groups!.accessPointId,
		};
	}

	/**
	 * Builds an ARN for the file-system resource.
	 */
	static fileSystem(props: S3filesEndpointFileSystemArnProps): string {
		return `arn:${props.partition ?? "aws"}:s3files:${props.region ?? "*"}:${props.account ?? "*"}:file-system/${props.fileSystemId}`;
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
	): S3filesEndpointFileSystemArnComponents {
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
 * Condition key constants and builders for s3files-endpoint.
 */
export class S3filesEndpointConditions {
	/** Condition keys applicable to the ClientMount action. */
	static readonly ClientMountConditionKeys: string[] = [
		"s3files:AccessPointArn",
		"s3files:AccessedViaMountTarget",
		"s3files:AccessedViaRegionalEndpoint",
	];
	/** Condition keys applicable to the ClientRootAccess action. */
	static readonly ClientRootAccessConditionKeys: string[] = [
		"s3files:AccessPointArn",
		"s3files:AccessedViaMountTarget",
		"s3files:AccessedViaRegionalEndpoint",
	];
	/** Condition keys applicable to the ClientWrite action. */
	static readonly ClientWriteConditionKeys: string[] = [
		"s3files:AccessPointArn",
		"s3files:AccessedViaMountTarget",
		"s3files:AccessedViaRegionalEndpoint",
	];

	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: s3files:AccessPointArn (ARN) */
	static readonly ACCESS_POINT_ARN = "s3files:AccessPointArn";
	/** Condition key: s3files:AccessedViaMountTarget (Bool) */
	static readonly ACCESSED_VIA_MOUNT_TARGET = "s3files:AccessedViaMountTarget";
	/** Condition key: s3files:AccessedViaRegionalEndpoint (Bool) */
	static readonly ACCESSED_VIA_REGIONAL_ENDPOINT =
		"s3files:AccessedViaRegionalEndpoint";

	/**
	 * Generates a condition block for `aws:ResourceTag/${TagKey}`.
	 */
	static resourceTag(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "aws:ResourceTag/${TagKey}": value } };
	}
}
