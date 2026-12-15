// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/context.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the context service.
 */
export class ContextActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "context";

	/** [Write] context:AcceptCurationProposal */
	static readonly AcceptCurationProposal = "context:AcceptCurationProposal";
	/** [Read] context:AgenticRetrieve */
	static readonly AgenticRetrieve = "context:AgenticRetrieve";
	/** [Read] context:AgenticRetrieveStream */
	static readonly AgenticRetrieveStream = "context:AgenticRetrieveStream";
	/** [PermissionManagement] context:AllowVendedLogDeliveryForResource */
	static readonly AllowVendedLogDeliveryForResource =
		"context:AllowVendedLogDeliveryForResource";
	/** [Write] context:AssociateCurationPolicy */
	static readonly AssociateCurationPolicy = "context:AssociateCurationPolicy";
	/** [Write] context:CancelOntologyInduction */
	static readonly CancelOntologyInduction = "context:CancelOntologyInduction";
	/** [Write] context:CancelTask */
	static readonly CancelTask = "context:CancelTask";
	/** [Write] context:CreateAgentContext */
	static readonly CreateAgentContext = "context:CreateAgentContext";
	/** [Write] context:CreateChangeSet */
	static readonly CreateChangeSet = "context:CreateChangeSet";
	/** [Write] context:CreateConnection */
	static readonly CreateConnection = "context:CreateConnection";
	/** [Write] context:CreateCurationPolicy */
	static readonly CreateCurationPolicy = "context:CreateCurationPolicy";
	/** [Write] context:CreateCurationPolicyVersion */
	static readonly CreateCurationPolicyVersion =
		"context:CreateCurationPolicyVersion";
	/** [Write] context:CreateOntology */
	static readonly CreateOntology = "context:CreateOntology";
	/** [Write] context:DeleteAgentContext */
	static readonly DeleteAgentContext = "context:DeleteAgentContext";
	/** [Write] context:DeleteConnection */
	static readonly DeleteConnection = "context:DeleteConnection";
	/** [Write] context:DeleteCurationPolicy */
	static readonly DeleteCurationPolicy = "context:DeleteCurationPolicy";
	/** [Write] context:DeleteEvaluation */
	static readonly DeleteEvaluation = "context:DeleteEvaluation";
	/** [Write] context:DeleteOntology */
	static readonly DeleteOntology = "context:DeleteOntology";
	/** [Write] context:DeleteOntologyInduction */
	static readonly DeleteOntologyInduction = "context:DeleteOntologyInduction";
	/** [PermissionManagement] context:DeleteResourcePolicy */
	static readonly DeleteResourcePolicy = "context:DeleteResourcePolicy";
	/** [Write] context:DisassociateCurationPolicy */
	static readonly DisassociateCurationPolicy =
		"context:DisassociateCurationPolicy";
	/** [Read] context:ExecuteSql */
	static readonly ExecuteSql = "context:ExecuteSql";
	/** [Read] context:GetAgentContext */
	static readonly actionGetAgentContext = "context:GetAgentContext";
	/** [Read] context:GetAgentContextData */
	static readonly actionGetAgentContextData = "context:GetAgentContextData";
	/** [Read] context:GetAgentContextGraph */
	static readonly actionGetAgentContextGraph = "context:GetAgentContextGraph";
	/** [Read] context:GetAgentContextStatistics */
	static readonly actionGetAgentContextStatistics =
		"context:GetAgentContextStatistics";
	/** [Read] context:GetAgentContextTraceStatistics */
	static readonly actionGetAgentContextTraceStatistics =
		"context:GetAgentContextTraceStatistics";
	/** [Read] context:GetChangeSet */
	static readonly actionGetChangeSet = "context:GetChangeSet";
	/** [Read] context:GetConnection */
	static readonly actionGetConnection = "context:GetConnection";
	/** [Read] context:GetCurationPolicy */
	static readonly actionGetCurationPolicy = "context:GetCurationPolicy";
	/** [Read] context:GetCurationProposal */
	static readonly actionGetCurationProposal = "context:GetCurationProposal";
	/** [Read] context:GetEvaluation */
	static readonly actionGetEvaluation = "context:GetEvaluation";
	/** [Read] context:GetOntology */
	static readonly actionGetOntology = "context:GetOntology";
	/** [Read] context:GetOntologyInduction */
	static readonly actionGetOntologyInduction = "context:GetOntologyInduction";
	/** [Read] context:GetResourcePolicy */
	static readonly actionGetResourcePolicy = "context:GetResourcePolicy";
	/** [Read] context:GetSampleAgentContextJob */
	static readonly actionGetSampleAgentContextJob =
		"context:GetSampleAgentContextJob";
	/** [Read] context:GetTask */
	static readonly actionGetTask = "context:GetTask";
	/** [Write] context:IngestAgentContext */
	static readonly IngestAgentContext = "context:IngestAgentContext";
	/** [List] context:ListAgentContexts */
	static readonly ListAgentContexts = "context:ListAgentContexts";
	/** [List] context:ListChangeSetOperations */
	static readonly ListChangeSetOperations = "context:ListChangeSetOperations";
	/** [List] context:ListChangeSets */
	static readonly ListChangeSets = "context:ListChangeSets";
	/** [List] context:ListConnections */
	static readonly ListConnections = "context:ListConnections";
	/** [List] context:ListCurationPolicies */
	static readonly ListCurationPolicies = "context:ListCurationPolicies";
	/** [List] context:ListCurationProposals */
	static readonly ListCurationProposals = "context:ListCurationProposals";
	/** [List] context:ListEvaluations */
	static readonly ListEvaluations = "context:ListEvaluations";
	/** [List] context:ListOntologies */
	static readonly ListOntologies = "context:ListOntologies";
	/** [List] context:ListOntologyInductions */
	static readonly ListOntologyInductions = "context:ListOntologyInductions";
	/** [Read] context:ListTagsForResource */
	static readonly ListTagsForResource = "context:ListTagsForResource";
	/** [List] context:ListTasks */
	static readonly ListTasks = "context:ListTasks";
	/** [Write] context:PassConnection */
	static readonly PassConnection = "context:PassConnection";
	/** [PermissionManagement] context:PutResourcePolicy */
	static readonly PutResourcePolicy = "context:PutResourcePolicy";
	/** [Write] context:PutTrace */
	static readonly PutTrace = "context:PutTrace";
	/** [Write] context:RejectCurationProposal */
	static readonly RejectCurationProposal = "context:RejectCurationProposal";
	/** [Read] context:SearchAgentContext */
	static readonly SearchAgentContext = "context:SearchAgentContext";
	/** [Write] context:StartEvaluation */
	static readonly StartEvaluation = "context:StartEvaluation";
	/** [Write] context:StartOntologyInduction */
	static readonly StartOntologyInduction = "context:StartOntologyInduction";
	/** [Write] context:StartSampleAgentContextJob */
	static readonly StartSampleAgentContextJob =
		"context:StartSampleAgentContextJob";
	/** [Write] context:StartTask */
	static readonly StartTask = "context:StartTask";
	/** [Tagging] context:TagResource */
	static readonly TagResource = "context:TagResource";
	/** [Read] context:TraverseAgentContext */
	static readonly TraverseAgentContext = "context:TraverseAgentContext";
	/** [Tagging] context:UntagResource */
	static readonly UntagResource = "context:UntagResource";
	/** [Write] context:UpdateAgentContext */
	static readonly UpdateAgentContext = "context:UpdateAgentContext";
	/** [Write] context:UpdateChangeSet */
	static readonly UpdateChangeSet = "context:UpdateChangeSet";
	/** [Write] context:UpdateConnection */
	static readonly UpdateConnection = "context:UpdateConnection";
	/** [Write] context:UpdateCurationPolicy */
	static readonly UpdateCurationPolicy = "context:UpdateCurationPolicy";
	/** [Write] context:UpdateOntology */
	static readonly UpdateOntology = "context:UpdateOntology";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		ContextActions.AgenticRetrieve,
		ContextActions.AgenticRetrieveStream,
		ContextActions.ExecuteSql,
		ContextActions.actionGetAgentContext,
		ContextActions.actionGetAgentContextData,
		ContextActions.actionGetAgentContextGraph,
		ContextActions.actionGetAgentContextStatistics,
		ContextActions.actionGetAgentContextTraceStatistics,
		ContextActions.actionGetChangeSet,
		ContextActions.actionGetConnection,
		ContextActions.actionGetCurationPolicy,
		ContextActions.actionGetCurationProposal,
		ContextActions.actionGetEvaluation,
		ContextActions.actionGetOntology,
		ContextActions.actionGetOntologyInduction,
		ContextActions.actionGetResourcePolicy,
		ContextActions.actionGetSampleAgentContextJob,
		ContextActions.actionGetTask,
		ContextActions.ListTagsForResource,
		ContextActions.SearchAgentContext,
		ContextActions.TraverseAgentContext,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		ContextActions.AcceptCurationProposal,
		ContextActions.AssociateCurationPolicy,
		ContextActions.CancelOntologyInduction,
		ContextActions.CancelTask,
		ContextActions.CreateAgentContext,
		ContextActions.CreateChangeSet,
		ContextActions.CreateConnection,
		ContextActions.CreateCurationPolicy,
		ContextActions.CreateCurationPolicyVersion,
		ContextActions.CreateOntology,
		ContextActions.DeleteAgentContext,
		ContextActions.DeleteConnection,
		ContextActions.DeleteCurationPolicy,
		ContextActions.DeleteEvaluation,
		ContextActions.DeleteOntology,
		ContextActions.DeleteOntologyInduction,
		ContextActions.DisassociateCurationPolicy,
		ContextActions.IngestAgentContext,
		ContextActions.PassConnection,
		ContextActions.PutTrace,
		ContextActions.RejectCurationProposal,
		ContextActions.StartEvaluation,
		ContextActions.StartOntologyInduction,
		ContextActions.StartSampleAgentContextJob,
		ContextActions.StartTask,
		ContextActions.UpdateAgentContext,
		ContextActions.UpdateChangeSet,
		ContextActions.UpdateConnection,
		ContextActions.UpdateCurationPolicy,
		ContextActions.UpdateOntology,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		ContextActions.ListAgentContexts,
		ContextActions.ListChangeSetOperations,
		ContextActions.ListChangeSets,
		ContextActions.ListConnections,
		ContextActions.ListCurationPolicies,
		ContextActions.ListCurationProposals,
		ContextActions.ListEvaluations,
		ContextActions.ListOntologies,
		ContextActions.ListOntologyInductions,
		ContextActions.ListTasks,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [
		ContextActions.AllowVendedLogDeliveryForResource,
		ContextActions.DeleteResourcePolicy,
		ContextActions.PutResourcePolicy,
	];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		ContextActions.TagResource,
		ContextActions.UntagResource,
	];
}

