// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/appmonetization.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the appmonetization service.
 */
export class AppmonetizationActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "appmonetization";

	/** [Write] appmonetization:AllowVendedLogDeliveryForResource */
	static readonly AllowVendedLogDeliveryForResource =
		"appmonetization:AllowVendedLogDeliveryForResource";
	/** [Write] appmonetization:ArchiveMetric */
	static readonly ArchiveMetric = "appmonetization:ArchiveMetric";
	/** [Write] appmonetization:ArchivePlan */
	static readonly ArchivePlan = "appmonetization:ArchivePlan";
	/** [Write] appmonetization:CancelSubscription */
	static readonly CancelSubscription = "appmonetization:CancelSubscription";
	/** [Write] appmonetization:CreateApp */
	static readonly CreateApp = "appmonetization:CreateApp";
	/** [Write] appmonetization:CreateAppPaymentRegistration */
	static readonly CreateAppPaymentRegistration =
		"appmonetization:CreateAppPaymentRegistration";
	/** [Write] appmonetization:CreateBillingPortalSession */
	static readonly CreateBillingPortalSession =
		"appmonetization:CreateBillingPortalSession";
	/** [Write] appmonetization:CreateMetric */
	static readonly CreateMetric = "appmonetization:CreateMetric";
	/** [Write] appmonetization:CreateOneTimeCheckoutSession */
	static readonly CreateOneTimeCheckoutSession =
		"appmonetization:CreateOneTimeCheckoutSession";
	/** [Write] appmonetization:CreateOneTimePrice */
	static readonly CreateOneTimePrice = "appmonetization:CreateOneTimePrice";
	/** [Write] appmonetization:CreatePlan */
	static readonly CreatePlan = "appmonetization:CreatePlan";
	/** [Write] appmonetization:CreateSubscriptionCheckoutSession */
	static readonly CreateSubscriptionCheckoutSession =
		"appmonetization:CreateSubscriptionCheckoutSession";
	/** [Write] appmonetization:DeleteApp */
	static readonly DeleteApp = "appmonetization:DeleteApp";
	/** [Write] appmonetization:DeleteOneTimePrice */
	static readonly DeleteOneTimePrice = "appmonetization:DeleteOneTimePrice";
	/** [Write] appmonetization:DeleteThirdPartyCost */
	static readonly DeleteThirdPartyCost = "appmonetization:DeleteThirdPartyCost";
	/** [Read] appmonetization:GetApp */
	static readonly actionGetApp = "appmonetization:GetApp";
	/** [Read] appmonetization:GetAppInfraCostSummary */
	static readonly actionGetAppInfraCostSummary =
		"appmonetization:GetAppInfraCostSummary";
	/** [Read] appmonetization:GetAppPaymentRegistration */
	static readonly actionGetAppPaymentRegistration =
		"appmonetization:GetAppPaymentRegistration";
	/** [Read] appmonetization:GetAppRevenueSummary */
	static readonly actionGetAppRevenueSummary =
		"appmonetization:GetAppRevenueSummary";
	/** [Read] appmonetization:GetAppSubscriptionSummary */
	static readonly actionGetAppSubscriptionSummary =
		"appmonetization:GetAppSubscriptionSummary";
	/** [Read] appmonetization:GetAppUsageSummary */
	static readonly actionGetAppUsageSummary =
		"appmonetization:GetAppUsageSummary";
	/** [Write] appmonetization:GetEntitlementDecision */
	static readonly actionGetEntitlementDecision =
		"appmonetization:GetEntitlementDecision";
	/** [Read] appmonetization:GetMetric */
	static readonly actionGetMetric = "appmonetization:GetMetric";
	/** [Read] appmonetization:GetMetricUsage */
	static readonly actionGetMetricUsage = "appmonetization:GetMetricUsage";
	/** [Read] appmonetization:GetOneTimePrice */
	static readonly actionGetOneTimePrice = "appmonetization:GetOneTimePrice";
	/** [Read] appmonetization:GetPlan */
	static readonly actionGetPlan = "appmonetization:GetPlan";
	/** [Read] appmonetization:GetPlanRecommendation */
	static readonly actionGetPlanRecommendation =
		"appmonetization:GetPlanRecommendation";
	/** [Read] appmonetization:GetSubscription */
	static readonly actionGetSubscription = "appmonetization:GetSubscription";
	/** [Read] appmonetization:GetSubscriptionHistory */
	static readonly actionGetSubscriptionHistory =
		"appmonetization:GetSubscriptionHistory";
	/** [Read] appmonetization:GetThirdPartyCost */
	static readonly actionGetThirdPartyCost = "appmonetization:GetThirdPartyCost";
	/** [Read] appmonetization:ListApps */
	static readonly ListApps = "appmonetization:ListApps";
	/** [Read] appmonetization:ListMetrics */
	static readonly ListMetrics = "appmonetization:ListMetrics";
	/** [Read] appmonetization:ListOneTimePrices */
	static readonly ListOneTimePrices = "appmonetization:ListOneTimePrices";
	/** [Read] appmonetization:ListPlans */
	static readonly ListPlans = "appmonetization:ListPlans";
	/** [Read] appmonetization:ListSubscriptions */
	static readonly ListSubscriptions = "appmonetization:ListSubscriptions";
	/** [Read] appmonetization:ListTagsForResource */
	static readonly ListTagsForResource = "appmonetization:ListTagsForResource";
	/** [Read] appmonetization:ListThirdPartyCosts */
	static readonly ListThirdPartyCosts = "appmonetization:ListThirdPartyCosts";
	/** [Write] appmonetization:PublishDraft */
	static readonly PublishDraft = "appmonetization:PublishDraft";
	/** [Write] appmonetization:PutAwsServiceEvent */
	static readonly PutAwsServiceEvent = "appmonetization:PutAwsServiceEvent";
	/** [Write] appmonetization:PutCustomCharges */
	static readonly PutCustomCharges = "appmonetization:PutCustomCharges";
	/** [Write] appmonetization:PutEvent */
	static readonly PutEvent = "appmonetization:PutEvent";
	/** [Write] appmonetization:PutThirdPartyCost */
	static readonly PutThirdPartyCost = "appmonetization:PutThirdPartyCost";
	/** [Tagging] appmonetization:TagResource */
	static readonly TagResource = "appmonetization:TagResource";
	/** [Tagging] appmonetization:UntagResource */
	static readonly UntagResource = "appmonetization:UntagResource";
	/** [Write] appmonetization:UpdateApp */
	static readonly UpdateApp = "appmonetization:UpdateApp";
	/** [Write] appmonetization:UpdateAppPaymentRegistration */
	static readonly UpdateAppPaymentRegistration =
		"appmonetization:UpdateAppPaymentRegistration";
	/** [Write] appmonetization:UpdateMetric */
	static readonly UpdateMetric = "appmonetization:UpdateMetric";
	/** [Write] appmonetization:UpdateOneTimePrice */
	static readonly UpdateOneTimePrice = "appmonetization:UpdateOneTimePrice";
	/** [Write] appmonetization:UpdatePlan */
	static readonly UpdatePlan = "appmonetization:UpdatePlan";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		AppmonetizationActions.actionGetApp,
		AppmonetizationActions.actionGetAppInfraCostSummary,
		AppmonetizationActions.actionGetAppPaymentRegistration,
		AppmonetizationActions.actionGetAppRevenueSummary,
		AppmonetizationActions.actionGetAppSubscriptionSummary,
		AppmonetizationActions.actionGetAppUsageSummary,
		AppmonetizationActions.actionGetMetric,
		AppmonetizationActions.actionGetMetricUsage,
		AppmonetizationActions.actionGetOneTimePrice,
		AppmonetizationActions.actionGetPlan,
		AppmonetizationActions.actionGetPlanRecommendation,
		AppmonetizationActions.actionGetSubscription,
		AppmonetizationActions.actionGetSubscriptionHistory,
		AppmonetizationActions.actionGetThirdPartyCost,
		AppmonetizationActions.ListApps,
		AppmonetizationActions.ListMetrics,
		AppmonetizationActions.ListOneTimePrices,
		AppmonetizationActions.ListPlans,
		AppmonetizationActions.ListSubscriptions,
		AppmonetizationActions.ListTagsForResource,
		AppmonetizationActions.ListThirdPartyCosts,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		AppmonetizationActions.AllowVendedLogDeliveryForResource,
		AppmonetizationActions.ArchiveMetric,
		AppmonetizationActions.ArchivePlan,
		AppmonetizationActions.CancelSubscription,
		AppmonetizationActions.CreateApp,
		AppmonetizationActions.CreateAppPaymentRegistration,
		AppmonetizationActions.CreateBillingPortalSession,
		AppmonetizationActions.CreateMetric,
		AppmonetizationActions.CreateOneTimeCheckoutSession,
		AppmonetizationActions.CreateOneTimePrice,
		AppmonetizationActions.CreatePlan,
		AppmonetizationActions.CreateSubscriptionCheckoutSession,
		AppmonetizationActions.DeleteApp,
		AppmonetizationActions.DeleteOneTimePrice,
		AppmonetizationActions.DeleteThirdPartyCost,
		AppmonetizationActions.actionGetEntitlementDecision,
		AppmonetizationActions.PublishDraft,
		AppmonetizationActions.PutAwsServiceEvent,
		AppmonetizationActions.PutCustomCharges,
		AppmonetizationActions.PutEvent,
		AppmonetizationActions.PutThirdPartyCost,
		AppmonetizationActions.UpdateApp,
		AppmonetizationActions.UpdateAppPaymentRegistration,
		AppmonetizationActions.UpdateMetric,
		AppmonetizationActions.UpdateOneTimePrice,
		AppmonetizationActions.UpdatePlan,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		AppmonetizationActions.TagResource,
		AppmonetizationActions.UntagResource,
	];
}

