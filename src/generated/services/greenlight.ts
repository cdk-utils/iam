// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/greenlight.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the greenlight service.
 */
export class GreenlightActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "greenlight";

	/** [Read] greenlight:AnalyzePolicies */
	static readonly AnalyzePolicies = "greenlight:AnalyzePolicies";
	/** [Read] greenlight:CheckAction */
	static readonly CheckAction = "greenlight:CheckAction";
	/** [Write] greenlight:SimulatePolicies */
	static readonly SimulatePolicies = "greenlight:SimulatePolicies";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		GreenlightActions.AnalyzePolicies,
		GreenlightActions.CheckAction,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		GreenlightActions.SimulatePolicies,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [];
}

/**
 * Condition key constants and builders for greenlight.
 */
export class GreenlightConditions {
	/** Condition keys applicable to the SimulatePolicies action. */
	static readonly SimulatePoliciesConditionKeys: string[] = [
		"greenlight:SimulationEventSourceBucket",
		"greenlight:SimulationResultsBucket",
	];

	/** Condition key: greenlight:SimulationEventSourceBucket (String) */
	static readonly SIMULATION_EVENT_SOURCE_BUCKET =
		"greenlight:SimulationEventSourceBucket";
	/** Condition key: greenlight:SimulationResultsBucket (String) */
	static readonly SIMULATION_RESULTS_BUCKET =
		"greenlight:SimulationResultsBucket";

	/**
	 * Generates a condition block for `greenlight:SimulationEventSourceBucket`.
	 */
	static simulationEventSourceBucket(
		value: string,
	): Record<string, Record<string, string>> {
		return {
			StringEquals: { "greenlight:SimulationEventSourceBucket": value },
		};
	}

	/**
	 * Generates a condition block for `greenlight:SimulationResultsBucket`.
	 */
	static simulationResultsBucket(
		value: string,
	): Record<string, Record<string, string>> {
		return { StringEquals: { "greenlight:SimulationResultsBucket": value } };
	}
}
