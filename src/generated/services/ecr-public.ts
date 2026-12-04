// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/ecr-public.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the ecr-public service.
 */
export class ECRPublicActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "ecr-public";

	/** [Write] ecr-public:AssociateRepositories */
	static readonly AssociateRepositories = "ecr-public:AssociateRepositories";
	/** [Read] ecr-public:BatchCheckLayerAvailability */
	static readonly BatchCheckLayerAvailability =
		"ecr-public:BatchCheckLayerAvailability";
	/** [Write] ecr-public:BatchDeleteImage */
	static readonly BatchDeleteImage = "ecr-public:BatchDeleteImage";
	/** [Write] ecr-public:CompleteLayerUpload */
	static readonly CompleteLayerUpload = "ecr-public:CompleteLayerUpload";
	/** [Write] ecr-public:CreatePremiumRepository */
	static readonly CreatePremiumRepository =
		"ecr-public:CreatePremiumRepository";
	/** [Write] ecr-public:CreateRepository */
	static readonly CreateRepository = "ecr-public:CreateRepository";
	/** [Write] ecr-public:DeletePremiumRepository */
	static readonly DeletePremiumRepository =
		"ecr-public:DeletePremiumRepository";
	/** [Write] ecr-public:DeletePremiumRepositoryPolicy */
	static readonly DeletePremiumRepositoryPolicy =
		"ecr-public:DeletePremiumRepositoryPolicy";
	/** [Write] ecr-public:DeleteRepository */
	static readonly DeleteRepository = "ecr-public:DeleteRepository";
	/** [Write] ecr-public:DeleteRepositoryPolicy */
	static readonly DeleteRepositoryPolicy = "ecr-public:DeleteRepositoryPolicy";
	/** [List] ecr-public:DescribeEntitledImageTags */
	static readonly DescribeEntitledImageTags =
		"ecr-public:DescribeEntitledImageTags";
	/** [Read] ecr-public:DescribeEntitledImages */
	static readonly DescribeEntitledImages = "ecr-public:DescribeEntitledImages";
	/** [List] ecr-public:DescribeEntitledRepositories */
	static readonly DescribeEntitledRepositories =
		"ecr-public:DescribeEntitledRepositories";
	/** [Read] ecr-public:DescribeImageScanFindings */
	static readonly DescribeImageScanFindings =
		"ecr-public:DescribeImageScanFindings";
	/** [List] ecr-public:DescribeImageTags */
	static readonly DescribeImageTags = "ecr-public:DescribeImageTags";
	/** [Read] ecr-public:DescribeImages */
	static readonly DescribeImages = "ecr-public:DescribeImages";
	/** [List] ecr-public:DescribePremiumRepositories */
	static readonly DescribePremiumRepositories =
		"ecr-public:DescribePremiumRepositories";
	/** [List] ecr-public:DescribeRegistries */
	static readonly DescribeRegistries = "ecr-public:DescribeRegistries";
	/** [List] ecr-public:DescribeRepositories */
	static readonly DescribeRepositories = "ecr-public:DescribeRepositories";
	/** [Write] ecr-public:DisassociateRepositories */
	static readonly DisassociateRepositories =
		"ecr-public:DisassociateRepositories";
	/** [Read] ecr-public:GetAuthorizationToken */
	static readonly actionGetAuthorizationToken =
		"ecr-public:GetAuthorizationToken";
	/** [Read] ecr-public:GetDownloadUrlForPublisherReport */
	static readonly actionGetDownloadUrlForPublisherReport =
		"ecr-public:GetDownloadUrlForPublisherReport";
	/** [Read] ecr-public:GetPremiumImage */
	static readonly actionGetPremiumImage = "ecr-public:GetPremiumImage";
	/** [Read] ecr-public:GetPremiumRepositoryCatalogData */
	static readonly actionGetPremiumRepositoryCatalogData =
		"ecr-public:GetPremiumRepositoryCatalogData";
	/** [Read] ecr-public:GetPremiumRepositoryPolicy */
	static readonly actionGetPremiumRepositoryPolicy =
		"ecr-public:GetPremiumRepositoryPolicy";
	/** [Read] ecr-public:GetRegistryCatalogData */
	static readonly actionGetRegistryCatalogData =
		"ecr-public:GetRegistryCatalogData";
	/** [Read] ecr-public:GetRepositoryCatalogData */
	static readonly actionGetRepositoryCatalogData =
		"ecr-public:GetRepositoryCatalogData";
	/** [Read] ecr-public:GetRepositoryPolicy */
	static readonly actionGetRepositoryPolicy = "ecr-public:GetRepositoryPolicy";
	/** [Write] ecr-public:InitiateLayerUpload */
	static readonly InitiateLayerUpload = "ecr-public:InitiateLayerUpload";
	/** [List] ecr-public:ListPublisherReports */
	static readonly ListPublisherReports = "ecr-public:ListPublisherReports";
	/** [Read] ecr-public:ListTagsForResource */
	static readonly ListTagsForResource = "ecr-public:ListTagsForResource";
	/** [Write] ecr-public:PutImage */
	static readonly PutImage = "ecr-public:PutImage";
	/** [Write] ecr-public:PutPremiumRepositoryCatalogData */
	static readonly PutPremiumRepositoryCatalogData =
		"ecr-public:PutPremiumRepositoryCatalogData";
	/** [Write] ecr-public:PutPremiumRepositoryProducts */
	static readonly PutPremiumRepositoryProducts =
		"ecr-public:PutPremiumRepositoryProducts";
	/** [Write] ecr-public:PutRegistryCatalogData */
	static readonly PutRegistryCatalogData = "ecr-public:PutRegistryCatalogData";
	/** [Write] ecr-public:PutRepositoryCatalogData */
	static readonly PutRepositoryCatalogData =
		"ecr-public:PutRepositoryCatalogData";
	/** [Write] ecr-public:SetImageStatus */
	static readonly actionSetImageStatus = "ecr-public:SetImageStatus";
	/** [PermissionManagement] ecr-public:SetPremiumRepositoryPolicy */
	static readonly actionSetPremiumRepositoryPolicy =
		"ecr-public:SetPremiumRepositoryPolicy";
	/** [PermissionManagement] ecr-public:SetRepositoryPolicy */
	static readonly actionSetRepositoryPolicy = "ecr-public:SetRepositoryPolicy";
	/** [Write] ecr-public:SetRepositoryState */
	static readonly actionSetRepositoryState = "ecr-public:SetRepositoryState";
	/** [Tagging] ecr-public:TagResource */
	static readonly TagResource = "ecr-public:TagResource";
	/** [Tagging] ecr-public:UntagResource */
	static readonly UntagResource = "ecr-public:UntagResource";
	/** [Write] ecr-public:UploadLayerPart */
	static readonly UploadLayerPart = "ecr-public:UploadLayerPart";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		ECRPublicActions.BatchCheckLayerAvailability,
		ECRPublicActions.DescribeEntitledImages,
		ECRPublicActions.DescribeImageScanFindings,
		ECRPublicActions.DescribeImages,
		ECRPublicActions.actionGetAuthorizationToken,
		ECRPublicActions.actionGetDownloadUrlForPublisherReport,
		ECRPublicActions.actionGetPremiumImage,
		ECRPublicActions.actionGetPremiumRepositoryCatalogData,
		ECRPublicActions.actionGetPremiumRepositoryPolicy,
		ECRPublicActions.actionGetRegistryCatalogData,
		ECRPublicActions.actionGetRepositoryCatalogData,
		ECRPublicActions.actionGetRepositoryPolicy,
		ECRPublicActions.ListTagsForResource,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		ECRPublicActions.AssociateRepositories,
		ECRPublicActions.BatchDeleteImage,
		ECRPublicActions.CompleteLayerUpload,
		ECRPublicActions.CreatePremiumRepository,
		ECRPublicActions.CreateRepository,
		ECRPublicActions.DeletePremiumRepository,
		ECRPublicActions.DeletePremiumRepositoryPolicy,
		ECRPublicActions.DeleteRepository,
		ECRPublicActions.DeleteRepositoryPolicy,
		ECRPublicActions.DisassociateRepositories,
		ECRPublicActions.InitiateLayerUpload,
		ECRPublicActions.PutImage,
		ECRPublicActions.PutPremiumRepositoryCatalogData,
		ECRPublicActions.PutPremiumRepositoryProducts,
		ECRPublicActions.PutRegistryCatalogData,
		ECRPublicActions.PutRepositoryCatalogData,
		ECRPublicActions.actionSetImageStatus,
		ECRPublicActions.actionSetRepositoryState,
		ECRPublicActions.UploadLayerPart,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		ECRPublicActions.DescribeEntitledImageTags,
		ECRPublicActions.DescribeEntitledRepositories,
		ECRPublicActions.DescribeImageTags,
		ECRPublicActions.DescribePremiumRepositories,
		ECRPublicActions.DescribeRegistries,
		ECRPublicActions.DescribeRepositories,
		ECRPublicActions.ListPublisherReports,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [
		ECRPublicActions.actionSetPremiumRepositoryPolicy,
		ECRPublicActions.actionSetRepositoryPolicy,
	];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		ECRPublicActions.TagResource,
		ECRPublicActions.UntagResource,
	];
}

