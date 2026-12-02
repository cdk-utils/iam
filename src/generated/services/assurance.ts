// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/assurance.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the assurance service.
 */
export class AssuranceActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "assurance";

	/** [Write] assurance:AcceptInvitation */
	static readonly AcceptInvitation = "assurance:AcceptInvitation";
	/** [Write] assurance:AssignPermissionSet */
	static readonly AssignPermissionSet = "assurance:AssignPermissionSet";
	/** [Read] assurance:BatchGetComment */
	static readonly BatchGetComment = "assurance:BatchGetComment";
	/** [Read] assurance:BatchGetControl */
	static readonly BatchGetControl = "assurance:BatchGetControl";
	/** [Read] assurance:BatchGetTask */
	static readonly BatchGetTask = "assurance:BatchGetTask";
	/** [Write] assurance:Chat */
	static readonly Chat = "assurance:Chat";
	/** [Write] assurance:CreateAnnotation */
	static readonly CreateAnnotation = "assurance:CreateAnnotation";
	/** [Write] assurance:CreateComment */
	static readonly CreateComment = "assurance:CreateComment";
	/** [Write] assurance:CreateControl */
	static readonly CreateControl = "assurance:CreateControl";
	/** [Write] assurance:CreateControlGroup */
	static readonly CreateControlGroup = "assurance:CreateControlGroup";
	/** [Write] assurance:CreateEnvironment */
	static readonly CreateEnvironment = "assurance:CreateEnvironment";
	/** [Write] assurance:CreateEnvironmentConnection */
	static readonly CreateEnvironmentConnection =
		"assurance:CreateEnvironmentConnection";
	/** [Write] assurance:CreateFramework */
	static readonly CreateFramework = "assurance:CreateFramework";
	/** [Write] assurance:CreateInvitation */
	static readonly CreateInvitation = "assurance:CreateInvitation";
	/** [Write] assurance:CreatePermissionSet */
	static readonly CreatePermissionSet = "assurance:CreatePermissionSet";
	/** [Write] assurance:CreateProject */
	static readonly CreateProject = "assurance:CreateProject";
	/** [Write] assurance:CreateTask */
	static readonly CreateTask = "assurance:CreateTask";
	/** [Write] assurance:DeleteAnnotation */
	static readonly DeleteAnnotation = "assurance:DeleteAnnotation";
	/** [Write] assurance:DeleteComment */
	static readonly DeleteComment = "assurance:DeleteComment";
	/** [Write] assurance:DeleteControl */
	static readonly DeleteControl = "assurance:DeleteControl";
	/** [Write] assurance:DeleteControlGroup */
	static readonly DeleteControlGroup = "assurance:DeleteControlGroup";
	/** [Write] assurance:DeleteEnvironment */
	static readonly DeleteEnvironment = "assurance:DeleteEnvironment";
	/** [Write] assurance:DeleteEnvironmentConnection */
	static readonly DeleteEnvironmentConnection =
		"assurance:DeleteEnvironmentConnection";
	/** [Write] assurance:DeleteEvidence */
	static readonly DeleteEvidence = "assurance:DeleteEvidence";
	/** [Write] assurance:DeleteFramework */
	static readonly DeleteFramework = "assurance:DeleteFramework";
	/** [Write] assurance:DeleteInvitation */
	static readonly DeleteInvitation = "assurance:DeleteInvitation";
	/** [Write] assurance:DeletePermissionSet */
	static readonly DeletePermissionSet = "assurance:DeletePermissionSet";
	/** [Write] assurance:DeleteProject */
	static readonly DeleteProject = "assurance:DeleteProject";
	/** [Write] assurance:DeregisterOrganizationDelegatedAdmin */
	static readonly DeregisterOrganizationDelegatedAdmin =
		"assurance:DeregisterOrganizationDelegatedAdmin";
	/** [Write] assurance:DisableFramework */
	static readonly DisableFramework = "assurance:DisableFramework";
	/** [Write] assurance:EnableFramework */
	static readonly EnableFramework = "assurance:EnableFramework";
	/** [Read] assurance:GetAnnotation */
	static readonly actionGetAnnotation = "assurance:GetAnnotation";
	/** [Read] assurance:GetAssessment */
	static readonly actionGetAssessment = "assurance:GetAssessment";
	/** [Read] assurance:GetAssessmentReportContent */
	static readonly actionGetAssessmentReportContent =
		"assurance:GetAssessmentReportContent";
	/** [Read] assurance:GetAssessmentReportExport */
	static readonly actionGetAssessmentReportExport =
		"assurance:GetAssessmentReportExport";
	/** [Read] assurance:GetChatMessages */
	static readonly actionGetChatMessages = "assurance:GetChatMessages";
	/** [Read] assurance:GetComment */
	static readonly actionGetComment = "assurance:GetComment";
	/** [Read] assurance:GetControl */
	static readonly actionGetControl = "assurance:GetControl";
	/** [Read] assurance:GetControlGroup */
	static readonly actionGetControlGroup = "assurance:GetControlGroup";
	/** [Read] assurance:GetControlStatus */
	static readonly actionGetControlStatus = "assurance:GetControlStatus";
	/** [Read] assurance:GetEnvironment */
	static readonly actionGetEnvironment = "assurance:GetEnvironment";
	/** [Read] assurance:GetEvidence */
	static readonly actionGetEvidence = "assurance:GetEvidence";
	/** [Read] assurance:GetEvidenceContent */
	static readonly actionGetEvidenceContent = "assurance:GetEvidenceContent";
	/** [Read] assurance:GetFramework */
	static readonly actionGetFramework = "assurance:GetFramework";
	/** [Read] assurance:GetInvitation */
	static readonly actionGetInvitation = "assurance:GetInvitation";
	/** [Read] assurance:GetPermissionSet */
	static readonly actionGetPermissionSet = "assurance:GetPermissionSet";
	/** [Read] assurance:GetProject */
	static readonly actionGetProject = "assurance:GetProject";
	/** [Read] assurance:GetResourceActivitiesQueryResults */
	static readonly actionGetResourceActivitiesQueryResults =
		"assurance:GetResourceActivitiesQueryResults";
	/** [Read] assurance:GetTask */
	static readonly actionGetTask = "assurance:GetTask";
	/** [Read] assurance:ListAssessmentAnnotations */
	static readonly ListAssessmentAnnotations =
		"assurance:ListAssessmentAnnotations";
	/** [Read] assurance:ListAssessmentJournalRecords */
	static readonly ListAssessmentJournalRecords =
		"assurance:ListAssessmentJournalRecords";
	/** [Read] assurance:ListAssessmentOutcomes */
	static readonly ListAssessmentOutcomes = "assurance:ListAssessmentOutcomes";
	/** [Read] assurance:ListAssessments */
	static readonly ListAssessments = "assurance:ListAssessments";
	/** [Read] assurance:ListChatSessions */
	static readonly ListChatSessions = "assurance:ListChatSessions";
	/** [Read] assurance:ListComments */
	static readonly ListComments = "assurance:ListComments";
	/** [Read] assurance:ListConnectionItems */
	static readonly ListConnectionItems = "assurance:ListConnectionItems";
	/** [Read] assurance:ListControlGroups */
	static readonly ListControlGroups = "assurance:ListControlGroups";
	/** [Read] assurance:ListControlResources */
	static readonly ListControlResources = "assurance:ListControlResources";
	/** [Read] assurance:ListControls */
	static readonly ListControls = "assurance:ListControls";
	/** [Read] assurance:ListDiscoveredResources */
	static readonly ListDiscoveredResources = "assurance:ListDiscoveredResources";
	/** [Read] assurance:ListEnabledFrameworks */
	static readonly ListEnabledFrameworks = "assurance:ListEnabledFrameworks";
	/** [Read] assurance:ListEnvironmentConnections */
	static readonly ListEnvironmentConnections =
		"assurance:ListEnvironmentConnections";
	/** [Read] assurance:ListEnvironments */
	static readonly ListEnvironments = "assurance:ListEnvironments";
	/** [Read] assurance:ListEvidence */
	static readonly ListEvidence = "assurance:ListEvidence";
	/** [Read] assurance:ListEvidenceAnnotations */
	static readonly ListEvidenceAnnotations = "assurance:ListEvidenceAnnotations";
	/** [Read] assurance:ListFrameworks */
	static readonly ListFrameworks = "assurance:ListFrameworks";
	/** [Read] assurance:ListInboundInvitations */
	static readonly ListInboundInvitations = "assurance:ListInboundInvitations";
	/** [Read] assurance:ListOutboundInvitations */
	static readonly ListOutboundInvitations = "assurance:ListOutboundInvitations";
	/** [Read] assurance:ListPermissionSetAssignments */
	static readonly ListPermissionSetAssignments =
		"assurance:ListPermissionSetAssignments";
	/** [Read] assurance:ListPermissionSets */
	static readonly ListPermissionSets = "assurance:ListPermissionSets";
	/** [Read] assurance:ListProjects */
	static readonly ListProjects = "assurance:ListProjects";
	/** [Read] assurance:ListTagsForResource */
	static readonly ListTagsForResource = "assurance:ListTagsForResource";
	/** [Read] assurance:ListTaskHistory */
	static readonly ListTaskHistory = "assurance:ListTaskHistory";
	/** [Read] assurance:ListTasks */
	static readonly ListTasks = "assurance:ListTasks";
	/** [Write] assurance:PublishFramework */
	static readonly PublishFramework = "assurance:PublishFramework";
	/** [Write] assurance:PutControlStatusOverride */
	static readonly PutControlStatusOverride =
		"assurance:PutControlStatusOverride";
	/** [Write] assurance:PutEvidence */
	static readonly PutEvidence = "assurance:PutEvidence";
	/** [Write] assurance:RegisterOrganizationDelegatedAdmin */
	static readonly RegisterOrganizationDelegatedAdmin =
		"assurance:RegisterOrganizationDelegatedAdmin";
	/** [Write] assurance:RejectInvitation */
	static readonly RejectInvitation = "assurance:RejectInvitation";
	/** [Write] assurance:RevokePermissionSet */
	static readonly RevokePermissionSet = "assurance:RevokePermissionSet";
	/** [Write] assurance:StartAssessment */
	static readonly StartAssessment = "assurance:StartAssessment";
	/** [Write] assurance:StartAssessmentReportExport */
	static readonly StartAssessmentReportExport =
		"assurance:StartAssessmentReportExport";
	/** [Read] assurance:StartResourceActivitiesQuery */
	static readonly StartResourceActivitiesQuery =
		"assurance:StartResourceActivitiesQuery";
	/** [Tagging] assurance:TagResource */
	static readonly TagResource = "assurance:TagResource";
	/** [Tagging] assurance:UntagResource */
	static readonly UntagResource = "assurance:UntagResource";
	/** [Write] assurance:UpdateAnnotation */
	static readonly UpdateAnnotation = "assurance:UpdateAnnotation";
	/** [Write] assurance:UpdateAssessment */
	static readonly UpdateAssessment = "assurance:UpdateAssessment";
	/** [Write] assurance:UpdateComment */
	static readonly UpdateComment = "assurance:UpdateComment";
	/** [Write] assurance:UpdateControl */
	static readonly UpdateControl = "assurance:UpdateControl";
	/** [Write] assurance:UpdateControlGroup */
	static readonly UpdateControlGroup = "assurance:UpdateControlGroup";
	/** [Write] assurance:UpdateEnvironment */
	static readonly UpdateEnvironment = "assurance:UpdateEnvironment";
	/** [Write] assurance:UpdateEvidence */
	static readonly UpdateEvidence = "assurance:UpdateEvidence";
	/** [Write] assurance:UpdateFramework */
	static readonly UpdateFramework = "assurance:UpdateFramework";
	/** [Write] assurance:UpdatePermissionSet */
	static readonly UpdatePermissionSet = "assurance:UpdatePermissionSet";
	/** [Write] assurance:UpdateProject */
	static readonly UpdateProject = "assurance:UpdateProject";
	/** [Write] assurance:UpdateTask */
	static readonly UpdateTask = "assurance:UpdateTask";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		AssuranceActions.BatchGetComment,
		AssuranceActions.BatchGetControl,
		AssuranceActions.BatchGetTask,
		AssuranceActions.actionGetAnnotation,
		AssuranceActions.actionGetAssessment,
		AssuranceActions.actionGetAssessmentReportContent,
		AssuranceActions.actionGetAssessmentReportExport,
		AssuranceActions.actionGetChatMessages,
		AssuranceActions.actionGetComment,
		AssuranceActions.actionGetControl,
		AssuranceActions.actionGetControlGroup,
		AssuranceActions.actionGetControlStatus,
		AssuranceActions.actionGetEnvironment,
		AssuranceActions.actionGetEvidence,
		AssuranceActions.actionGetEvidenceContent,
		AssuranceActions.actionGetFramework,
		AssuranceActions.actionGetInvitation,
		AssuranceActions.actionGetPermissionSet,
		AssuranceActions.actionGetProject,
		AssuranceActions.actionGetResourceActivitiesQueryResults,
		AssuranceActions.actionGetTask,
		AssuranceActions.ListAssessmentAnnotations,
		AssuranceActions.ListAssessmentJournalRecords,
		AssuranceActions.ListAssessmentOutcomes,
		AssuranceActions.ListAssessments,
		AssuranceActions.ListChatSessions,
		AssuranceActions.ListComments,
		AssuranceActions.ListConnectionItems,
		AssuranceActions.ListControlGroups,
		AssuranceActions.ListControlResources,
		AssuranceActions.ListControls,
		AssuranceActions.ListDiscoveredResources,
		AssuranceActions.ListEnabledFrameworks,
		AssuranceActions.ListEnvironmentConnections,
		AssuranceActions.ListEnvironments,
		AssuranceActions.ListEvidence,
		AssuranceActions.ListEvidenceAnnotations,
		AssuranceActions.ListFrameworks,
		AssuranceActions.ListInboundInvitations,
		AssuranceActions.ListOutboundInvitations,
		AssuranceActions.ListPermissionSetAssignments,
		AssuranceActions.ListPermissionSets,
		AssuranceActions.ListProjects,
		AssuranceActions.ListTagsForResource,
		AssuranceActions.ListTaskHistory,
		AssuranceActions.ListTasks,
		AssuranceActions.StartResourceActivitiesQuery,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		AssuranceActions.AcceptInvitation,
		AssuranceActions.AssignPermissionSet,
		AssuranceActions.Chat,
		AssuranceActions.CreateAnnotation,
		AssuranceActions.CreateComment,
		AssuranceActions.CreateControl,
		AssuranceActions.CreateControlGroup,
		AssuranceActions.CreateEnvironment,
		AssuranceActions.CreateEnvironmentConnection,
		AssuranceActions.CreateFramework,
		AssuranceActions.CreateInvitation,
		AssuranceActions.CreatePermissionSet,
		AssuranceActions.CreateProject,
		AssuranceActions.CreateTask,
		AssuranceActions.DeleteAnnotation,
		AssuranceActions.DeleteComment,
		AssuranceActions.DeleteControl,
		AssuranceActions.DeleteControlGroup,
		AssuranceActions.DeleteEnvironment,
		AssuranceActions.DeleteEnvironmentConnection,
		AssuranceActions.DeleteEvidence,
		AssuranceActions.DeleteFramework,
		AssuranceActions.DeleteInvitation,
		AssuranceActions.DeletePermissionSet,
		AssuranceActions.DeleteProject,
		AssuranceActions.DeregisterOrganizationDelegatedAdmin,
		AssuranceActions.DisableFramework,
		AssuranceActions.EnableFramework,
		AssuranceActions.PublishFramework,
		AssuranceActions.PutControlStatusOverride,
		AssuranceActions.PutEvidence,
		AssuranceActions.RegisterOrganizationDelegatedAdmin,
		AssuranceActions.RejectInvitation,
		AssuranceActions.RevokePermissionSet,
		AssuranceActions.StartAssessment,
		AssuranceActions.StartAssessmentReportExport,
		AssuranceActions.UpdateAnnotation,
		AssuranceActions.UpdateAssessment,
		AssuranceActions.UpdateComment,
		AssuranceActions.UpdateControl,
		AssuranceActions.UpdateControlGroup,
		AssuranceActions.UpdateEnvironment,
		AssuranceActions.UpdateEvidence,
		AssuranceActions.UpdateFramework,
		AssuranceActions.UpdatePermissionSet,
		AssuranceActions.UpdateProject,
		AssuranceActions.UpdateTask,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		AssuranceActions.TagResource,
		AssuranceActions.UntagResource,
	];
}

