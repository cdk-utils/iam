// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/payments.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the payments service.
 */
export class PaymentsActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "payments";

	/** [Write] payments:AcceptFinancingApplicationTerms */
	static readonly AcceptFinancingApplicationTerms =
		"payments:AcceptFinancingApplicationTerms";
	/** [Read] payments:BatchGetFinancialRecord */
	static readonly BatchGetFinancialRecord = "payments:BatchGetFinancialRecord";
	/** [Write] payments:CreateConnectedAccount */
	static readonly CreateConnectedAccount = "payments:CreateConnectedAccount";
	/** [Write] payments:CreateFinancingApplication */
	static readonly CreateFinancingApplication =
		"payments:CreateFinancingApplication";
	/** [Write] payments:CreatePaymentInstrument */
	static readonly CreatePaymentInstrument = "payments:CreatePaymentInstrument";
	/** [Write] payments:CreatePaymentsManagerIntegration */
	static readonly CreatePaymentsManagerIntegration =
		"payments:CreatePaymentsManagerIntegration";
	/** [Write] payments:CreatePaymentsManagerIntegrationUser */
	static readonly CreatePaymentsManagerIntegrationUser =
		"payments:CreatePaymentsManagerIntegrationUser";
	/** [Write] payments:DeleteConnectedAccount */
	static readonly DeleteConnectedAccount = "payments:DeleteConnectedAccount";
	/** [Write] payments:DeletePaymentInstrument */
	static readonly DeletePaymentInstrument = "payments:DeletePaymentInstrument";
	/** [Write] payments:DeletePaymentsManagerIntegration */
	static readonly DeletePaymentsManagerIntegration =
		"payments:DeletePaymentsManagerIntegration";
	/** [Write] payments:DeletePaymentsManagerIntegrationUser */
	static readonly DeletePaymentsManagerIntegrationUser =
		"payments:DeletePaymentsManagerIntegrationUser";
	/** [Read] payments:GetAccountBalance */
	static readonly actionGetAccountBalance = "payments:GetAccountBalance";
	/** [Read] payments:GetConnectedAccount */
	static readonly actionGetConnectedAccount = "payments:GetConnectedAccount";
	/** [Read] payments:GetFinancialRecord */
	static readonly actionGetFinancialRecord = "payments:GetFinancialRecord";
	/** [Read] payments:GetFinancingApplication */
	static readonly actionGetFinancingApplication =
		"payments:GetFinancingApplication";
	/** [Read] payments:GetFinancingLine */
	static readonly actionGetFinancingLine = "payments:GetFinancingLine";
	/** [Read] payments:GetFinancingLineWithdrawal */
	static readonly actionGetFinancingLineWithdrawal =
		"payments:GetFinancingLineWithdrawal";
	/** [Read] payments:GetFinancingOption */
	static readonly actionGetFinancingOption = "payments:GetFinancingOption";
	/** [Read] payments:GetPaymentInstrument */
	static readonly actionGetPaymentInstrument = "payments:GetPaymentInstrument";
	/** [Read] payments:GetPaymentStatus */
	static readonly actionGetPaymentStatus = "payments:GetPaymentStatus";
	/** [Read] payments:GetPaymentsManagerIntegration */
	static readonly actionGetPaymentsManagerIntegration =
		"payments:GetPaymentsManagerIntegration";
	/** [List] payments:ListConnectedAccounts */
	static readonly ListConnectedAccounts = "payments:ListConnectedAccounts";
	/** [List] payments:ListFinancialRecords */
	static readonly ListFinancialRecords = "payments:ListFinancialRecords";
	/** [List] payments:ListFinancingApplications */
	static readonly ListFinancingApplications =
		"payments:ListFinancingApplications";
	/** [List] payments:ListFinancingLineWithdrawals */
	static readonly ListFinancingLineWithdrawals =
		"payments:ListFinancingLineWithdrawals";
	/** [List] payments:ListFinancingLines */
	static readonly ListFinancingLines = "payments:ListFinancingLines";
	/** [List] payments:ListPaymentInstruments */
	static readonly ListPaymentInstruments = "payments:ListPaymentInstruments";
	/** [List] payments:ListPaymentPreferences */
	static readonly ListPaymentPreferences = "payments:ListPaymentPreferences";
	/** [List] payments:ListPaymentProgramOptions */
	static readonly ListPaymentProgramOptions =
		"payments:ListPaymentProgramOptions";
	/** [List] payments:ListPaymentProgramStatus */
	static readonly ListPaymentProgramStatus =
		"payments:ListPaymentProgramStatus";
	/** [List] payments:ListPaymentsManagerIntegrationUsers */
	static readonly ListPaymentsManagerIntegrationUsers =
		"payments:ListPaymentsManagerIntegrationUsers";
	/** [List] payments:ListPaymentsManagerIntegrations */
	static readonly ListPaymentsManagerIntegrations =
		"payments:ListPaymentsManagerIntegrations";
	/** [List] payments:ListTagsForResource */
	static readonly ListTagsForResource = "payments:ListTagsForResource";
	/** [Write] payments:MakePayment */
	static readonly MakePayment = "payments:MakePayment";
	/** [Tagging] payments:TagResource */
	static readonly TagResource = "payments:TagResource";
	/** [Tagging] payments:UntagResource */
	static readonly UntagResource = "payments:UntagResource";
	/** [Write] payments:UpdateFinancingApplication */
	static readonly UpdateFinancingApplication =
		"payments:UpdateFinancingApplication";
	/** [Write] payments:UpdatePaymentInstrument */
	static readonly UpdatePaymentInstrument = "payments:UpdatePaymentInstrument";
	/** [Write] payments:UpdatePaymentPreferences */
	static readonly UpdatePaymentPreferences =
		"payments:UpdatePaymentPreferences";
	/** [Write] payments:UpdatePaymentsManagerIntegration */
	static readonly UpdatePaymentsManagerIntegration =
		"payments:UpdatePaymentsManagerIntegration";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		PaymentsActions.BatchGetFinancialRecord,
		PaymentsActions.actionGetAccountBalance,
		PaymentsActions.actionGetConnectedAccount,
		PaymentsActions.actionGetFinancialRecord,
		PaymentsActions.actionGetFinancingApplication,
		PaymentsActions.actionGetFinancingLine,
		PaymentsActions.actionGetFinancingLineWithdrawal,
		PaymentsActions.actionGetFinancingOption,
		PaymentsActions.actionGetPaymentInstrument,
		PaymentsActions.actionGetPaymentStatus,
		PaymentsActions.actionGetPaymentsManagerIntegration,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		PaymentsActions.AcceptFinancingApplicationTerms,
		PaymentsActions.CreateConnectedAccount,
		PaymentsActions.CreateFinancingApplication,
		PaymentsActions.CreatePaymentInstrument,
		PaymentsActions.CreatePaymentsManagerIntegration,
		PaymentsActions.CreatePaymentsManagerIntegrationUser,
		PaymentsActions.DeleteConnectedAccount,
		PaymentsActions.DeletePaymentInstrument,
		PaymentsActions.DeletePaymentsManagerIntegration,
		PaymentsActions.DeletePaymentsManagerIntegrationUser,
		PaymentsActions.MakePayment,
		PaymentsActions.UpdateFinancingApplication,
		PaymentsActions.UpdatePaymentInstrument,
		PaymentsActions.UpdatePaymentPreferences,
		PaymentsActions.UpdatePaymentsManagerIntegration,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		PaymentsActions.ListConnectedAccounts,
		PaymentsActions.ListFinancialRecords,
		PaymentsActions.ListFinancingApplications,
		PaymentsActions.ListFinancingLineWithdrawals,
		PaymentsActions.ListFinancingLines,
		PaymentsActions.ListPaymentInstruments,
		PaymentsActions.ListPaymentPreferences,
		PaymentsActions.ListPaymentProgramOptions,
		PaymentsActions.ListPaymentProgramStatus,
		PaymentsActions.ListPaymentsManagerIntegrationUsers,
		PaymentsActions.ListPaymentsManagerIntegrations,
		PaymentsActions.ListTagsForResource,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		PaymentsActions.TagResource,
		PaymentsActions.UntagResource,
	];
}