/**
 * Properties for building a entitled-repository ARN.
 */
export interface ECRPublicEntitledRepositoryArnProps {
	/** The RegistryAlias component of the ARN. */
	readonly registryAlias: string;
	/** The RepositoryName component of the ARN. */
	readonly repositoryName: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a entitled-repository ARN.
 */
export interface ECRPublicEntitledRepositoryArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The RegistryAlias component. */
	readonly registryAlias: string;
	/** The RepositoryName component. */
	readonly repositoryName: string;
}

/**
 * Properties for building a premium-repository ARN.
 */
export interface ECRPublicPremiumRepositoryArnProps {
	/** The RepositoryName component of the ARN. */
	readonly repositoryName: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a premium-repository ARN.
 */
export interface ECRPublicPremiumRepositoryArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The RepositoryName component. */
	readonly repositoryName: string;
}

/**
 * Properties for building a registry ARN.
 */
export interface ECRPublicRegistryArnProps {
	/** The RegistryId component of the ARN. */
	readonly registryId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a registry ARN.
 */
export interface ECRPublicRegistryArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The RegistryId component. */
	readonly registryId: string;
}

/**
 * Properties for building a repository ARN.
 */
export interface ECRPublicRepositoryArnProps {
	/** The RepositoryName component of the ARN. */
	readonly repositoryName: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a repository ARN.
 */
export interface ECRPublicRepositoryArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The RepositoryName component. */
	readonly repositoryName: string;
}