/**
 * Properties for building a agent-context ARN.
 */
export interface ContextAgentContextArnProps {
	/** The AgentContextId component of the ARN. */
	readonly agentContextId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a agent-context ARN.
 */
export interface ContextAgentContextArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AgentContextId component. */
	readonly agentContextId: string;
}

/**
 * Properties for building a connection ARN.
 */
export interface ContextConnectionArnProps {
	/** The ConnectionId component of the ARN. */
	readonly connectionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a connection ARN.
 */
export interface ContextConnectionArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ConnectionId component. */
	readonly connectionId: string;
}

/**
 * Properties for building a curation-policy ARN.
 */
export interface ContextCurationPolicyArnProps {
	/** The CurationPolicyId component of the ARN. */
	readonly curationPolicyId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a curation-policy ARN.
 */
export interface ContextCurationPolicyArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CurationPolicyId component. */
	readonly curationPolicyId: string;
}

/**
 * Properties for building a evaluation ARN.
 */
export interface ContextEvaluationArnProps {
	/** The AgentContextId component of the ARN. */
	readonly agentContextId: string;
	/** The EvaluationId component of the ARN. */
	readonly evaluationId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a evaluation ARN.
 */
export interface ContextEvaluationArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AgentContextId component. */
	readonly agentContextId: string;
	/** The EvaluationId component. */
	readonly evaluationId: string;
}

