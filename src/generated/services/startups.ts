// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/startups.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the startups service.
 */
export class StartupsActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "startups";

	/** [Read] startups:GetBenefitRedemption */
	static readonly actionGetBenefitRedemption = "startups:GetBenefitRedemption";
	/** [Read] startups:GetSpendSummary */
	static readonly actionGetSpendSummary = "startups:GetSpendSummary";
	/** [List] startups:ListBenefitRedemptions */
	static readonly ListBenefitRedemptions = "startups:ListBenefitRedemptions";
	/** [Write] startups:StartBenefitRedemption */
	static readonly StartBenefitRedemption = "startups:StartBenefitRedemption";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		StartupsActions.actionGetBenefitRedemption,
		StartupsActions.actionGetSpendSummary,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		StartupsActions.StartBenefitRedemption,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		StartupsActions.ListBenefitRedemptions,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [];
}

/**
 * Properties for building a benefit-redemption ARN.
 */
export interface StartupsBenefitRedemptionArnProps {
	/** The BenefitRedemptionId component of the ARN. */
	readonly benefitRedemptionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a benefit-redemption ARN.
 */
export interface StartupsBenefitRedemptionArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The BenefitRedemptionId component. */
	readonly benefitRedemptionId: string;
}

const BenefitRedemptionArnRegex =
	/^arn:(?<partition>[^:]+):startups:(?<region>[^:]*):(?<account>[^:]*):benefit-redemption\/(?<benefitRedemptionId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for startups resources.
 */
export class StartupsResources {
	/**
	 * Builds an ARN for the benefit-redemption resource.
	 */
	static benefitRedemption(props: StartupsBenefitRedemptionArnProps): string {
		return `arn:${props.partition ?? "aws"}:startups:${props.region ?? "*"}:${props.account ?? "*"}:benefit-redemption/${props.benefitRedemptionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the benefit-redemption resource.
	 */
	static isValidBenefitRedemptionArn(arn: string): boolean {
		return BenefitRedemptionArnRegex.test(arn);
	}

	/**
	 * Parses a benefit-redemption ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseBenefitRedemptionArn(
		arn: string,
	): StartupsBenefitRedemptionArnComponents {
		const match = BenefitRedemptionArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid benefit-redemption ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			benefitRedemptionId: match.groups!.benefitRedemptionId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for startups.
 */
export class StartupsOperations {
	/** IAM actions required for the GetSpendSummary API call. */
	static readonly opGetSpendSummary: string[] = ["startups:GetSpendSummary"];
}
