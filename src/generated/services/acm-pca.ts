// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/acm-pca.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the acm-pca service.
 */
export class ACMPcaActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "acm-pca";

	/** [Write] acm-pca:CreateCertificateAuthority */
	static readonly CreateCertificateAuthority =
		"acm-pca:CreateCertificateAuthority";
	/** [Write] acm-pca:CreateCertificateAuthorityAssociation */
	static readonly CreateCertificateAuthorityAssociation =
		"acm-pca:CreateCertificateAuthorityAssociation";
	/** [Write] acm-pca:CreateCertificateAuthorityAuditReport */
	static readonly CreateCertificateAuthorityAuditReport =
		"acm-pca:CreateCertificateAuthorityAuditReport";
	/** [Write] acm-pca:CreateCertificateAuthorityReplica */
	static readonly CreateCertificateAuthorityReplica =
		"acm-pca:CreateCertificateAuthorityReplica";
	/** [PermissionManagement] acm-pca:CreatePermission */
	static readonly CreatePermission = "acm-pca:CreatePermission";
	/** [Write] acm-pca:DeleteCertificateAuthority */
	static readonly DeleteCertificateAuthority =
		"acm-pca:DeleteCertificateAuthority";
	/** [Write] acm-pca:DeleteCertificateAuthorityAssociation */
	static readonly DeleteCertificateAuthorityAssociation =
		"acm-pca:DeleteCertificateAuthorityAssociation";
	/** [PermissionManagement] acm-pca:DeletePermission */
	static readonly DeletePermission = "acm-pca:DeletePermission";
	/** [PermissionManagement] acm-pca:DeletePolicy */
	static readonly DeletePolicy = "acm-pca:DeletePolicy";
	/** [Read] acm-pca:DescribeCertificateAuthority */
	static readonly DescribeCertificateAuthority =
		"acm-pca:DescribeCertificateAuthority";
	/** [Read] acm-pca:DescribeCertificateAuthorityAuditReport */
	static readonly DescribeCertificateAuthorityAuditReport =
		"acm-pca:DescribeCertificateAuthorityAuditReport";
	/** [Read] acm-pca:GetCertificate */
	static readonly actionGetCertificate = "acm-pca:GetCertificate";
	/** [Read] acm-pca:GetCertificateAuthorityCertificate */
	static readonly actionGetCertificateAuthorityCertificate =
		"acm-pca:GetCertificateAuthorityCertificate";
	/** [Read] acm-pca:GetCertificateAuthorityCsr */
	static readonly actionGetCertificateAuthorityCsr =
		"acm-pca:GetCertificateAuthorityCsr";
	/** [Read] acm-pca:GetPolicy */
	static readonly actionGetPolicy = "acm-pca:GetPolicy";
	/** [Write] acm-pca:ImportCertificateAuthorityCertificate */
	static readonly ImportCertificateAuthorityCertificate =
		"acm-pca:ImportCertificateAuthorityCertificate";
	/** [Write] acm-pca:IssueCertificate */
	static readonly IssueCertificate = "acm-pca:IssueCertificate";
	/** [List] acm-pca:ListCertificateAuthorities */
	static readonly ListCertificateAuthorities =
		"acm-pca:ListCertificateAuthorities";
	/** [List] acm-pca:ListCertificateAuthorityAssociations */
	static readonly ListCertificateAuthorityAssociations =
		"acm-pca:ListCertificateAuthorityAssociations";
	/** [List] acm-pca:ListCertificateAuthorityReplicas */
	static readonly ListCertificateAuthorityReplicas =
		"acm-pca:ListCertificateAuthorityReplicas";
	/** [Read] acm-pca:ListPermissions */
	static readonly ListPermissions = "acm-pca:ListPermissions";
	/** [Read] acm-pca:ListTags */
	static readonly ListTags = "acm-pca:ListTags";
	/** [PermissionManagement] acm-pca:PutPolicy */
	static readonly PutPolicy = "acm-pca:PutPolicy";
	/** [Write] acm-pca:RestoreCertificateAuthority */
	static readonly RestoreCertificateAuthority =
		"acm-pca:RestoreCertificateAuthority";
	/** [Write] acm-pca:RevokeCertificate */
	static readonly RevokeCertificate = "acm-pca:RevokeCertificate";
	/** [Tagging] acm-pca:TagCertificateAuthority */
	static readonly TagCertificateAuthority = "acm-pca:TagCertificateAuthority";
	/** [Tagging] acm-pca:UntagCertificateAuthority */
	static readonly UntagCertificateAuthority =
		"acm-pca:UntagCertificateAuthority";
	/** [Write] acm-pca:UpdateCertificateAuthority */
	static readonly UpdateCertificateAuthority =
		"acm-pca:UpdateCertificateAuthority";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		ACMPcaActions.DescribeCertificateAuthority,
		ACMPcaActions.DescribeCertificateAuthorityAuditReport,
		ACMPcaActions.actionGetCertificate,
		ACMPcaActions.actionGetCertificateAuthorityCertificate,
		ACMPcaActions.actionGetCertificateAuthorityCsr,
		ACMPcaActions.actionGetPolicy,
		ACMPcaActions.ListPermissions,
		ACMPcaActions.ListTags,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		ACMPcaActions.CreateCertificateAuthority,
		ACMPcaActions.CreateCertificateAuthorityAssociation,
		ACMPcaActions.CreateCertificateAuthorityAuditReport,
		ACMPcaActions.CreateCertificateAuthorityReplica,
		ACMPcaActions.DeleteCertificateAuthority,
		ACMPcaActions.DeleteCertificateAuthorityAssociation,
		ACMPcaActions.ImportCertificateAuthorityCertificate,
		ACMPcaActions.IssueCertificate,
		ACMPcaActions.RestoreCertificateAuthority,
		ACMPcaActions.RevokeCertificate,
		ACMPcaActions.UpdateCertificateAuthority,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		ACMPcaActions.ListCertificateAuthorities,
		ACMPcaActions.ListCertificateAuthorityAssociations,
		ACMPcaActions.ListCertificateAuthorityReplicas,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [
		ACMPcaActions.CreatePermission,
		ACMPcaActions.DeletePermission,
		ACMPcaActions.DeletePolicy,
		ACMPcaActions.PutPolicy,
	];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		ACMPcaActions.TagCertificateAuthority,
		ACMPcaActions.UntagCertificateAuthority,
	];
}