/**
 * Properties for building a apps ARN.
 */
export interface AppmonetizationAppsArnProps {
	/** The AppId component of the ARN. */
	readonly appId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a apps ARN.
 */
export interface AppmonetizationAppsArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AppId component. */
	readonly appId: string;
}

/**
 * Properties for building a metrics ARN.
 */
export interface AppmonetizationMetricsArnProps {
	/** The AppId component of the ARN. */
	readonly appId: string;
	/** The MetricId component of the ARN. */
	readonly metricId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a metrics ARN.
 */
export interface AppmonetizationMetricsArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AppId component. */
	readonly appId: string;
	/** The MetricId component. */
	readonly metricId: string;
}

/**
 * Properties for building a one-time-price ARN.
 */
export interface AppmonetizationOneTimePriceArnProps {
	/** The AppId component of the ARN. */
	readonly appId: string;
	/** The OneTimePriceId component of the ARN. */
	readonly oneTimePriceId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a one-time-price ARN.
 */
export interface AppmonetizationOneTimePriceArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AppId component. */
	readonly appId: string;
	/** The OneTimePriceId component. */
	readonly oneTimePriceId: string;
}

/**
 * Properties for building a plans ARN.
 */
export interface AppmonetizationPlansArnProps {
	/** The AppId component of the ARN. */
	readonly appId: string;
	/** The PlanId component of the ARN. */
	readonly planId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a plans ARN.
 */
export interface AppmonetizationPlansArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AppId component. */
	readonly appId: string;
	/** The PlanId component. */
	readonly planId: string;
}

