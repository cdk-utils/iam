// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/aws-catalog.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the aws-catalog service.
 */
export class AWSCatalogActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "aws-catalog";

	/** [Read] aws-catalog:GetCatalogDiscovery */
	static readonly actionGetCatalogDiscovery = "aws-catalog:GetCatalogDiscovery";
	/** [Write] aws-catalog:PutCatalogDiscovery */
	static readonly PutCatalogDiscovery = "aws-catalog:PutCatalogDiscovery";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		AWSCatalogActions.actionGetCatalogDiscovery,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		AWSCatalogActions.PutCatalogDiscovery,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [];
}