/**
 * Properties for building a ontology ARN.
 */
export interface ContextOntologyArnProps {
	/** The OntologyId component of the ARN. */
	readonly ontologyId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a ontology ARN.
 */
export interface ContextOntologyArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The OntologyId component. */
	readonly ontologyId: string;
}

/**
 * Properties for building a ontology-induction ARN.
 */
export interface ContextOntologyInductionArnProps {
	/** The OntologyInductionId component of the ARN. */
	readonly ontologyInductionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a ontology-induction ARN.
 */
export interface ContextOntologyInductionArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The OntologyInductionId component. */
	readonly ontologyInductionId: string;
}

/**
 * Properties for building a task ARN.
 */
export interface ContextTaskArnProps {
	/** The AgentContextId component of the ARN. */
	readonly agentContextId: string;
	/** The TaskId component of the ARN. */
	readonly taskId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a task ARN.
 */
export interface ContextTaskArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AgentContextId component. */
	readonly agentContextId: string;
	/** The TaskId component. */
	readonly taskId: string;
}

const AgentContextArnRegex =
	/^arn:(?<partition>[^:]+):context:(?<region>[^:]*):(?<account>[^:]*):agent-context\/(?<agentContextId>[^:/?]+)$/;
const ConnectionArnRegex =
	/^arn:(?<partition>[^:]+):context:(?<region>[^:]*):(?<account>[^:]*):connection\/(?<connectionId>[^:/?]+)$/;