const AppsArnRegex =
	/^arn:(?<partition>[^:]+):appmonetization:(?<region>[^:]*):(?<account>[^:]*):apps\/(?<appId>[^:/?]+)$/;
const MetricsArnRegex =
	/^arn:(?<partition>[^:]+):appmonetization:(?<region>[^:]*):(?<account>[^:]*):apps\/(?<appId>[^:/?]+)\/metrics\/(?<metricId>[^:/?]+)$/;
const OneTimePriceArnRegex =
	/^arn:(?<partition>[^:]+):appmonetization:(?<region>[^:]*):(?<account>[^:]*):apps\/(?<appId>[^:/?]+)\/one-time-price\/(?<oneTimePriceId>[^:/?]+)$/;
const PlansArnRegex =
	/^arn:(?<partition>[^:]+):appmonetization:(?<region>[^:]*):(?<account>[^:]*):apps\/(?<appId>[^:/?]+)\/plans\/(?<planId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for appmonetization resources.
 */
export class AppmonetizationResources {
	/**
	 * Builds an ARN for the apps resource.
	 */
	static apps(props: AppmonetizationAppsArnProps): string {
		return `arn:${props.partition ?? "aws"}:appmonetization:${props.region ?? "*"}:${props.account ?? "*"}:apps/${props.appId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the apps resource.
	 */
	static isValidAppsArn(arn: string): boolean {
		return AppsArnRegex.test(arn);
	}

	/**
	 * Parses a apps ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAppsArn(arn: string): AppmonetizationAppsArnComponents {
		const match = AppsArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid apps ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			appId: match.groups!.appId,
		};
	}

	/**
	 * Builds an ARN for the metrics resource.
	 */
	static metrics(props: AppmonetizationMetricsArnProps): string {
		return `arn:${props.partition ?? "aws"}:appmonetization:${props.region ?? "*"}:${props.account ?? "*"}:apps/${props.appId}/metrics/${props.metricId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the metrics resource.
	 */
	static isValidMetricsArn(arn: string): boolean {
		return MetricsArnRegex.test(arn);
	}

	/**
	 * Parses a metrics ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseMetricsArn(arn: string): AppmonetizationMetricsArnComponents {
		const match = MetricsArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid metrics ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			appId: match.groups!.appId,
			metricId: match.groups!.metricId,
		};
	}

	/**
	 * Builds an ARN for the one-time-price resource.
	 */
	static oneTimePrice(props: AppmonetizationOneTimePriceArnProps): string {
		return `arn:${props.partition ?? "aws"}:appmonetization:${props.region ?? "*"}:${props.account ?? "*"}:apps/${props.appId}/one-time-price/${props.oneTimePriceId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the one-time-price resource.
	 */
	static isValidOneTimePriceArn(arn: string): boolean {
		return OneTimePriceArnRegex.test(arn);
	}

	/**
	 * Parses a one-time-price ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOneTimePriceArn(
		arn: string,
	): AppmonetizationOneTimePriceArnComponents {
		const match = OneTimePriceArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid one-time-price ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			appId: match.groups!.appId,
			oneTimePriceId: match.groups!.oneTimePriceId,
		};
	}

	/**
	 * Builds an ARN for the plans resource.
	 */
	static plans(props: AppmonetizationPlansArnProps): string {
		return `arn:${props.partition ?? "aws"}:appmonetization:${props.region ?? "*"}:${props.account ?? "*"}:apps/${props.appId}/plans/${props.planId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the plans resource.
	 */
	static isValidPlansArn(arn: string): boolean {
		return PlansArnRegex.test(arn);
	}

	/**
	 * Parses a plans ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parsePlansArn(arn: string): AppmonetizationPlansArnComponents {
		const match = PlansArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid plans ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			appId: match.groups!.appId,
			planId: match.groups!.planId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for appmonetization.
 */
export class AppmonetizationOperations {
	/** IAM actions required for the ArchiveMetric API call. */
	static readonly ArchiveMetric: string[] = ["appmonetization:ArchiveMetric"];
	/** IAM actions required for the ArchivePlan API call. */
	static readonly ArchivePlan: string[] = ["appmonetization:ArchivePlan"];
	/** IAM actions required for the CancelSubscription API call. */
	static readonly CancelSubscription: string[] = [
		"appmonetization:CancelSubscription",
	];
	/** IAM actions required for the CreateApp API call. */
	static readonly CreateApp: string[] = [
		"appmonetization:CreateApp",
		"iam:PassRole",
		"appmonetization:TagResource",
	];
	/** IAM actions required for the CreateAppPaymentRegistration API call. */
	static readonly CreateAppPaymentRegistration: string[] = [
		"appmonetization:CreateAppPaymentRegistration",
	];
	/** IAM actions required for the CreateBillingPortalSession API call. */
	static readonly CreateBillingPortalSession: string[] = [
		"appmonetization:CreateBillingPortalSession",
	];
	/** IAM actions required for the CreateMetric API call. */
	static readonly CreateMetric: string[] = [
		"appmonetization:CreateMetric",
		"appmonetization:TagResource",
	];
	/** IAM actions required for the CreateOneTimeCheckoutSession API call. */
	static readonly CreateOneTimeCheckoutSession: string[] = [
		"appmonetization:CreateOneTimeCheckoutSession",
	];
	/** IAM actions required for the CreateOneTimePrice API call. */
	static readonly CreateOneTimePrice: string[] = [
		"appmonetization:CreateOneTimePrice",
		"appmonetization:TagResource",
	];
	/** IAM actions required for the CreatePlan API call. */
	static readonly CreatePlan: string[] = [
		"appmonetization:CreatePlan",
		"appmonetization:TagResource",
	];
	/** IAM actions required for the CreateSubscriptionCheckoutSession API call. */
	static readonly CreateSubscriptionCheckoutSession: string[] = [
		"appmonetization:CreateSubscriptionCheckoutSession",
	];
	/** IAM actions required for the DeleteApp API call. */
	static readonly DeleteApp: string[] = ["appmonetization:DeleteApp"];
	/** IAM actions required for the DeleteOneTimePrice API call. */
	static readonly DeleteOneTimePrice: string[] = [
		"appmonetization:DeleteOneTimePrice",
	];
	/** IAM actions required for the DeleteThirdPartyCost API call. */
	static readonly DeleteThirdPartyCost: string[] = [
		"appmonetization:DeleteThirdPartyCost",
	];
	/** IAM actions required for the GetApp API call. */
	static readonly opGetApp: string[] = ["appmonetization:GetApp"];
	/** IAM actions required for the GetAppInfraCostSummary API call. */
	static readonly opGetAppInfraCostSummary: string[] = [
		"appmonetization:GetAppInfraCostSummary",
		"ce:GetCostAndUsage",
	];
	/** IAM actions required for the GetAppPaymentRegistration API call. */
	static readonly opGetAppPaymentRegistration: string[] = [
		"appmonetization:GetAppPaymentRegistration",
	];
	/** IAM actions required for the GetAppRevenueSummary API call. */
	static readonly opGetAppRevenueSummary: string[] = [
		"appmonetization:GetAppRevenueSummary",
	];
	/** IAM actions required for the GetAppSubscriptionSummary API call. */
	static readonly opGetAppSubscriptionSummary: string[] = [
		"appmonetization:GetAppSubscriptionSummary",
	];
	/** IAM actions required for the GetAppUsageSummary API call. */
	static readonly opGetAppUsageSummary: string[] = [
		"appmonetization:GetAppUsageSummary",
	];
	/** IAM actions required for the GetEntitlementDecision API call. */
	static readonly opGetEntitlementDecision: string[] = [
		"appmonetization:GetEntitlementDecision",
	];
	/** IAM actions required for the GetMetric API call. */
	static readonly opGetMetric: string[] = ["appmonetization:GetMetric"];
	/** IAM actions required for the GetMetricUsage API call. */
	static readonly opGetMetricUsage: string[] = [
		"appmonetization:GetMetricUsage",
	];
	/** IAM actions required for the GetOneTimePrice API call. */
	static readonly opGetOneTimePrice: string[] = [
		"appmonetization:GetOneTimePrice",
	];
	/** IAM actions required for the GetPlan API call. */
	static readonly opGetPlan: string[] = ["appmonetization:GetPlan"];
	/** IAM actions required for the GetPlanRecommendation API call. */
	static readonly opGetPlanRecommendation: string[] = [
		"appmonetization:GetPlanRecommendation",
	];
	/** IAM actions required for the GetSubscription API call. */
	static readonly opGetSubscription: string[] = [
		"appmonetization:GetSubscription",
	];
	/** IAM actions required for the GetSubscriptionHistory API call. */
	static readonly opGetSubscriptionHistory: string[] = [
		"appmonetization:GetSubscriptionHistory",
	];
	/** IAM actions required for the GetThirdPartyCost API call. */
	static readonly opGetThirdPartyCost: string[] = [
		"appmonetization:GetThirdPartyCost",
	];
	/** IAM actions required for the ListApps API call. */
	static readonly ListApps: string[] = ["appmonetization:ListApps"];
	/** IAM actions required for the ListMetrics API call. */
	static readonly ListMetrics: string[] = ["appmonetization:ListMetrics"];
	/** IAM actions required for the ListOneTimePrices API call. */
	static readonly ListOneTimePrices: string[] = [
		"appmonetization:ListOneTimePrices",
	];
	/** IAM actions required for the ListPlans API call. */
	static readonly ListPlans: string[] = ["appmonetization:ListPlans"];
	/** IAM actions required for the ListSubscriptions API call. */
	static readonly ListSubscriptions: string[] = [
		"appmonetization:ListSubscriptions",
	];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"appmonetization:ListTagsForResource",
	];
	/** IAM actions required for the ListThirdPartyCosts API call. */
	static readonly ListThirdPartyCosts: string[] = [
		"appmonetization:ListThirdPartyCosts",
	];
	/** IAM actions required for the PublishDraft API call. */
	static readonly PublishDraft: string[] = ["appmonetization:PublishDraft"];
	/** IAM actions required for the PutAwsServiceEvent API call. */
	static readonly PutAwsServiceEvent: string[] = [
		"appmonetization:PutAwsServiceEvent",
	];
	/** IAM actions required for the PutCustomCharges API call. */
	static readonly PutCustomCharges: string[] = [
		"appmonetization:PutCustomCharges",
	];
	/** IAM actions required for the PutEvent API call. */
	static readonly PutEvent: string[] = ["appmonetization:PutEvent"];
	/** IAM actions required for the PutThirdPartyCost API call. */
	static readonly PutThirdPartyCost: string[] = [
		"appmonetization:PutThirdPartyCost",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["appmonetization:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["appmonetization:UntagResource"];
	/** IAM actions required for the UpdateApp API call. */
	static readonly UpdateApp: string[] = [
		"iam:PassRole",
		"appmonetization:UpdateApp",
	];
	/** IAM actions required for the UpdateAppPaymentRegistration API call. */
	static readonly UpdateAppPaymentRegistration: string[] = [
		"appmonetization:UpdateAppPaymentRegistration",
	];
	/** IAM actions required for the UpdateMetric API call. */
	static readonly UpdateMetric: string[] = ["appmonetization:UpdateMetric"];
	/** IAM actions required for the UpdateOneTimePrice API call. */
	static readonly UpdateOneTimePrice: string[] = [
		"appmonetization:UpdateOneTimePrice",
	];
	/** IAM actions required for the UpdatePlan API call. */
	static readonly UpdatePlan: string[] = ["appmonetization:UpdatePlan"];
}

/**
 * Condition key constants and builders for appmonetization.
 */
export class AppmonetizationConditions {
	/** Condition keys applicable to the CreateApp action. */
	static readonly CreateAppConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateMetric action. */
	static readonly CreateMetricConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateOneTimePrice action. */
	static readonly CreateOneTimePriceConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreatePlan action. */
	static readonly CreatePlanConditionKeys: string[] = [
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