/**
 * Properties for building a connectedaccount ARN.
 */
export interface PaymentsConnectedaccountArnProps {
	/** The ResourceId component of the ARN. */
	readonly resourceId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a connectedaccount ARN.
 */
export interface PaymentsConnectedaccountArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ResourceId component. */
	readonly resourceId: string;
}

/**
 * Properties for building a payment-instrument ARN.
 */
export interface PaymentsPaymentInstrumentArnProps {
	/** The ResourceId component of the ARN. */
	readonly resourceId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a payment-instrument ARN.
 */
export interface PaymentsPaymentInstrumentArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ResourceId component. */
	readonly resourceId: string;
}

/**
 * Properties for building a payments-manager-integration ARN.
 */
export interface PaymentsPaymentsManagerIntegrationArnProps {
	/** The IntegrationId component of the ARN. */
	readonly integrationId: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a payments-manager-integration ARN.
 */
export interface PaymentsPaymentsManagerIntegrationArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The IntegrationId component. */
	readonly integrationId: string;
}

const ConnectedaccountArnRegex =
	/^arn:(?<partition>[^:]+):payments::(?<account>[^:]*):connectedaccount\/(?<resourceId>[^:/?]+)$/;
const PaymentInstrumentArnRegex =
	/^arn:(?<partition>[^:]+):payments::(?<account>[^:]*):payment-instrument:(?<resourceId>[^:/?]+)$/;
