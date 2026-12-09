// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/account-resolution-center.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the account-resolution-center service.
 */
export class AccountResolutionCenterActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "account-resolution-center";

	/** [Write] account-resolution-center:BatchUpdateResourceDecision */
	static readonly BatchUpdateResourceDecision =
		"account-resolution-center:BatchUpdateResourceDecision";
	/** [Write] account-resolution-center:CreateCase */
	static readonly CreateCase = "account-resolution-center:CreateCase";
	/** [Read] account-resolution-center:GetAction */
	static readonly actionGetAction = "account-resolution-center:GetAction";
	/** [Read] account-resolution-center:GetResourceDeletion */
	static readonly actionGetResourceDeletion =
		"account-resolution-center:GetResourceDeletion";
	/** [Read] account-resolution-center:GetResourceDiscovery */
	static readonly actionGetResourceDiscovery =
		"account-resolution-center:GetResourceDiscovery";
	/** [List] account-resolution-center:ListActions */
	static readonly ListActions = "account-resolution-center:ListActions";
	/** [List] account-resolution-center:ListAffectedResources */
	static readonly ListAffectedResources =
		"account-resolution-center:ListAffectedResources";
	/** [List] account-resolution-center:ListCases */
	static readonly ListCases = "account-resolution-center:ListCases";
	/** [List] account-resolution-center:ListDocuments */
	static readonly ListDocuments = "account-resolution-center:ListDocuments";
	/** [List] account-resolution-center:ListResources */
	static readonly ListResources = "account-resolution-center:ListResources";
	/** [Write] account-resolution-center:StartAccountResolution */
	static readonly StartAccountResolution =
		"account-resolution-center:StartAccountResolution";
	/** [Write] account-resolution-center:StartResourceDeletion */
	static readonly StartResourceDeletion =
		"account-resolution-center:StartResourceDeletion";
	/** [Write] account-resolution-center:StartResourceDiscovery */
	static readonly StartResourceDiscovery =
		"account-resolution-center:StartResourceDiscovery";
	/** [Write] account-resolution-center:UpdateResolution */
	static readonly UpdateResolution =
		"account-resolution-center:UpdateResolution";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		AccountResolutionCenterActions.actionGetAction,
		AccountResolutionCenterActions.actionGetResourceDeletion,
		AccountResolutionCenterActions.actionGetResourceDiscovery,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		AccountResolutionCenterActions.BatchUpdateResourceDecision,
		AccountResolutionCenterActions.CreateCase,
		AccountResolutionCenterActions.StartAccountResolution,
		AccountResolutionCenterActions.StartResourceDeletion,
		AccountResolutionCenterActions.StartResourceDiscovery,
		AccountResolutionCenterActions.UpdateResolution,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		AccountResolutionCenterActions.ListActions,
		AccountResolutionCenterActions.ListAffectedResources,
		AccountResolutionCenterActions.ListCases,
		AccountResolutionCenterActions.ListDocuments,
		AccountResolutionCenterActions.ListResources,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [];
}