/**
 * Properties for building a environment ARN.
 */
export interface AssuranceEnvironmentArnProps {
	/** The Environment component of the ARN. */
	readonly environment: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a environment ARN.
 */
export interface AssuranceEnvironmentArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The Environment component. */
	readonly environment: string;
}

const EnvironmentArnRegex =
	/^arn:(?<partition>[^:]+):assurance:(?<region>[^:]*):(?<account>[^:]*):environment\/(?<environment>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for assurance resources.
 */
export class AssuranceResources {
	/**
	 * Builds an ARN for the environment resource.
	 */
	static environment(props: AssuranceEnvironmentArnProps): string {
		return `arn:${props.partition ?? "aws"}:assurance:${props.region ?? "*"}:${props.account ?? "*"}:environment/${props.environment}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the environment resource.
	 */
	static isValidEnvironmentArn(arn: string): boolean {
		return EnvironmentArnRegex.test(arn);
	}

	/**
	 * Parses a environment ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseEnvironmentArn(arn: string): AssuranceEnvironmentArnComponents {
		const match = EnvironmentArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid environment ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			environment: match.groups!.environment,
		};
	}
}

/**
 * API operation to required IAM actions mapping for assurance.
 */
export class AssuranceOperations {
	/** IAM actions required for the AcceptInvitation API call. */
	static readonly AcceptInvitation: string[] = [
		"assurance:AcceptInvitation",
		"iam:PassRole",
	];
	/** IAM actions required for the AssignPermissionSet API call. */
	static readonly AssignPermissionSet: string[] = [
		"assurance:AssignPermissionSet",
	];
	/** IAM actions required for the BatchGetComment API call. */
	static readonly BatchGetComment: string[] = ["assurance:BatchGetComment"];
	/** IAM actions required for the BatchGetControl API call. */
	static readonly BatchGetControl: string[] = ["assurance:BatchGetControl"];
	/** IAM actions required for the BatchGetTask API call. */
	static readonly BatchGetTask: string[] = ["assurance:BatchGetTask"];
	/** IAM actions required for the Chat API call. */
	static readonly Chat: string[] = ["assurance:Chat"];
	/** IAM actions required for the CreateComment API call. */
	static readonly CreateComment: string[] = ["assurance:CreateComment"];
	/** IAM actions required for the CreateControl API call. */
	static readonly CreateControl: string[] = ["assurance:CreateControl"];
	/** IAM actions required for the CreateControlGroup API call. */
	static readonly CreateControlGroup: string[] = [
		"assurance:CreateControlGroup",
	];
	/** IAM actions required for the CreateEnvironment API call. */
	static readonly CreateEnvironment: string[] = [
		"assurance:CreateEnvironment",
		"iam:PassRole",
		"assurance:TagResource",
	];
	/** IAM actions required for the CreateEnvironmentConnection API call. */
	static readonly CreateEnvironmentConnection: string[] = [
		"assurance:CreateEnvironmentConnection",
	];
	/** IAM actions required for the CreateFramework API call. */
	static readonly CreateFramework: string[] = ["assurance:CreateFramework"];
	/** IAM actions required for the CreateInvitation API call. */
	static readonly CreateInvitation: string[] = ["assurance:CreateInvitation"];
	/** IAM actions required for the CreatePermissionSet API call. */
	static readonly CreatePermissionSet: string[] = [
		"assurance:CreatePermissionSet",
	];
	/** IAM actions required for the CreateProject API call. */
	static readonly CreateProject: string[] = ["assurance:CreateProject"];
	/** IAM actions required for the DeleteComment API call. */
	static readonly DeleteComment: string[] = ["assurance:DeleteComment"];
	/** IAM actions required for the DeleteControl API call. */
	static readonly DeleteControl: string[] = ["assurance:DeleteControl"];
	/** IAM actions required for the DeleteControlGroup API call. */
	static readonly DeleteControlGroup: string[] = [
		"assurance:DeleteControlGroup",
	];
	/** IAM actions required for the DeleteEnvironment API call. */
	static readonly DeleteEnvironment: string[] = ["assurance:DeleteEnvironment"];
	/** IAM actions required for the DeleteEnvironmentConnection API call. */
	static readonly DeleteEnvironmentConnection: string[] = [
		"assurance:DeleteEnvironmentConnection",
	];
	/** IAM actions required for the DeleteEvidence API call. */
	static readonly DeleteEvidence: string[] = ["assurance:DeleteEvidence"];
	/** IAM actions required for the DeleteFramework API call. */
	static readonly DeleteFramework: string[] = ["assurance:DeleteFramework"];
	/** IAM actions required for the DeleteInvitation API call. */
	static readonly DeleteInvitation: string[] = ["assurance:DeleteInvitation"];
	/** IAM actions required for the DeletePermissionSet API call. */
	static readonly DeletePermissionSet: string[] = [
		"assurance:DeletePermissionSet",
	];
	/** IAM actions required for the DeleteProject API call. */
	static readonly DeleteProject: string[] = ["assurance:DeleteProject"];
	/** IAM actions required for the DeregisterOrganizationDelegatedAdmin API call. */
	static readonly DeregisterOrganizationDelegatedAdmin: string[] = [
		"assurance:DeregisterOrganizationDelegatedAdmin",
	];
	/** IAM actions required for the DisableFramework API call. */
	static readonly DisableFramework: string[] = ["assurance:DisableFramework"];
	/** IAM actions required for the EnableFramework API call. */
	static readonly EnableFramework: string[] = ["assurance:EnableFramework"];
	/** IAM actions required for the GetAnnotation API call. */
	static readonly opGetAnnotation: string[] = ["assurance:GetAnnotation"];
	/** IAM actions required for the GetAssessment API call. */
	static readonly opGetAssessment: string[] = ["assurance:GetAssessment"];
	/** IAM actions required for the GetAssessmentReportContent API call. */
	static readonly opGetAssessmentReportContent: string[] = [
		"assurance:GetAssessmentReportContent",
	];
	/** IAM actions required for the GetAssessmentReportExport API call. */
	static readonly opGetAssessmentReportExport: string[] = [
		"assurance:GetAssessmentReportExport",
	];
	/** IAM actions required for the GetChatMessages API call. */
	static readonly opGetChatMessages: string[] = ["assurance:GetChatMessages"];
	/** IAM actions required for the GetComment API call. */
	static readonly opGetComment: string[] = ["assurance:GetComment"];
	/** IAM actions required for the GetControl API call. */
	static readonly opGetControl: string[] = ["assurance:GetControl"];
	/** IAM actions required for the GetControlGroup API call. */
	static readonly opGetControlGroup: string[] = ["assurance:GetControlGroup"];
	/** IAM actions required for the GetControlStatus API call. */
	static readonly opGetControlStatus: string[] = ["assurance:GetControlStatus"];
	/** IAM actions required for the GetEnvironment API call. */
	static readonly opGetEnvironment: string[] = ["assurance:GetEnvironment"];
	/** IAM actions required for the GetEvidence API call. */
	static readonly opGetEvidence: string[] = ["assurance:GetEvidence"];
	/** IAM actions required for the GetEvidenceContent API call. */
	static readonly opGetEvidenceContent: string[] = [
		"assurance:GetEvidenceContent",
	];
	/** IAM actions required for the GetFramework API call. */
	static readonly opGetFramework: string[] = ["assurance:GetFramework"];
	/** IAM actions required for the GetInvitation API call. */
	static readonly opGetInvitation: string[] = ["assurance:GetInvitation"];
	/** IAM actions required for the GetPermissionSet API call. */
	static readonly opGetPermissionSet: string[] = ["assurance:GetPermissionSet"];
	/** IAM actions required for the GetProject API call. */
	static readonly opGetProject: string[] = ["assurance:GetProject"];
	/** IAM actions required for the GetResourceActivitiesQueryResults API call. */
	static readonly opGetResourceActivitiesQueryResults: string[] = [
		"assurance:GetResourceActivitiesQueryResults",
	];
	/** IAM actions required for the GetTask API call. */
	static readonly opGetTask: string[] = ["assurance:GetTask"];
	/** IAM actions required for the ListAssessmentAnnotations API call. */
	static readonly ListAssessmentAnnotations: string[] = [
		"assurance:ListAssessmentAnnotations",
	];
	/** IAM actions required for the ListAssessmentJournalRecords API call. */
	static readonly ListAssessmentJournalRecords: string[] = [
		"assurance:ListAssessmentJournalRecords",
	];
	/** IAM actions required for the ListAssessmentOutcomes API call. */
	static readonly ListAssessmentOutcomes: string[] = [
		"assurance:ListAssessmentOutcomes",
	];
	/** IAM actions required for the ListAssessments API call. */
	static readonly ListAssessments: string[] = ["assurance:ListAssessments"];
	/** IAM actions required for the ListChatSessions API call. */
	static readonly ListChatSessions: string[] = ["assurance:ListChatSessions"];
	/** IAM actions required for the ListComments API call. */
	static readonly ListComments: string[] = ["assurance:ListComments"];
	/** IAM actions required for the ListConnectionItems API call. */
	static readonly ListConnectionItems: string[] = [
		"assurance:ListConnectionItems",
	];
	/** IAM actions required for the ListControlGroups API call. */
	static readonly ListControlGroups: string[] = ["assurance:ListControlGroups"];
	/** IAM actions required for the ListControlResources API call. */
	static readonly ListControlResources: string[] = [
		"assurance:ListControlResources",
	];
	/** IAM actions required for the ListControls API call. */
	static readonly ListControls: string[] = ["assurance:ListControls"];
	/** IAM actions required for the ListDiscoveredResources API call. */
	static readonly ListDiscoveredResources: string[] = [
		"assurance:ListDiscoveredResources",
	];
	/** IAM actions required for the ListEnabledFrameworks API call. */
	static readonly ListEnabledFrameworks: string[] = [
		"assurance:ListEnabledFrameworks",
	];
	/** IAM actions required for the ListEnvironmentConnections API call. */
	static readonly ListEnvironmentConnections: string[] = [
		"assurance:ListEnvironmentConnections",
	];
	/** IAM actions required for the ListEnvironments API call. */
	static readonly ListEnvironments: string[] = ["assurance:ListEnvironments"];
	/** IAM actions required for the ListEvidence API call. */
	static readonly ListEvidence: string[] = ["assurance:ListEvidence"];
	/** IAM actions required for the ListEvidenceAnnotations API call. */
	static readonly ListEvidenceAnnotations: string[] = [
		"assurance:ListEvidenceAnnotations",
	];
	/** IAM actions required for the ListFrameworks API call. */
	static readonly ListFrameworks: string[] = ["assurance:ListFrameworks"];
	/** IAM actions required for the ListInboundInvitations API call. */
	static readonly ListInboundInvitations: string[] = [
		"assurance:ListInboundInvitations",
	];
	/** IAM actions required for the ListOutboundInvitations API call. */
	static readonly ListOutboundInvitations: string[] = [
		"assurance:ListOutboundInvitations",
	];
	/** IAM actions required for the ListPermissionSetAssignments API call. */
	static readonly ListPermissionSetAssignments: string[] = [
		"assurance:ListPermissionSetAssignments",
	];
	/** IAM actions required for the ListPermissionSets API call. */
	static readonly ListPermissionSets: string[] = [
		"assurance:ListPermissionSets",
	];
	/** IAM actions required for the ListProjects API call. */
	static readonly ListProjects: string[] = ["assurance:ListProjects"];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"assurance:ListTagsForResource",
	];
	/** IAM actions required for the ListTaskHistory API call. */
	static readonly ListTaskHistory: string[] = ["assurance:ListTaskHistory"];
	/** IAM actions required for the ListTasks API call. */
	static readonly ListTasks: string[] = ["assurance:ListTasks"];
	/** IAM actions required for the PublishFramework API call. */
	static readonly PublishFramework: string[] = ["assurance:PublishFramework"];
	/** IAM actions required for the PutControlStatusOverride API call. */
	static readonly PutControlStatusOverride: string[] = [
		"assurance:PutControlStatusOverride",
	];
	/** IAM actions required for the PutEvidence API call. */
	static readonly PutEvidence: string[] = ["assurance:PutEvidence"];
	/** IAM actions required for the RegisterOrganizationDelegatedAdmin API call. */
	static readonly RegisterOrganizationDelegatedAdmin: string[] = [
		"assurance:RegisterOrganizationDelegatedAdmin",
	];
	/** IAM actions required for the RejectInvitation API call. */
	static readonly RejectInvitation: string[] = ["assurance:RejectInvitation"];
	/** IAM actions required for the RevokePermissionSet API call. */
	static readonly RevokePermissionSet: string[] = [
		"assurance:RevokePermissionSet",
	];
	/** IAM actions required for the StartAssessment API call. */
	static readonly StartAssessment: string[] = ["assurance:StartAssessment"];
	/** IAM actions required for the StartAssessmentReportExport API call. */
	static readonly StartAssessmentReportExport: string[] = [
		"assurance:StartAssessmentReportExport",
	];
	/** IAM actions required for the StartResourceActivitiesQuery API call. */
	static readonly StartResourceActivitiesQuery: string[] = [
		"assurance:StartResourceActivitiesQuery",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["assurance:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["assurance:UntagResource"];
	/** IAM actions required for the UpdateComment API call. */
	static readonly UpdateComment: string[] = ["assurance:UpdateComment"];
	/** IAM actions required for the UpdateControl API call. */
	static readonly UpdateControl: string[] = ["assurance:UpdateControl"];
	/** IAM actions required for the UpdateControlGroup API call. */
	static readonly UpdateControlGroup: string[] = [
		"assurance:UpdateControlGroup",
	];
	/** IAM actions required for the UpdateEnvironment API call. */
	static readonly UpdateEnvironment: string[] = [
		"iam:PassRole",
		"assurance:UpdateEnvironment",
	];
	/** IAM actions required for the UpdateEvidence API call. */
	static readonly UpdateEvidence: string[] = ["assurance:UpdateEvidence"];
	/** IAM actions required for the UpdateFramework API call. */
	static readonly UpdateFramework: string[] = ["assurance:UpdateFramework"];
	/** IAM actions required for the UpdatePermissionSet API call. */
	static readonly UpdatePermissionSet: string[] = [
		"assurance:UpdatePermissionSet",
	];
	/** IAM actions required for the UpdateProject API call. */
	static readonly UpdateProject: string[] = ["assurance:UpdateProject"];
	/** IAM actions required for the UpdateTask API call. */
	static readonly UpdateTask: string[] = ["assurance:UpdateTask"];
}

/**
 * Condition key constants and builders for assurance.
 */
export class AssuranceConditions {
	/** Condition keys applicable to the CreateEnvironment action. */
	static readonly CreateEnvironmentConditionKeys: string[] = [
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