const PaymentsManagerIntegrationArnRegex =
	/^arn:(?<partition>[^:]+):payments::(?<account>[^:]*):payments-manager-integration\/(?<integrationId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for payments resources.
 */
export class PaymentsResources {
	/**
	 * Builds an ARN for the connectedaccount resource.
	 */
	static connectedaccount(props: PaymentsConnectedaccountArnProps): string {
		return `arn:${props.partition ?? "aws"}:payments::${props.account ?? "*"}:connectedaccount/${props.resourceId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the connectedaccount resource.
	 */
	static isValidConnectedaccountArn(arn: string): boolean {
		return ConnectedaccountArnRegex.test(arn);
	}

	/**
	 * Parses a connectedaccount ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseConnectedaccountArn(
		arn: string,
	): PaymentsConnectedaccountArnComponents {
		const match = ConnectedaccountArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid connectedaccount ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			resourceId: match.groups!.resourceId,
		};
	}

	/**
	 * Builds an ARN for the payment-instrument resource.
	 */
	static paymentInstrument(props: PaymentsPaymentInstrumentArnProps): string {
		return `arn:${props.partition ?? "aws"}:payments::${props.account ?? "*"}:payment-instrument:${props.resourceId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the payment-instrument resource.
	 */
	static isValidPaymentInstrumentArn(arn: string): boolean {
		return PaymentInstrumentArnRegex.test(arn);
	}

	/**
	 * Parses a payment-instrument ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parsePaymentInstrumentArn(
		arn: string,
	): PaymentsPaymentInstrumentArnComponents {
		const match = PaymentInstrumentArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid payment-instrument ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			resourceId: match.groups!.resourceId,
		};
	}

	/**
	 * Builds an ARN for the payments-manager-integration resource.
	 */
	static paymentsManagerIntegration(
		props: PaymentsPaymentsManagerIntegrationArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:payments::${props.account ?? "*"}:payments-manager-integration/${props.integrationId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the payments-manager-integration resource.
	 */
	static isValidPaymentsManagerIntegrationArn(arn: string): boolean {
		return PaymentsManagerIntegrationArnRegex.test(arn);
	}

	/**
	 * Parses a payments-manager-integration ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parsePaymentsManagerIntegrationArn(
		arn: string,
	): PaymentsPaymentsManagerIntegrationArnComponents {
		const match = PaymentsManagerIntegrationArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid payments-manager-integration ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			integrationId: match.groups!.integrationId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for payments.
 */
export class PaymentsOperations {
	/** IAM actions required for the BatchGetFinancialRecord API call. */
	static readonly BatchGetFinancialRecord: string[] = [
		"payments:BatchGetFinancialRecord",
		"payments:GetPaymentStatus",
		"aws-portal:ViewBilling",
	];
	/** IAM actions required for the GetAccountBalance API call. */
	static readonly opGetAccountBalance: string[] = [
		"payments:GetAccountBalance",
		"payments:GetPaymentStatus",
		"aws-portal:ViewBilling",
	];
	/** IAM actions required for the GetFinancialRecord API call. */
	static readonly opGetFinancialRecord: string[] = [
		"payments:GetFinancialRecord",
		"payments:GetPaymentStatus",
		"aws-portal:ViewBilling",
	];
	/** IAM actions required for the GetPaymentInstrument API call. */
	static readonly opGetPaymentInstrument: string[] = [
		"payments:GetPaymentInstrument",
		"aws-portal:ViewPaymentMethods",
	];
	/** IAM actions required for the ListFinancialRecords API call. */
	static readonly ListFinancialRecords: string[] = [
		"payments:GetPaymentStatus",
		"payments:ListFinancialRecords",
		"aws-portal:ViewBilling",
	];
	/** IAM actions required for the ListPaymentInstruments API call. */
	static readonly ListPaymentInstruments: string[] = [
		"payments:ListPaymentInstruments",
		"aws-portal:ViewPaymentMethods",
	];
}

/**
 * Condition key constants and builders for payments.
 */
export class PaymentsConditions {
	/** Condition keys applicable to the CreateConnectedAccount action. */
	static readonly CreateConnectedAccountConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreatePaymentInstrument action. */
	static readonly CreatePaymentInstrumentConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreatePaymentsManagerIntegration action. */
	static readonly CreatePaymentsManagerIntegrationConditionKeys: string[] = [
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