const CurationPolicyArnRegex =
	/^arn:(?<partition>[^:]+):context:(?<region>[^:]*):(?<account>[^:]*):curation-policy\/(?<curationPolicyId>[^:/?]+)$/;
const EvaluationArnRegex =
	/^arn:(?<partition>[^:]+):context:(?<region>[^:]*):(?<account>[^:]*):agent-context\/(?<agentContextId>[^:/?]+)\/evaluation\/(?<evaluationId>[^:/?]+)$/;
const OntologyArnRegex =
	/^arn:(?<partition>[^:]+):context:(?<region>[^:]*):(?<account>[^:]*):ontology\/(?<ontologyId>[^:/?]+)$/;
const OntologyInductionArnRegex =
	/^arn:(?<partition>[^:]+):context:(?<region>[^:]*):(?<account>[^:]*):ontology-induction\/(?<ontologyInductionId>[^:/?]+)$/;
const TaskArnRegex =
	/^arn:(?<partition>[^:]+):context:(?<region>[^:]*):(?<account>[^:]*):agent-context\/(?<agentContextId>[^:/?]+)\/task\/(?<taskId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for context resources.
 */
export class ContextResources {
	/**
	 * Builds an ARN for the agent-context resource.
	 */
	static agentContext(props: ContextAgentContextArnProps): string {
		return `arn:${props.partition ?? "aws"}:context:${props.region ?? "*"}:${props.account ?? "*"}:agent-context/${props.agentContextId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the agent-context resource.
	 */
	static isValidAgentContextArn(arn: string): boolean {
		return AgentContextArnRegex.test(arn);
	}

	/**
	 * Parses a agent-context ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAgentContextArn(arn: string): ContextAgentContextArnComponents {
		const match = AgentContextArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid agent-context ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			agentContextId: match.groups!.agentContextId,
		};
	}

	/**
	 * Builds an ARN for the connection resource.
	 */
	static connection(props: ContextConnectionArnProps): string {
		return `arn:${props.partition ?? "aws"}:context:${props.region ?? "*"}:${props.account ?? "*"}:connection/${props.connectionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the connection resource.
	 */
	static isValidConnectionArn(arn: string): boolean {
		return ConnectionArnRegex.test(arn);
	}

	/**
	 * Parses a connection ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseConnectionArn(arn: string): ContextConnectionArnComponents {
		const match = ConnectionArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid connection ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			connectionId: match.groups!.connectionId,
		};
	}

	/**
	 * Builds an ARN for the curation-policy resource.
	 */
	static curationPolicy(props: ContextCurationPolicyArnProps): string {
		return `arn:${props.partition ?? "aws"}:context:${props.region ?? "*"}:${props.account ?? "*"}:curation-policy/${props.curationPolicyId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the curation-policy resource.
	 */
	static isValidCurationPolicyArn(arn: string): boolean {
		return CurationPolicyArnRegex.test(arn);
	}

	/**
	 * Parses a curation-policy ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCurationPolicyArn(
		arn: string,
	): ContextCurationPolicyArnComponents {
		const match = CurationPolicyArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid curation-policy ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			curationPolicyId: match.groups!.curationPolicyId,
		};
	}

	/**
	 * Builds an ARN for the evaluation resource.
	 */
	static evaluation(props: ContextEvaluationArnProps): string {
		return `arn:${props.partition ?? "aws"}:context:${props.region ?? "*"}:${props.account ?? "*"}:agent-context/${props.agentContextId}/evaluation/${props.evaluationId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the evaluation resource.
	 */
	static isValidEvaluationArn(arn: string): boolean {
		return EvaluationArnRegex.test(arn);
	}

	/**
	 * Parses a evaluation ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseEvaluationArn(arn: string): ContextEvaluationArnComponents {
		const match = EvaluationArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid evaluation ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			agentContextId: match.groups!.agentContextId,
			evaluationId: match.groups!.evaluationId,
		};
	}

	/**
	 * Builds an ARN for the ontology resource.
	 */
	static ontology(props: ContextOntologyArnProps): string {
		return `arn:${props.partition ?? "aws"}:context:${props.region ?? "*"}:${props.account ?? "*"}:ontology/${props.ontologyId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the ontology resource.
	 */
	static isValidOntologyArn(arn: string): boolean {
		return OntologyArnRegex.test(arn);
	}

	/**
	 * Parses a ontology ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOntologyArn(arn: string): ContextOntologyArnComponents {
		const match = OntologyArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid ontology ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			ontologyId: match.groups!.ontologyId,
		};
	}

	/**
	 * Builds an ARN for the ontology-induction resource.
	 */
	static ontologyInduction(props: ContextOntologyInductionArnProps): string {
		return `arn:${props.partition ?? "aws"}:context:${props.region ?? "*"}:${props.account ?? "*"}:ontology-induction/${props.ontologyInductionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the ontology-induction resource.
	 */
	static isValidOntologyInductionArn(arn: string): boolean {
		return OntologyInductionArnRegex.test(arn);
	}

	/**
	 * Parses a ontology-induction ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOntologyInductionArn(
		arn: string,
	): ContextOntologyInductionArnComponents {
		const match = OntologyInductionArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid ontology-induction ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			ontologyInductionId: match.groups!.ontologyInductionId,
		};
	}

	/**
	 * Builds an ARN for the task resource.
	 */
	static task(props: ContextTaskArnProps): string {
		return `arn:${props.partition ?? "aws"}:context:${props.region ?? "*"}:${props.account ?? "*"}:agent-context/${props.agentContextId}/task/${props.taskId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the task resource.
	 */
	static isValidTaskArn(arn: string): boolean {
		return TaskArnRegex.test(arn);
	}

	/**
	 * Parses a task ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseTaskArn(arn: string): ContextTaskArnComponents {
		const match = TaskArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid task ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			agentContextId: match.groups!.agentContextId,
			taskId: match.groups!.taskId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for context.
 */
export class ContextOperations {
	/** IAM actions required for the AcceptCurationProposal API call. */
	static readonly AcceptCurationProposal: string[] = [
		"context:AcceptCurationProposal",
	];
	/** IAM actions required for the AgenticRetrieve API call. */
	static readonly AgenticRetrieve: string[] = ["context:AgenticRetrieve"];
	/** IAM actions required for the AgenticRetrieveStream API call. */
	static readonly AgenticRetrieveStream: string[] = [
		"context:AgenticRetrieveStream",
	];
	/** IAM actions required for the AssociateCurationPolicy API call. */
	static readonly AssociateCurationPolicy: string[] = [
		"context:AssociateCurationPolicy",
	];
	/** IAM actions required for the CancelOntologyInduction API call. */
	static readonly CancelOntologyInduction: string[] = [
		"context:CancelOntologyInduction",
	];
	/** IAM actions required for the CancelTask API call. */
	static readonly CancelTask: string[] = ["context:CancelTask"];
	/** IAM actions required for the CreateAgentContext API call. */
	static readonly CreateAgentContext: string[] = [
		"context:AssociateCurationPolicy",
		"context:CreateAgentContext",
		"context:PassConnection",
		"iam:PassRole",
		"context:TagResource",
	];
	/** IAM actions required for the CreateChangeSet API call. */
	static readonly CreateChangeSet: string[] = ["context:CreateChangeSet"];
	/** IAM actions required for the CreateConnection API call. */
	static readonly CreateConnection: string[] = [
		"context:CreateConnection",
		"iam:PassRole",
		"context:TagResource",
	];
	/** IAM actions required for the CreateCurationPolicy API call. */
	static readonly CreateCurationPolicy: string[] = [
		"context:CreateCurationPolicy",
		"context:TagResource",
	];
	/** IAM actions required for the CreateCurationPolicyVersion API call. */
	static readonly CreateCurationPolicyVersion: string[] = [
		"context:CreateCurationPolicyVersion",
	];
	/** IAM actions required for the CreateOntology API call. */
	static readonly CreateOntology: string[] = [
		"context:CreateOntology",
		"context:TagResource",
	];
	/** IAM actions required for the DeleteAgentContext API call. */
	static readonly DeleteAgentContext: string[] = ["context:DeleteAgentContext"];
	/** IAM actions required for the DeleteConnection API call. */
	static readonly DeleteConnection: string[] = ["context:DeleteConnection"];
	/** IAM actions required for the DeleteCurationPolicy API call. */
	static readonly DeleteCurationPolicy: string[] = [
		"context:DeleteCurationPolicy",
	];
	/** IAM actions required for the DeleteOntology API call. */
	static readonly DeleteOntology: string[] = ["context:DeleteOntology"];
	/** IAM actions required for the DeleteOntologyInduction API call. */
	static readonly DeleteOntologyInduction: string[] = [
		"context:DeleteOntologyInduction",
	];
	/** IAM actions required for the DeleteResourcePolicy API call. */
	static readonly DeleteResourcePolicy: string[] = [
		"context:DeleteResourcePolicy",
	];
	/** IAM actions required for the DisassociateCurationPolicy API call. */
	static readonly DisassociateCurationPolicy: string[] = [
		"context:DisassociateCurationPolicy",
	];
	/** IAM actions required for the ExecuteSql API call. */
	static readonly ExecuteSql: string[] = ["context:ExecuteSql"];
	/** IAM actions required for the GetAgentContext API call. */
	static readonly opGetAgentContext: string[] = ["context:GetAgentContext"];
	/** IAM actions required for the GetChangeSet API call. */
	static readonly opGetChangeSet: string[] = ["context:GetChangeSet"];
	/** IAM actions required for the GetConnection API call. */
	static readonly opGetConnection: string[] = ["context:GetConnection"];
	/** IAM actions required for the GetCurationPolicy API call. */
	static readonly opGetCurationPolicy: string[] = ["context:GetCurationPolicy"];
	/** IAM actions required for the GetCurationProposal API call. */
	static readonly opGetCurationProposal: string[] = [
		"context:GetCurationProposal",
	];
	/** IAM actions required for the GetOntology API call. */
	static readonly opGetOntology: string[] = ["context:GetOntology"];
	/** IAM actions required for the GetOntologyInduction API call. */
	static readonly opGetOntologyInduction: string[] = [
		"context:GetOntologyInduction",
	];
	/** IAM actions required for the GetResourcePolicy API call. */
	static readonly opGetResourcePolicy: string[] = ["context:GetResourcePolicy"];
	/** IAM actions required for the GetTask API call. */
	static readonly opGetTask: string[] = ["context:GetTask"];
	/** IAM actions required for the ListAgentContexts API call. */
	static readonly ListAgentContexts: string[] = ["context:ListAgentContexts"];
	/** IAM actions required for the ListChangeSetOperations API call. */
	static readonly ListChangeSetOperations: string[] = [
		"context:ListChangeSetOperations",
	];
	/** IAM actions required for the ListChangeSets API call. */
	static readonly ListChangeSets: string[] = ["context:ListChangeSets"];
	/** IAM actions required for the ListConnections API call. */
	static readonly ListConnections: string[] = ["context:ListConnections"];
	/** IAM actions required for the ListCurationPolicies API call. */
	static readonly ListCurationPolicies: string[] = [
		"context:ListCurationPolicies",
	];
	/** IAM actions required for the ListCurationProposals API call. */
	static readonly ListCurationProposals: string[] = [
		"context:ListCurationProposals",
	];
	/** IAM actions required for the ListOntologies API call. */
	static readonly ListOntologies: string[] = ["context:ListOntologies"];
	/** IAM actions required for the ListOntologyInductions API call. */
	static readonly ListOntologyInductions: string[] = [
		"context:ListOntologyInductions",
	];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"context:ListTagsForResource",
	];
	/** IAM actions required for the ListTasks API call. */
	static readonly ListTasks: string[] = ["context:ListTasks"];
	/** IAM actions required for the PutResourcePolicy API call. */
	static readonly PutResourcePolicy: string[] = ["context:PutResourcePolicy"];
	/** IAM actions required for the PutTrace API call. */
	static readonly PutTrace: string[] = ["context:PutTrace"];
	/** IAM actions required for the RejectCurationProposal API call. */
	static readonly RejectCurationProposal: string[] = [
		"context:RejectCurationProposal",
	];
	/** IAM actions required for the SearchAgentContext API call. */
	static readonly SearchAgentContext: string[] = ["context:SearchAgentContext"];
	/** IAM actions required for the StartOntologyInduction API call. */
	static readonly StartOntologyInduction: string[] = [
		"context:CreateOntology",
		"context:GetOntology",
		"context:StartOntologyInduction",
		"context:TagResource",
	];
	/** IAM actions required for the StartTask API call. */
	static readonly StartTask: string[] = [
		"context:CreateChangeSet",
		"context:StartTask",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["context:TagResource"];
	/** IAM actions required for the TraverseAgentContext API call. */
	static readonly TraverseAgentContext: string[] = [
		"context:TraverseAgentContext",
	];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["context:UntagResource"];
	/** IAM actions required for the UpdateAgentContext API call. */
	static readonly UpdateAgentContext: string[] = [
		"context:PassConnection",
		"iam:PassRole",
		"context:UpdateAgentContext",
	];
	/** IAM actions required for the UpdateChangeSet API call. */
	static readonly UpdateChangeSet: string[] = ["context:UpdateChangeSet"];
	/** IAM actions required for the UpdateConnection API call. */
	static readonly UpdateConnection: string[] = [
		"iam:PassRole",
		"context:UpdateConnection",
	];
	/** IAM actions required for the UpdateCurationPolicy API call. */
	static readonly UpdateCurationPolicy: string[] = [
		"context:UpdateCurationPolicy",
	];
}

/**
 * Condition key constants and builders for context.
 */
export class ContextConditions {
	/** Condition keys applicable to the CreateAgentContext action. */
	static readonly CreateAgentContextConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateConnection action. */
	static readonly CreateConnectionConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateCurationPolicy action. */
	static readonly CreateCurationPolicyConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateOntology action. */
	static readonly CreateOntologyConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the IngestAgentContext action. */
	static readonly IngestAgentContextConditionKeys: string[] = [
		"context:SourceArn",
	];
	/** Condition keys applicable to the PassConnection action. */
	static readonly PassConnectionConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the StartOntologyInduction action. */
	static readonly StartOntologyInductionConditionKeys: string[] = [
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
	/** Condition key: context:SourceArn (ARN) */
	static readonly SOURCE_ARN = "context:SourceArn";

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

	/**
	 * Generates a condition block for `context:SourceArn`.
	 */
	static sourceARN(value: string): Record<string, Record<string, string>> {
		return { ArnEquals: { "context:SourceArn": value } };
	}
}