/**
 * Properties for building a certificate-authority ARN.
 */
export interface ACMPcaCertificateAuthorityArnProps {
	/** The CertificateAuthorityId component of the ARN. */
	readonly certificateAuthorityId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a certificate-authority ARN.
 */
export interface ACMPcaCertificateAuthorityArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CertificateAuthorityId component. */
	readonly certificateAuthorityId: string;
}

const CertificateAuthorityArnRegex =
	/^arn:(?<partition>[^:]+):acm-pca:(?<region>[^:]*):(?<account>[^:]*):certificate-authority\/(?<certificateAuthorityId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for acm-pca resources.
 */
export class ACMPcaResources {
	/**
	 * Builds an ARN for the certificate-authority resource.
	 */
	static certificateAuthority(
		props: ACMPcaCertificateAuthorityArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:acm-pca:${props.region ?? "*"}:${props.account ?? "*"}:certificate-authority/${props.certificateAuthorityId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the certificate-authority resource.
	 */
	static isValidCertificateAuthorityArn(arn: string): boolean {
		return CertificateAuthorityArnRegex.test(arn);
	}

	/**
	 * Parses a certificate-authority ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCertificateAuthorityArn(
		arn: string,
	): ACMPcaCertificateAuthorityArnComponents {
		const match = CertificateAuthorityArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid certificate-authority ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			certificateAuthorityId: match.groups!.certificateAuthorityId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for acm-pca.
 */
export class ACMPcaOperations {
	/** IAM actions required for the BatchCreateCertificateAuthorityReplica API call. */
	static readonly BatchCreateCertificateAuthorityReplica: string[] = [
		"acm-pca:CreateCertificateAuthorityReplica",
	];
	/** IAM actions required for the CreateCertificateAuthority API call. */
	static readonly CreateCertificateAuthority: string[] = [
		"acm-pca:CreateCertificateAuthority",
		"acm-pca:TagCertificateAuthority",
	];
	/** IAM actions required for the CreateCertificateAuthorityAssociation API call. */
	static readonly CreateCertificateAuthorityAssociation: string[] = [
		"acm-pca:CreateCertificateAuthorityAssociation",
	];
	/** IAM actions required for the CreateCertificateAuthorityAuditReport API call. */
	static readonly CreateCertificateAuthorityAuditReport: string[] = [
		"acm-pca:CreateCertificateAuthorityAuditReport",
	];
	/** IAM actions required for the CreateCertificateAuthorityReplica API call. */
	static readonly CreateCertificateAuthorityReplica: string[] = [
		"acm-pca:CreateCertificateAuthorityReplica",
	];
	/** IAM actions required for the CreatePermission API call. */
	static readonly CreatePermission: string[] = ["acm-pca:CreatePermission"];
	/** IAM actions required for the DeleteCertificateAuthority API call. */
	static readonly DeleteCertificateAuthority: string[] = [
		"acm-pca:DeleteCertificateAuthority",
	];
	/** IAM actions required for the DeleteCertificateAuthorityAssociation API call. */
	static readonly DeleteCertificateAuthorityAssociation: string[] = [
		"acm-pca:DeleteCertificateAuthorityAssociation",
	];
	/** IAM actions required for the DeletePermission API call. */
	static readonly DeletePermission: string[] = ["acm-pca:DeletePermission"];
	/** IAM actions required for the DeletePolicy API call. */
	static readonly DeletePolicy: string[] = ["acm-pca:DeletePolicy"];
	/** IAM actions required for the DescribeCertificateAuthority API call. */
	static readonly DescribeCertificateAuthority: string[] = [
		"acm-pca:DescribeCertificateAuthority",
	];
	/** IAM actions required for the DescribeCertificateAuthorityAuditReport API call. */
	static readonly DescribeCertificateAuthorityAuditReport: string[] = [
		"acm-pca:DescribeCertificateAuthorityAuditReport",
	];
	/** IAM actions required for the GetCertificate API call. */
	static readonly opGetCertificate: string[] = ["acm-pca:GetCertificate"];
	/** IAM actions required for the GetCertificateAuthorityCertificate API call. */
	static readonly opGetCertificateAuthorityCertificate: string[] = [
		"acm-pca:GetCertificateAuthorityCertificate",
	];
	/** IAM actions required for the GetCertificateAuthorityCsr API call. */
	static readonly opGetCertificateAuthorityCsr: string[] = [
		"acm-pca:GetCertificateAuthorityCsr",
	];
	/** IAM actions required for the GetPolicy API call. */
	static readonly opGetPolicy: string[] = ["acm-pca:GetPolicy"];
	/** IAM actions required for the ImportCertificateAuthorityCertificate API call. */
	static readonly ImportCertificateAuthorityCertificate: string[] = [
		"acm-pca:ImportCertificateAuthorityCertificate",
	];
	/** IAM actions required for the IssueCertificate API call. */
	static readonly IssueCertificate: string[] = [
		"acm-pca:GetCertificate",
		"acm-pca:IssueCertificate",
	];
	/** IAM actions required for the ListCertificateAuthorities API call. */
	static readonly ListCertificateAuthorities: string[] = [
		"acm-pca:ListCertificateAuthorities",
	];
	/** IAM actions required for the ListCertificateAuthorityAssociations API call. */
	static readonly ListCertificateAuthorityAssociations: string[] = [
		"acm-pca:ListCertificateAuthorityAssociations",
	];
	/** IAM actions required for the ListCertificateAuthorityReplicas API call. */
	static readonly ListCertificateAuthorityReplicas: string[] = [
		"acm-pca:ListCertificateAuthorityReplicas",
	];
	/** IAM actions required for the ListPermissions API call. */
	static readonly ListPermissions: string[] = ["acm-pca:ListPermissions"];
	/** IAM actions required for the ListTags API call. */
	static readonly ListTags: string[] = ["acm-pca:ListTags"];
	/** IAM actions required for the PutPolicy API call. */
	static readonly PutPolicy: string[] = ["acm-pca:PutPolicy"];
	/** IAM actions required for the RestoreCertificateAuthority API call. */
	static readonly RestoreCertificateAuthority: string[] = [
		"acm-pca:RestoreCertificateAuthority",
	];
	/** IAM actions required for the RevokeCertificate API call. */
	static readonly RevokeCertificate: string[] = ["acm-pca:RevokeCertificate"];
	/** IAM actions required for the TagCertificateAuthority API call. */
	static readonly TagCertificateAuthority: string[] = [
		"acm-pca:TagCertificateAuthority",
	];
	/** IAM actions required for the UntagCertificateAuthority API call. */
	static readonly UntagCertificateAuthority: string[] = [
		"acm-pca:UntagCertificateAuthority",
	];
	/** IAM actions required for the UpdateCertificateAuthority API call. */
	static readonly UpdateCertificateAuthority: string[] = [
		"acm-pca:UpdateCertificateAuthority",
	];
}

/**
 * Condition key constants and builders for acm-pca.
 */
export class ACMPcaConditions {
	/** Condition keys applicable to the CreateCertificateAuthority action. */
	static readonly CreateCertificateAuthorityConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:ResourceTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateCertificateAuthorityReplica action. */
	static readonly CreateCertificateAuthorityReplicaConditionKeys: string[] = [
		"acm-pca:ReplicaRegion",
		"aws:ResourceTag/${TagKey}",
	];
	/** Condition keys applicable to the IssueCertificate action. */
	static readonly IssueCertificateConditionKeys: string[] = [
		"acm-pca:TemplateArn",
		"acm-pca:x509Ext/BasicConstraints/CA",
		"acm-pca:x509Ext/BasicConstraints/critical",
		"acm-pca:x509Ext/BasicConstraints/pathLen",
		"acm-pca:x509Ext/BasicConstraints/present",
		"acm-pca:x509Ext/ExtendedKeyUsage",
		"acm-pca:x509Ext/ExtendedKeyUsage/count",
		"acm-pca:x509Ext/ExtendedKeyUsage/critical",
		"acm-pca:x509Ext/ExtendedKeyUsage/present",
		"acm-pca:x509Ext/KeyUsage",
		"acm-pca:x509Ext/KeyUsage/critical",
		"acm-pca:x509Ext/KeyUsage/present",
		"acm-pca:x509Key/algorithm",
		"acm-pca:x509Key/curve",
		"acm-pca:x509Key/namedCurve",
		"acm-pca:x509Key/size",
		"acm-pca:x509SAN/DNS",
		"acm-pca:x509SAN/IP",
		"acm-pca:x509SAN/Name/CN",
		"acm-pca:x509SAN/OtherName/${OID}",
		"acm-pca:x509SAN/RFC822",
		"acm-pca:x509SAN/URI",
		"acm-pca:x509SAN/count",
		"acm-pca:x509SAN/critical",
		"acm-pca:x509SAN/present",
		"acm-pca:x509Signature/algorithm",
		"acm-pca:x509Subject/C",
		"acm-pca:x509Subject/CN",
		"acm-pca:x509Subject/O",
		"acm-pca:x509Subject/OU",
		"acm-pca:x509Subject/empty",
		"acm-pca:x509Validity/durationDays",
		"acm-pca:x509Validity/durationHours",
		"acm-pca:x509Validity/notAfter",
		"acm-pca:x509Validity/notBefore",
	];
	/** Condition keys applicable to the TagCertificateAuthority action. */
	static readonly TagCertificateAuthorityConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the UntagCertificateAuthority action. */
	static readonly UntagCertificateAuthorityConditionKeys: string[] = [
		"aws:TagKeys",
	];

	/** Condition key: acm-pca:ReplicaRegion (String) */
	static readonly REPLICA_REGION = "acm-pca:ReplicaRegion";
	/** Condition key: acm-pca:TemplateArn (ARN) */
	static readonly TEMPLATE_ARN = "acm-pca:TemplateArn";
	/** Condition key: acm-pca:x509Ext/BasicConstraints/CA (Bool) */
	static readonly X509_EXT_BASIC_CONSTRAINTS_CA =
		"acm-pca:x509Ext/BasicConstraints/CA";
	/** Condition key: acm-pca:x509Ext/BasicConstraints/critical (Bool) */
	static readonly X509_EXT_BASIC_CONSTRAINTS_CRITICAL =
		"acm-pca:x509Ext/BasicConstraints/critical";
	/** Condition key: acm-pca:x509Ext/BasicConstraints/pathLen (Numeric) */
	static readonly X509_EXT_BASIC_CONSTRAINTS_PATH_LEN =
		"acm-pca:x509Ext/BasicConstraints/pathLen";
	/** Condition key: acm-pca:x509Ext/BasicConstraints/present (Bool) */
	static readonly X509_EXT_BASIC_CONSTRAINTS_PRESENT =
		"acm-pca:x509Ext/BasicConstraints/present";
	/** Condition key: acm-pca:x509Ext/ExtendedKeyUsage (ArrayOfString) */
	static readonly X509_EXT_EXTENDED_KEY_USAGE =
		"acm-pca:x509Ext/ExtendedKeyUsage";
	/** Condition key: acm-pca:x509Ext/ExtendedKeyUsage/count (Numeric) */
	static readonly X509_EXT_EXTENDED_KEY_USAGE_COUNT =
		"acm-pca:x509Ext/ExtendedKeyUsage/count";
	/** Condition key: acm-pca:x509Ext/ExtendedKeyUsage/critical (Bool) */
	static readonly X509_EXT_EXTENDED_KEY_USAGE_CRITICAL =
		"acm-pca:x509Ext/ExtendedKeyUsage/critical";
	/** Condition key: acm-pca:x509Ext/ExtendedKeyUsage/present (Bool) */
	static readonly X509_EXT_EXTENDED_KEY_USAGE_PRESENT =
		"acm-pca:x509Ext/ExtendedKeyUsage/present";
	/** Condition key: acm-pca:x509Ext/KeyUsage (ArrayOfString) */
	static readonly X509_EXT_KEY_USAGE = "acm-pca:x509Ext/KeyUsage";
	/** Condition key: acm-pca:x509Ext/KeyUsage/critical (Bool) */
	static readonly X509_EXT_KEY_USAGE_CRITICAL =
		"acm-pca:x509Ext/KeyUsage/critical";
	/** Condition key: acm-pca:x509Ext/KeyUsage/present (Bool) */
	static readonly X509_EXT_KEY_USAGE_PRESENT =
		"acm-pca:x509Ext/KeyUsage/present";
	/** Condition key: acm-pca:x509Key/algorithm (String) */
	static readonly X509_KEY_ALGORITHM = "acm-pca:x509Key/algorithm";
	/** Condition key: acm-pca:x509Key/curve (String) */
	static readonly X509_KEY_CURVE = "acm-pca:x509Key/curve";
	/** Condition key: acm-pca:x509Key/namedCurve (Bool) */
	static readonly X509_KEY_NAMED_CURVE = "acm-pca:x509Key/namedCurve";
	/** Condition key: acm-pca:x509Key/size (Numeric) */
	static readonly X509_KEY_SIZE = "acm-pca:x509Key/size";
	/** Condition key: acm-pca:x509SAN/DNS (ArrayOfString) */
	static readonly X509_SAN_DNS = "acm-pca:x509SAN/DNS";
	/** Condition key: acm-pca:x509SAN/IP (ArrayOfIPAddress) */
	static readonly X509_SAN_IP = "acm-pca:x509SAN/IP";
	/** Condition key: acm-pca:x509SAN/Name/CN (ArrayOfString) */
	static readonly X509_SAN_NAME_CN = "acm-pca:x509SAN/Name/CN";
	/** Condition key: acm-pca:x509SAN/OtherName/${OID} (ArrayOfString) */
	static readonly X509_SAN_OTHER_NAME = "acm-pca:x509SAN/OtherName/${OID}";
	/** Condition key: acm-pca:x509SAN/RFC822 (ArrayOfString) */
	static readonly X509_SAN_RFC822 = "acm-pca:x509SAN/RFC822";
	/** Condition key: acm-pca:x509SAN/URI (ArrayOfString) */
	static readonly X509_SAN_URI = "acm-pca:x509SAN/URI";
	/** Condition key: acm-pca:x509SAN/count (Numeric) */
	static readonly X509_SAN_COUNT = "acm-pca:x509SAN/count";
	/** Condition key: acm-pca:x509SAN/critical (Bool) */
	static readonly X509_SAN_CRITICAL = "acm-pca:x509SAN/critical";
	/** Condition key: acm-pca:x509SAN/present (Bool) */
	static readonly X509_SAN_PRESENT = "acm-pca:x509SAN/present";
	/** Condition key: acm-pca:x509Signature/algorithm (String) */
	static readonly X509_SIGNATURE_ALGORITHM = "acm-pca:x509Signature/algorithm";
	/** Condition key: acm-pca:x509Subject/C (ArrayOfString) */
	static readonly X509_SUBJECT_C = "acm-pca:x509Subject/C";
	/** Condition key: acm-pca:x509Subject/CN (ArrayOfString) */
	static readonly X509_SUBJECT_CN = "acm-pca:x509Subject/CN";
	/** Condition key: acm-pca:x509Subject/O (ArrayOfString) */
	static readonly X509_SUBJECT_O = "acm-pca:x509Subject/O";
	/** Condition key: acm-pca:x509Subject/OU (ArrayOfString) */
	static readonly X509_SUBJECT_OU = "acm-pca:x509Subject/OU";
	/** Condition key: acm-pca:x509Subject/empty (Bool) */
	static readonly X509_SUBJECT_EMPTY = "acm-pca:x509Subject/empty";
	/** Condition key: acm-pca:x509Validity/durationDays (Numeric) */
	static readonly X509_VALIDITY_DURATION_DAYS =
		"acm-pca:x509Validity/durationDays";
	/** Condition key: acm-pca:x509Validity/durationHours (Numeric) */
	static readonly X509_VALIDITY_DURATION_HOURS =
		"acm-pca:x509Validity/durationHours";
	/** Condition key: acm-pca:x509Validity/notAfter (Date) */
	static readonly X509_VALIDITY_NOT_AFTER = "acm-pca:x509Validity/notAfter";
	/** Condition key: acm-pca:x509Validity/notBefore (Date) */
	static readonly X509_VALIDITY_NOT_BEFORE = "acm-pca:x509Validity/notBefore";
	/** Condition key: aws:RequestTag/${TagKey} (String) */
	static readonly AWS_REQUEST_TAG = "aws:RequestTag/${TagKey}";
	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: aws:TagKeys (ArrayOfString) */
	static readonly AWS_TAG_KEYS = "aws:TagKeys";

	/**
	 * Generates a condition block for `acm-pca:ReplicaRegion`.
	 */
	static replicaRegion(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "acm-pca:ReplicaRegion": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:TemplateArn`.
	 */
	static templateARN(value: string): Record<string, Record<string, string>> {
		return { ArnEquals: { "acm-pca:TemplateArn": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/BasicConstraints/CA`.
	 */
	static x509ExtBasicConstraintsCa(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Ext/BasicConstraints/CA": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/BasicConstraints/critical`.
	 */
	static x509ExtBasicConstraintsCritical(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Ext/BasicConstraints/critical": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/BasicConstraints/pathLen`.
	 */
	static x509ExtBasicConstraintsPathLen(
		value: number,
	): Record<string, Record<string, number>> {
		return {
			NumericEquals: { "acm-pca:x509Ext/BasicConstraints/pathLen": value },
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/BasicConstraints/present`.
	 */
	static x509ExtBasicConstraintsPresent(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Ext/BasicConstraints/present": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage`.
	 */
	static x509ExtExtendedKeyUsage(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": {
				"acm-pca:x509Ext/ExtendedKeyUsage": values,
			},
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/count`.
	 */
	static x509ExtExtendedKeyUsageCount(
		value: number,
	): Record<string, Record<string, number>> {
		return {
			NumericEquals: { "acm-pca:x509Ext/ExtendedKeyUsage/count": value },
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/critical`.
	 */
	static x509ExtExtendedKeyUsageCritical(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Ext/ExtendedKeyUsage/critical": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/present`.
	 */
	static x509ExtExtendedKeyUsagePresent(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Ext/ExtendedKeyUsage/present": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/KeyUsage`.
	 */
	static x509ExtKeyUsage(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": { "acm-pca:x509Ext/KeyUsage": values },
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/KeyUsage/critical`.
	 */
	static x509ExtKeyUsageCritical(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Ext/KeyUsage/critical": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Ext/KeyUsage/present`.
	 */
	static x509ExtKeyUsagePresent(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Ext/KeyUsage/present": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Key/algorithm`.
	 */
	static x509KeyAlgorithm(
		value: string,
	): Record<string, Record<string, string>> {
		return { StringEquals: { "acm-pca:x509Key/algorithm": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Key/curve`.
	 */
	static x509KeyCurve(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "acm-pca:x509Key/curve": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Key/namedCurve`.
	 */
	static x509KeyNamedCurve(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Key/namedCurve": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Key/size`.
	 */
	static x509KeySize(value: number): Record<string, Record<string, number>> {
		return { NumericEquals: { "acm-pca:x509Key/size": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/DNS`.
	 */
	static x509SanDNS(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return { "ForAllValues:StringEquals": { "acm-pca:x509SAN/DNS": values } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/IP`.
	 */
	static x509SanIP(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "acm-pca:x509SAN/IP": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/Name/CN`.
	 */
	static x509SanNameCn(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": { "acm-pca:x509SAN/Name/CN": values },
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/OtherName/${OID}`.
	 */
	static x509SanOtherName(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": {
				"acm-pca:x509SAN/OtherName/${OID}": values,
			},
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/RFC822`.
	 */
	static x509SanRfc822(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": { "acm-pca:x509SAN/RFC822": values },
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/URI`.
	 */
	static x509SanURI(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return { "ForAllValues:StringEquals": { "acm-pca:x509SAN/URI": values } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/count`.
	 */
	static x509SanCount(value: number): Record<string, Record<string, number>> {
		return { NumericEquals: { "acm-pca:x509SAN/count": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/critical`.
	 */
	static x509SanCritical(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509SAN/critical": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509SAN/present`.
	 */
	static x509SanPresent(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509SAN/present": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Signature/algorithm`.
	 */
	static x509SignatureAlgorithm(
		value: string,
	): Record<string, Record<string, string>> {
		return { StringEquals: { "acm-pca:x509Signature/algorithm": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Subject/C`.
	 */
	static x509SubjectC(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return { "ForAllValues:StringEquals": { "acm-pca:x509Subject/C": values } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Subject/CN`.
	 */
	static x509SubjectCn(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": { "acm-pca:x509Subject/CN": values },
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509Subject/O`.
	 */
	static x509SubjectO(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return { "ForAllValues:StringEquals": { "acm-pca:x509Subject/O": values } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Subject/OU`.
	 */
	static x509SubjectOu(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": { "acm-pca:x509Subject/OU": values },
		};
	}

	/**
	 * Generates a condition block for `acm-pca:x509Subject/empty`.
	 */
	static x509SubjectEmpty(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "acm-pca:x509Subject/empty": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Validity/durationDays`.
	 */
	static x509ValidityDurationDays(
		value: number,
	): Record<string, Record<string, number>> {
		return { NumericEquals: { "acm-pca:x509Validity/durationDays": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Validity/durationHours`.
	 */
	static x509ValidityDurationHours(
		value: number,
	): Record<string, Record<string, number>> {
		return { NumericEquals: { "acm-pca:x509Validity/durationHours": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Validity/notAfter`.
	 */
	static x509ValidityNotAfter(
		value: string,
	): Record<string, Record<string, string>> {
		return { DateEquals: { "acm-pca:x509Validity/notAfter": value } };
	}

	/**
	 * Generates a condition block for `acm-pca:x509Validity/notBefore`.
	 */
	static x509ValidityNotBefore(
		value: string,
	): Record<string, Record<string, string>> {
		return { DateEquals: { "acm-pca:x509Validity/notBefore": value } };
	}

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