const EntitledRepositoryArnRegex =
	/^arn:(?<partition>[^:]+):ecr-public:::entitled-repository\/(?<registryAlias>[^:/?]+)\/(?<repositoryName>[^:/?]+)$/;
const PremiumRepositoryArnRegex =
	/^arn:(?<partition>[^:]+):ecr-public::(?<account>[^:]*):premium-repository\/(?<repositoryName>[^:/?]+)$/;
const RegistryArnRegex =
	/^arn:(?<partition>[^:]+):ecr-public::(?<account>[^:]*):registry\/(?<registryId>[^:/?]+)$/;
const RepositoryArnRegex =
	/^arn:(?<partition>[^:]+):ecr-public::(?<account>[^:]*):repository\/(?<repositoryName>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for ecr-public resources.
 */
export class ECRPublicResources {
	/**
	 * Builds an ARN for the entitled-repository resource.
	 */
	static entitledRepository(
		props: ECRPublicEntitledRepositoryArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:ecr-public:::entitled-repository/${props.registryAlias}/${props.repositoryName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the entitled-repository resource.
	 */
	static isValidEntitledRepositoryArn(arn: string): boolean {
		return EntitledRepositoryArnRegex.test(arn);
	}

	/**
	 * Parses a entitled-repository ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseEntitledRepositoryArn(
		arn: string,
	): ECRPublicEntitledRepositoryArnComponents {
		const match = EntitledRepositoryArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid entitled-repository ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			registryAlias: match.groups!.registryAlias,
			repositoryName: match.groups!.repositoryName,
		};
	}

	/**
	 * Builds an ARN for the premium-repository resource.
	 */
	static premiumRepository(props: ECRPublicPremiumRepositoryArnProps): string {
		return `arn:${props.partition ?? "aws"}:ecr-public::${props.account ?? "*"}:premium-repository/${props.repositoryName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the premium-repository resource.
	 */
	static isValidPremiumRepositoryArn(arn: string): boolean {
		return PremiumRepositoryArnRegex.test(arn);
	}

	/**
	 * Parses a premium-repository ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parsePremiumRepositoryArn(
		arn: string,
	): ECRPublicPremiumRepositoryArnComponents {
		const match = PremiumRepositoryArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid premium-repository ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			repositoryName: match.groups!.repositoryName,
		};
	}

	/**
	 * Builds an ARN for the registry resource.
	 */
	static registry(props: ECRPublicRegistryArnProps): string {
		return `arn:${props.partition ?? "aws"}:ecr-public::${props.account ?? "*"}:registry/${props.registryId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the registry resource.
	 */
	static isValidRegistryArn(arn: string): boolean {
		return RegistryArnRegex.test(arn);
	}

	/**
	 * Parses a registry ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseRegistryArn(arn: string): ECRPublicRegistryArnComponents {
		const match = RegistryArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid registry ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			registryId: match.groups!.registryId,
		};
	}

	/**
	 * Builds an ARN for the repository resource.
	 */
	static repository(props: ECRPublicRepositoryArnProps): string {
		return `arn:${props.partition ?? "aws"}:ecr-public::${props.account ?? "*"}:repository/${props.repositoryName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the repository resource.
	 */
	static isValidRepositoryArn(arn: string): boolean {
		return RepositoryArnRegex.test(arn);
	}

	/**
	 * Parses a repository ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseRepositoryArn(arn: string): ECRPublicRepositoryArnComponents {
		const match = RepositoryArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid repository ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			repositoryName: match.groups!.repositoryName,
		};
	}
}

/**
 * API operation to required IAM actions mapping for ecr-public.
 */
export class ECRPublicOperations {
	/** IAM actions required for the AssociateRepositories API call. */
	static readonly AssociateRepositories: string[] = [
		"ecr-public:AssociateRepositories",
	];
	/** IAM actions required for the BatchCheckLayerAvailability API call. */
	static readonly BatchCheckLayerAvailability: string[] = [
		"ecr-public:BatchCheckLayerAvailability",
	];
	/** IAM actions required for the BatchDeleteImage API call. */
	static readonly BatchDeleteImage: string[] = ["ecr-public:BatchDeleteImage"];
	/** IAM actions required for the CompleteLayerUpload API call. */
	static readonly CompleteLayerUpload: string[] = [
		"ecr-public:CompleteLayerUpload",
	];
	/** IAM actions required for the CreatePremiumRepository API call. */
	static readonly CreatePremiumRepository: string[] = [
		"ecr-public:CreatePremiumRepository",
		"ecr-public:TagResource",
	];
	/** IAM actions required for the CreateRepository API call. */
	static readonly CreateRepository: string[] = [
		"ecr-public:CreateRepository",
		"ecr-public:TagResource",
	];
	/** IAM actions required for the DeletePremiumRepository API call. */
	static readonly DeletePremiumRepository: string[] = [
		"ecr-public:DeletePremiumRepository",
	];
	/** IAM actions required for the DeletePremiumRepositoryPolicy API call. */
	static readonly DeletePremiumRepositoryPolicy: string[] = [
		"ecr-public:DeletePremiumRepositoryPolicy",
	];
	/** IAM actions required for the DeleteRepository API call. */
	static readonly DeleteRepository: string[] = ["ecr-public:DeleteRepository"];
	/** IAM actions required for the DeleteRepositoryPolicy API call. */
	static readonly DeleteRepositoryPolicy: string[] = [
		"ecr-public:DeleteRepositoryPolicy",
	];
	/** IAM actions required for the DescribeEntitledImageTags API call. */
	static readonly DescribeEntitledImageTags: string[] = [
		"ecr-public:DescribeEntitledImageTags",
	];
	/** IAM actions required for the DescribeEntitledImages API call. */
	static readonly DescribeEntitledImages: string[] = [
		"ecr-public:DescribeEntitledImages",
	];
	/** IAM actions required for the DescribeEntitledRepositories API call. */
	static readonly DescribeEntitledRepositories: string[] = [
		"ecr-public:DescribeEntitledRepositories",
	];
	/** IAM actions required for the DescribeImageScanFindings API call. */
	static readonly DescribeImageScanFindings: string[] = [
		"ecr-public:DescribeImageScanFindings",
	];
	/** IAM actions required for the DescribeImageTags API call. */
	static readonly DescribeImageTags: string[] = [
		"ecr-public:DescribeImageTags",
	];
	/** IAM actions required for the DescribeImages API call. */
	static readonly DescribeImages: string[] = ["ecr-public:DescribeImages"];
	/** IAM actions required for the DescribePremiumRepositories API call. */
	static readonly DescribePremiumRepositories: string[] = [
		"ecr-public:DescribePremiumRepositories",
	];
	/** IAM actions required for the DescribeRegistries API call. */
	static readonly DescribeRegistries: string[] = [
		"ecr-public:DescribeRegistries",
	];
	/** IAM actions required for the DescribeRepositories API call. */
	static readonly DescribeRepositories: string[] = [
		"ecr-public:DescribeRepositories",
	];
	/** IAM actions required for the DisassociateRepositories API call. */
	static readonly DisassociateRepositories: string[] = [
		"ecr-public:DisassociateRepositories",
	];
	/** IAM actions required for the GetAuthorizationToken API call. */
	static readonly opGetAuthorizationToken: string[] = [
		"ecr-public:GetAuthorizationToken",
		"sts:GetServiceBearerToken",
	];
	/** IAM actions required for the GetDownloadUrlForPublisherReport API call. */
	static readonly opGetDownloadUrlForPublisherReport: string[] = [
		"ecr-public:GetDownloadUrlForPublisherReport",
	];
	/** IAM actions required for the GetPremiumRepositoryCatalogData API call. */
	static readonly opGetPremiumRepositoryCatalogData: string[] = [
		"ecr-public:GetPremiumRepositoryCatalogData",
	];
	/** IAM actions required for the GetPremiumRepositoryPolicy API call. */
	static readonly opGetPremiumRepositoryPolicy: string[] = [
		"ecr-public:GetPremiumRepositoryPolicy",
	];
	/** IAM actions required for the GetRegistryCatalogData API call. */
	static readonly opGetRegistryCatalogData: string[] = [
		"ecr-public:GetRegistryCatalogData",
	];
	/** IAM actions required for the GetRepositoryCatalogData API call. */
	static readonly opGetRepositoryCatalogData: string[] = [
		"ecr-public:GetRepositoryCatalogData",
	];
	/** IAM actions required for the GetRepositoryPolicy API call. */
	static readonly opGetRepositoryPolicy: string[] = [
		"ecr-public:GetRepositoryPolicy",
	];
	/** IAM actions required for the InitiateLayerUpload API call. */
	static readonly InitiateLayerUpload: string[] = [
		"ecr-public:InitiateLayerUpload",
	];
	/** IAM actions required for the ListPublisherReports API call. */
	static readonly ListPublisherReports: string[] = [
		"ecr-public:ListPublisherReports",
	];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"ecr-public:ListTagsForResource",
	];
	/** IAM actions required for the PutImage API call. */
	static readonly PutImage: string[] = ["ecr-public:PutImage"];
	/** IAM actions required for the PutPremiumRepositoryCatalogData API call. */
	static readonly PutPremiumRepositoryCatalogData: string[] = [
		"ecr-public:PutPremiumRepositoryCatalogData",
	];
	/** IAM actions required for the PutPremiumRepositoryProducts API call. */
	static readonly PutPremiumRepositoryProducts: string[] = [
		"ecr-public:PutPremiumRepositoryProducts",
	];
	/** IAM actions required for the PutRegistryCatalogData API call. */
	static readonly PutRegistryCatalogData: string[] = [
		"ecr-public:PutRegistryCatalogData",
	];
	/** IAM actions required for the PutRepositoryCatalogData API call. */
	static readonly PutRepositoryCatalogData: string[] = [
		"ecr-public:PutRepositoryCatalogData",
	];
	/** IAM actions required for the SetImageStatus API call. */
	static readonly opSetImageStatus: string[] = ["ecr-public:SetImageStatus"];
	/** IAM actions required for the SetPremiumRepositoryPolicy API call. */
	static readonly opSetPremiumRepositoryPolicy: string[] = [
		"ecr-public:SetPremiumRepositoryPolicy",
	];
	/** IAM actions required for the SetRepositoryPolicy API call. */
	static readonly opSetRepositoryPolicy: string[] = [
		"ecr-public:SetRepositoryPolicy",
	];
	/** IAM actions required for the SetRepositoryState API call. */
	static readonly opSetRepositoryState: string[] = [
		"ecr-public:SetRepositoryState",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["ecr-public:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["ecr-public:UntagResource"];
	/** IAM actions required for the UploadLayerPart API call. */
	static readonly UploadLayerPart: string[] = ["ecr-public:UploadLayerPart"];
}

/**
 * Condition key constants and builders for ecr-public.
 */
export class ECRPublicConditions {
	/** Condition keys applicable to the CreatePremiumRepository action. */
	static readonly CreatePremiumRepositoryConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateRepository action. */
	static readonly CreateRepositoryConditionKeys: string[] = [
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
	/** Condition key: ecr-public:ResourceTag/${TagKey} (String) */
	static readonly RESOURCE_TAG = "ecr-public:ResourceTag/${TagKey}";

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
