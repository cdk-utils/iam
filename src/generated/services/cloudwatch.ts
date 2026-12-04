// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/cloudwatch.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the cloudwatch service.
 */
export class CloudWatchActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "cloudwatch";

	/** [PermissionManagement] cloudwatch:AssumeAccessProfile */
	static readonly AssumeAccessProfile = "cloudwatch:AssumeAccessProfile";
	/** [Read] cloudwatch:BatchGetOmniSloReport */
	static readonly BatchGetOmniSloReport = "cloudwatch:BatchGetOmniSloReport";
	/** [Read] cloudwatch:BatchGetServiceLevelIndicatorReport */
	static readonly BatchGetServiceLevelIndicatorReport =
		"cloudwatch:BatchGetServiceLevelIndicatorReport";
	/** [Read] cloudwatch:BatchGetServiceLevelObjectiveBudgetReport */
	static readonly BatchGetServiceLevelObjectiveBudgetReport =
		"cloudwatch:BatchGetServiceLevelObjectiveBudgetReport";
	/** [Write] cloudwatch:CallWithBearerToken */
	static readonly CallWithBearerToken = "cloudwatch:CallWithBearerToken";
	/** [Write] cloudwatch:CompleteExperimentRun */
	static readonly CompleteExperimentRun = "cloudwatch:CompleteExperimentRun";
	/** [PermissionManagement] cloudwatch:CreateAccessGrant */
	static readonly CreateAccessGrant = "cloudwatch:CreateAccessGrant";
	/** [PermissionManagement] cloudwatch:CreateAccessProfile */
	static readonly CreateAccessProfile = "cloudwatch:CreateAccessProfile";
	/** [Write] cloudwatch:CreateAlert */
	static readonly CreateAlert = "cloudwatch:CreateAlert";
	/** [Write] cloudwatch:CreateDomain */
	static readonly CreateDomain = "cloudwatch:CreateDomain";
	/** [PermissionManagement] cloudwatch:CreateDomainAccessGrantForOrganization */
	static readonly CreateDomainAccessGrantForOrganization =
		"cloudwatch:CreateDomainAccessGrantForOrganization";
	/** [Write] cloudwatch:CreateDomainForOrganization */
	static readonly CreateDomainForOrganization =
		"cloudwatch:CreateDomainForOrganization";
	/** [Write] cloudwatch:CreateExperiment */
	static readonly CreateExperiment = "cloudwatch:CreateExperiment";
	/** [Write] cloudwatch:CreateIngestionEndpoint */
	static readonly CreateIngestionEndpoint =
		"cloudwatch:CreateIngestionEndpoint";
	/** [Write] cloudwatch:CreateIntegration */
	static readonly CreateIntegration = "cloudwatch:CreateIntegration";
	/** [Write] cloudwatch:CreateLookup */
	static readonly CreateLookup = "cloudwatch:CreateLookup";
	/** [Write] cloudwatch:CreateOmniAgentAsset */
	static readonly CreateOmniAgentAsset = "cloudwatch:CreateOmniAgentAsset";
	/** [Write] cloudwatch:CreateOmniDashboard */
	static readonly CreateOmniDashboard = "cloudwatch:CreateOmniDashboard";
	/** [Write] cloudwatch:CreateOmniSlo */
	static readonly CreateOmniSlo = "cloudwatch:CreateOmniSlo";
	/** [Write] cloudwatch:CreateOmniThread */
	static readonly CreateOmniThread = "cloudwatch:CreateOmniThread";
	/** [Write] cloudwatch:CreateOneTimeDeepLinkCode */
	static readonly CreateOneTimeDeepLinkCode =
		"cloudwatch:CreateOneTimeDeepLinkCode";
	/** [Write] cloudwatch:CreateProvisioningRolesForOrganization */
	static readonly CreateProvisioningRolesForOrganization =
		"cloudwatch:CreateProvisioningRolesForOrganization";
	/** [Write] cloudwatch:CreateResourceMetricsConfiguration */
	static readonly CreateResourceMetricsConfiguration =
		"cloudwatch:CreateResourceMetricsConfiguration";
	/** [Write] cloudwatch:CreateServiceLevelObjective */
	static readonly CreateServiceLevelObjective =
		"cloudwatch:CreateServiceLevelObjective";
	/** [Write] cloudwatch:CreateSpace */
	static readonly CreateSpace = "cloudwatch:CreateSpace";
	/** [Write] cloudwatch:CreateView */
	static readonly CreateView = "cloudwatch:CreateView";
	/** [PermissionManagement] cloudwatch:DeleteAccessGrant */
	static readonly DeleteAccessGrant = "cloudwatch:DeleteAccessGrant";
	/** [PermissionManagement] cloudwatch:DeleteAccessProfile */
	static readonly DeleteAccessProfile = "cloudwatch:DeleteAccessProfile";
	/** [Write] cloudwatch:DeleteAlarmMuteRule */
	static readonly DeleteAlarmMuteRule = "cloudwatch:DeleteAlarmMuteRule";
	/** [Write] cloudwatch:DeleteAlarms */
	static readonly DeleteAlarms = "cloudwatch:DeleteAlarms";
	/** [Write] cloudwatch:DeleteAlert */
	static readonly DeleteAlert = "cloudwatch:DeleteAlert";
	/** [Write] cloudwatch:DeleteAnomalyDetector */
	static readonly DeleteAnomalyDetector = "cloudwatch:DeleteAnomalyDetector";
	/** [Write] cloudwatch:DeleteDashboards */
	static readonly DeleteDashboards = "cloudwatch:DeleteDashboards";
	/** [Write] cloudwatch:DeleteDomain */
	static readonly DeleteDomain = "cloudwatch:DeleteDomain";
	/** [PermissionManagement] cloudwatch:DeleteDomainAccessGrantForOrganization */
	static readonly DeleteDomainAccessGrantForOrganization =
		"cloudwatch:DeleteDomainAccessGrantForOrganization";
	/** [Write] cloudwatch:DeleteDomainForOrganization */
	static readonly DeleteDomainForOrganization =
		"cloudwatch:DeleteDomainForOrganization";
	/** [Write] cloudwatch:DeleteExperiment */
	static readonly DeleteExperiment = "cloudwatch:DeleteExperiment";
	/** [Write] cloudwatch:DeleteExperimentRun */
	static readonly DeleteExperimentRun = "cloudwatch:DeleteExperimentRun";
	/** [Write] cloudwatch:DeleteIngestionEndpoint */
	static readonly DeleteIngestionEndpoint =
		"cloudwatch:DeleteIngestionEndpoint";
	/** [Write] cloudwatch:DeleteInsightRules */
	static readonly DeleteInsightRules = "cloudwatch:DeleteInsightRules";
	/** [Write] cloudwatch:DeleteIntegration */
	static readonly DeleteIntegration = "cloudwatch:DeleteIntegration";
	/** [Write] cloudwatch:DeleteLookup */
	static readonly DeleteLookup = "cloudwatch:DeleteLookup";
	/** [Write] cloudwatch:DeleteMetricDataQueryDefinition */
	static readonly DeleteMetricDataQueryDefinition =
		"cloudwatch:DeleteMetricDataQueryDefinition";
	/** [Write] cloudwatch:DeleteMetricStream */
	static readonly DeleteMetricStream = "cloudwatch:DeleteMetricStream";
	/** [Write] cloudwatch:DeleteOmniAgentAsset */
	static readonly DeleteOmniAgentAsset = "cloudwatch:DeleteOmniAgentAsset";
	/** [Write] cloudwatch:DeleteOmniDashboard */
	static readonly DeleteOmniDashboard = "cloudwatch:DeleteOmniDashboard";
	/** [Write] cloudwatch:DeleteOmniSlo */
	static readonly DeleteOmniSlo = "cloudwatch:DeleteOmniSlo";
	/** [Write] cloudwatch:DeleteOmniThread */
	static readonly DeleteOmniThread = "cloudwatch:DeleteOmniThread";
	/** [Write] cloudwatch:DeletePipelineRule */
	static readonly DeletePipelineRule = "cloudwatch:DeletePipelineRule";
	/** [Write] cloudwatch:DeleteResourceMetricsConfiguration */
	static readonly DeleteResourceMetricsConfiguration =
		"cloudwatch:DeleteResourceMetricsConfiguration";
	/** [Write] cloudwatch:DeleteServiceLevelObjective */
	static readonly DeleteServiceLevelObjective =
		"cloudwatch:DeleteServiceLevelObjective";
	/** [Write] cloudwatch:DeleteSpace */
	static readonly DeleteSpace = "cloudwatch:DeleteSpace";
	/** [Write] cloudwatch:DeleteView */
	static readonly DeleteView = "cloudwatch:DeleteView";
	/** [Read] cloudwatch:DescribeAlarmHistory */
	static readonly DescribeAlarmHistory = "cloudwatch:DescribeAlarmHistory";
	/** [Read] cloudwatch:DescribeAlarms */
	static readonly DescribeAlarms = "cloudwatch:DescribeAlarms";
	/** [Read] cloudwatch:DescribeAlarmsForMetric */
	static readonly DescribeAlarmsForMetric =
		"cloudwatch:DescribeAlarmsForMetric";
	/** [Read] cloudwatch:DescribeAnomalyDetectors */
	static readonly DescribeAnomalyDetectors =
		"cloudwatch:DescribeAnomalyDetectors";
	/** [Read] cloudwatch:DescribeInsightRules */
	static readonly DescribeInsightRules = "cloudwatch:DescribeInsightRules";
	/** [Read] cloudwatch:DetectGroupOutliers */
	static readonly DetectGroupOutliers = "cloudwatch:DetectGroupOutliers";
	/** [Write] cloudwatch:DisableAlarmActions */
	static readonly DisableAlarmActions = "cloudwatch:DisableAlarmActions";
	/** [Write] cloudwatch:DisableInsightRules */
	static readonly DisableInsightRules = "cloudwatch:DisableInsightRules";
	/** [Write] cloudwatch:EnableAlarmActions */
	static readonly EnableAlarmActions = "cloudwatch:EnableAlarmActions";
	/** [Write] cloudwatch:EnableInsightRules */
	static readonly EnableInsightRules = "cloudwatch:EnableInsightRules";
	/** [Write] cloudwatch:EnableTopologyDiscovery */
	static readonly EnableTopologyDiscovery =
		"cloudwatch:EnableTopologyDiscovery";
	/** [Read] cloudwatch:GenerateQuery */
	static readonly GenerateQuery = "cloudwatch:GenerateQuery";
	/** [Read] cloudwatch:GenerateQueryResultsSummary */
	static readonly GenerateQueryResultsSummary =
		"cloudwatch:GenerateQueryResultsSummary";
	/** [Read] cloudwatch:GetAccessGrant */
	static readonly actionGetAccessGrant = "cloudwatch:GetAccessGrant";
	/** [Read] cloudwatch:GetAccessProfile */
	static readonly actionGetAccessProfile = "cloudwatch:GetAccessProfile";
	/** [Read] cloudwatch:GetAgentGraph */
	static readonly actionGetAgentGraph = "cloudwatch:GetAgentGraph";
	/** [Read] cloudwatch:GetAlarmMuteRule */
	static readonly actionGetAlarmMuteRule = "cloudwatch:GetAlarmMuteRule";
	/** [Read] cloudwatch:GetAlert */
	static readonly actionGetAlert = "cloudwatch:GetAlert";
	/** [Read] cloudwatch:GetContextGraph */
	static readonly actionGetContextGraph = "cloudwatch:GetContextGraph";
	/** [Read] cloudwatch:GetDashboard */
	static readonly actionGetDashboard = "cloudwatch:GetDashboard";
	/** [Read] cloudwatch:GetDataset */
	static readonly actionGetDataset = "cloudwatch:GetDataset";
	/** [Read] cloudwatch:GetDomain */
	static readonly actionGetDomain = "cloudwatch:GetDomain";
	/** [Read] cloudwatch:GetDomainAccessGrantForOrganization */
	static readonly actionGetDomainAccessGrantForOrganization =
		"cloudwatch:GetDomainAccessGrantForOrganization";
	/** [Read] cloudwatch:GetDomainForOrganization */
	static readonly actionGetDomainForOrganization =
		"cloudwatch:GetDomainForOrganization";
	/** [Read] cloudwatch:GetExperiment */
	static readonly actionGetExperiment = "cloudwatch:GetExperiment";
	/** [Read] cloudwatch:GetExperimentRun */
	static readonly actionGetExperimentRun = "cloudwatch:GetExperimentRun";
	/** [Read] cloudwatch:GetIngestionEndpoint */
	static readonly actionGetIngestionEndpoint =
		"cloudwatch:GetIngestionEndpoint";
	/** [Read] cloudwatch:GetInsightRuleReport */
	static readonly actionGetInsightRuleReport =
		"cloudwatch:GetInsightRuleReport";
	/** [Read] cloudwatch:GetIntegration */
	static readonly actionGetIntegration = "cloudwatch:GetIntegration";
	/** [Read] cloudwatch:GetIntelligenceConfiguration */
	static readonly actionGetIntelligenceConfiguration =
		"cloudwatch:GetIntelligenceConfiguration";
	/** [Read] cloudwatch:GetLookup */
	static readonly actionGetLookup = "cloudwatch:GetLookup";
	/** [Read] cloudwatch:GetMetricData */
	static readonly actionGetMetricData = "cloudwatch:GetMetricData";
	/** [Read] cloudwatch:GetMetricDataQueryDefinition */
	static readonly actionGetMetricDataQueryDefinition =
		"cloudwatch:GetMetricDataQueryDefinition";
	/** [Read] cloudwatch:GetMetricStatistics */
	static readonly actionGetMetricStatistics = "cloudwatch:GetMetricStatistics";
	/** [Read] cloudwatch:GetMetricStream */
	static readonly actionGetMetricStream = "cloudwatch:GetMetricStream";
	/** [Read] cloudwatch:GetMetricWidgetImage */
	static readonly actionGetMetricWidgetImage =
		"cloudwatch:GetMetricWidgetImage";
	/** [Read] cloudwatch:GetMonitoringAssessment */
	static readonly actionGetMonitoringAssessment =
		"cloudwatch:GetMonitoringAssessment";
	/** [Read] cloudwatch:GetOTelEnrichment */
	static readonly actionGetOTelEnrichment = "cloudwatch:GetOTelEnrichment";
	/** [Read] cloudwatch:GetOmniAgentAsset */
	static readonly actionGetOmniAgentAsset = "cloudwatch:GetOmniAgentAsset";
	/** [Read] cloudwatch:GetOmniDashboard */
	static readonly actionGetOmniDashboard = "cloudwatch:GetOmniDashboard";
	/** [Read] cloudwatch:GetOmniSlo */
	static readonly actionGetOmniSlo = "cloudwatch:GetOmniSlo";
	/** [Read] cloudwatch:GetOmniThread */
	static readonly actionGetOmniThread = "cloudwatch:GetOmniThread";
	/** [Read] cloudwatch:GetPreferences */
	static readonly actionGetPreferences = "cloudwatch:GetPreferences";
	/** [Read] cloudwatch:GetProfileRecords */
	static readonly actionGetProfileRecords = "cloudwatch:GetProfileRecords";
	/** [Read] cloudwatch:GetRecords */
	static readonly actionGetRecords = "cloudwatch:GetRecords";
	/** [Read] cloudwatch:GetResourceMetricsConfiguration */
	static readonly actionGetResourceMetricsConfiguration =
		"cloudwatch:GetResourceMetricsConfiguration";
	/** [Read] cloudwatch:GetService */
	static readonly actionGetService = "cloudwatch:GetService";
	/** [Read] cloudwatch:GetServiceData */
	static readonly actionGetServiceData = "cloudwatch:GetServiceData";
	/** [Read] cloudwatch:GetServiceLevelObjective */
	static readonly actionGetServiceLevelObjective =
		"cloudwatch:GetServiceLevelObjective";
	/** [Read] cloudwatch:GetSpace */
	static readonly actionGetSpace = "cloudwatch:GetSpace";
	/** [Read] cloudwatch:GetSpaceCredentials */
	static readonly actionGetSpaceCredentials = "cloudwatch:GetSpaceCredentials";
	/** [Read] cloudwatch:GetSpaceCredentialsForOrganization */
	static readonly actionGetSpaceCredentialsForOrganization =
		"cloudwatch:GetSpaceCredentialsForOrganization";
	/** [Read] cloudwatch:GetSpaceDataAccess */
	static readonly actionGetSpaceDataAccess = "cloudwatch:GetSpaceDataAccess";
	/** [Read] cloudwatch:GetTelemetryQueryResults */
	static readonly actionGetTelemetryQueryResults =
		"cloudwatch:GetTelemetryQueryResults";
	/** [Read] cloudwatch:GetTopologyDiscoveryStatus */
	static readonly actionGetTopologyDiscoveryStatus =
		"cloudwatch:GetTopologyDiscoveryStatus";
	/** [Read] cloudwatch:GetTopologyMap */
	static readonly actionGetTopologyMap = "cloudwatch:GetTopologyMap";
	/** [Read] cloudwatch:GetView */
	static readonly actionGetView = "cloudwatch:GetView";
	/** [Write] cloudwatch:InvokeIntegration */
	static readonly InvokeIntegration = "cloudwatch:InvokeIntegration";
	/** [Write] cloudwatch:Link */
	static readonly Link = "cloudwatch:Link";
	/** [List] cloudwatch:ListAccessGrants */
	static readonly ListAccessGrants = "cloudwatch:ListAccessGrants";
	/** [List] cloudwatch:ListAccessProfiles */
	static readonly ListAccessProfiles = "cloudwatch:ListAccessProfiles";
	/** [List] cloudwatch:ListAlarmMuteRules */
	static readonly ListAlarmMuteRules = "cloudwatch:ListAlarmMuteRules";
	/** [List] cloudwatch:ListAlertContributors */
	static readonly ListAlertContributors = "cloudwatch:ListAlertContributors";
	/** [List] cloudwatch:ListAlerts */
	static readonly ListAlerts = "cloudwatch:ListAlerts";
	/** [List] cloudwatch:ListAnomalies */
	static readonly ListAnomalies = "cloudwatch:ListAnomalies";
	/** [List] cloudwatch:ListDashboards */
	static readonly ListDashboards = "cloudwatch:ListDashboards";
	/** [List] cloudwatch:ListDomainAccessGrantsForOrganization */
	static readonly ListDomainAccessGrantsForOrganization =
		"cloudwatch:ListDomainAccessGrantsForOrganization";
	/** [List] cloudwatch:ListDomains */
	static readonly ListDomains = "cloudwatch:ListDomains";
	/** [List] cloudwatch:ListEntitiesForMetric */
	static readonly ListEntitiesForMetric = "cloudwatch:ListEntitiesForMetric";
	/** [List] cloudwatch:ListExperimentRuns */
	static readonly ListExperimentRuns = "cloudwatch:ListExperimentRuns";
	/** [List] cloudwatch:ListExperiments */
	static readonly ListExperiments = "cloudwatch:ListExperiments";
	/** [List] cloudwatch:ListIngestionEndpoints */
	static readonly ListIngestionEndpoints = "cloudwatch:ListIngestionEndpoints";
	/** [List] cloudwatch:ListIntegrationTargets */
	static readonly ListIntegrationTargets = "cloudwatch:ListIntegrationTargets";
	/** [List] cloudwatch:ListIntegrations */
	static readonly ListIntegrations = "cloudwatch:ListIntegrations";
	/** [List] cloudwatch:ListLookups */
	static readonly ListLookups = "cloudwatch:ListLookups";
	/** [Read] cloudwatch:ListManagedInsightRules */
	static readonly ListManagedInsightRules =
		"cloudwatch:ListManagedInsightRules";
	/** [List] cloudwatch:ListMetricDataQueryDefinitions */
	static readonly ListMetricDataQueryDefinitions =
		"cloudwatch:ListMetricDataQueryDefinitions";
	/** [List] cloudwatch:ListMetricStreams */
	static readonly ListMetricStreams = "cloudwatch:ListMetricStreams";
	/** [List] cloudwatch:ListMetrics */
	static readonly ListMetrics = "cloudwatch:ListMetrics";
	/** [List] cloudwatch:ListMonitoringAssessmentResults */
	static readonly ListMonitoringAssessmentResults =
		"cloudwatch:ListMonitoringAssessmentResults";
	/** [List] cloudwatch:ListMonitoringAssessments */
	static readonly ListMonitoringAssessments =
		"cloudwatch:ListMonitoringAssessments";
	/** [List] cloudwatch:ListObservations */
	static readonly ListObservations = "cloudwatch:ListObservations";
	/** [List] cloudwatch:ListOmniAgentAssets */
	static readonly ListOmniAgentAssets = "cloudwatch:ListOmniAgentAssets";
	/** [List] cloudwatch:ListOmniDashboards */
	static readonly ListOmniDashboards = "cloudwatch:ListOmniDashboards";
	/** [List] cloudwatch:ListOmniSlos */
	static readonly ListOmniSlos = "cloudwatch:ListOmniSlos";
	/** [List] cloudwatch:ListOmniThreads */
	static readonly ListOmniThreads = "cloudwatch:ListOmniThreads";
	/** [List] cloudwatch:ListServiceLevelObjectives */
	static readonly ListServiceLevelObjectives =
		"cloudwatch:ListServiceLevelObjectives";
	/** [List] cloudwatch:ListServices */
	static readonly ListServices = "cloudwatch:ListServices";
	/** [List] cloudwatch:ListSpaceAccess */
	static readonly ListSpaceAccess = "cloudwatch:ListSpaceAccess";
	/** [List] cloudwatch:ListSpaces */
	static readonly ListSpaces = "cloudwatch:ListSpaces";
	/** [List] cloudwatch:ListSpacesForOrganization */
	static readonly ListSpacesForOrganization =
		"cloudwatch:ListSpacesForOrganization";
	/** [List] cloudwatch:ListTagsForResource */
	static readonly ListTagsForResource = "cloudwatch:ListTagsForResource";
	/** [List] cloudwatch:ListTelemetryFields */
	static readonly ListTelemetryFields = "cloudwatch:ListTelemetryFields";
	/** [List] cloudwatch:ListTelemetryQuerySessions */
	static readonly ListTelemetryQuerySessions =
		"cloudwatch:ListTelemetryQuerySessions";
	/** [List] cloudwatch:ListViews */
	static readonly ListViews = "cloudwatch:ListViews";
	/** [Write] cloudwatch:PutAlarmMuteRule */
	static readonly PutAlarmMuteRule = "cloudwatch:PutAlarmMuteRule";
	/** [Write] cloudwatch:PutAnomalyDetector */
	static readonly PutAnomalyDetector = "cloudwatch:PutAnomalyDetector";
	/** [Write] cloudwatch:PutCompositeAlarm */
	static readonly PutCompositeAlarm = "cloudwatch:PutCompositeAlarm";
	/** [Write] cloudwatch:PutDashboard */
	static readonly PutDashboard = "cloudwatch:PutDashboard";
	/** [Write] cloudwatch:PutExperimentRunResults */
	static readonly PutExperimentRunResults =
		"cloudwatch:PutExperimentRunResults";
	/** [Write] cloudwatch:PutInsightRule */
	static readonly PutInsightRule = "cloudwatch:PutInsightRule";
	/** [Write] cloudwatch:PutIntelligenceConfiguration */
	static readonly PutIntelligenceConfiguration =
		"cloudwatch:PutIntelligenceConfiguration";
	/** [Write] cloudwatch:PutLogAlarm */
	static readonly PutLogAlarm = "cloudwatch:PutLogAlarm";
	/** [Write] cloudwatch:PutManagedInsightRules */
	static readonly PutManagedInsightRules = "cloudwatch:PutManagedInsightRules";
	/** [Write] cloudwatch:PutMetricAlarm */
	static readonly PutMetricAlarm = "cloudwatch:PutMetricAlarm";
	/** [Write] cloudwatch:PutMetricData */
	static readonly PutMetricData = "cloudwatch:PutMetricData";
	/** [Write] cloudwatch:PutMetricDataQueryDefinition */
	static readonly PutMetricDataQueryDefinition =
		"cloudwatch:PutMetricDataQueryDefinition";
	/** [Write] cloudwatch:PutMetricStream */
	static readonly PutMetricStream = "cloudwatch:PutMetricStream";
	/** [Write] cloudwatch:PutPipelineRule */
	static readonly PutPipelineRule = "cloudwatch:PutPipelineRule";
	/** [Write] cloudwatch:PutProfileRecords */
	static readonly PutProfileRecords = "cloudwatch:PutProfileRecords";
	/** [Write] cloudwatch:PutRecords */
	static readonly PutRecords = "cloudwatch:PutRecords";
	/** [Write] cloudwatch:QueryTraces */
	static readonly QueryTraces = "cloudwatch:QueryTraces";
	/** [Write] cloudwatch:SearchPrincipals */
	static readonly SearchPrincipals = "cloudwatch:SearchPrincipals";
	/** [Write] cloudwatch:SetAlarmState */
	static readonly actionSetAlarmState = "cloudwatch:SetAlarmState";
	/** [Write] cloudwatch:StartExperimentRun */
	static readonly StartExperimentRun = "cloudwatch:StartExperimentRun";
	/** [Write] cloudwatch:StartMetricStreams */
	static readonly StartMetricStreams = "cloudwatch:StartMetricStreams";
	/** [Read] cloudwatch:StartMonitoringAssessment */
	static readonly StartMonitoringAssessment =
		"cloudwatch:StartMonitoringAssessment";
	/** [Write] cloudwatch:StartOTelEnrichment */
	static readonly StartOTelEnrichment = "cloudwatch:StartOTelEnrichment";
	/** [Write] cloudwatch:StartOmniThreadSession */
	static readonly StartOmniThreadSession = "cloudwatch:StartOmniThreadSession";
	/** [Write] cloudwatch:StartTelemetryQuery */
	static readonly StartTelemetryQuery = "cloudwatch:StartTelemetryQuery";
	/** [Write] cloudwatch:StartTelemetryQuerySession */
	static readonly StartTelemetryQuerySession =
		"cloudwatch:StartTelemetryQuerySession";
	/** [Write] cloudwatch:StopExperimentRun */
	static readonly StopExperimentRun = "cloudwatch:StopExperimentRun";
	/** [Write] cloudwatch:StopMetricStreams */
	static readonly StopMetricStreams = "cloudwatch:StopMetricStreams";
	/** [Write] cloudwatch:StopOTelEnrichment */
	static readonly StopOTelEnrichment = "cloudwatch:StopOTelEnrichment";
	/** [Write] cloudwatch:StopTelemetryQuery */
	static readonly StopTelemetryQuery = "cloudwatch:StopTelemetryQuery";
	/** [Write] cloudwatch:StopTelemetryQuerySession */
	static readonly StopTelemetryQuerySession =
		"cloudwatch:StopTelemetryQuerySession";
	/** [Write] cloudwatch:SubmitAlarmFeedback */
	static readonly SubmitAlarmFeedback = "cloudwatch:SubmitAlarmFeedback";
	/** [Write] cloudwatch:SubmitFeedback */
	static readonly SubmitFeedback = "cloudwatch:SubmitFeedback";
	/** [Tagging] cloudwatch:TagResource */
	static readonly TagResource = "cloudwatch:TagResource";
	/** [Tagging] cloudwatch:UntagResource */
	static readonly UntagResource = "cloudwatch:UntagResource";
	/** [PermissionManagement] cloudwatch:UpdateAccessProfile */
	static readonly UpdateAccessProfile = "cloudwatch:UpdateAccessProfile";
	/** [Write] cloudwatch:UpdateAlert */
	static readonly UpdateAlert = "cloudwatch:UpdateAlert";
	/** [Write] cloudwatch:UpdateDomain */
	static readonly UpdateDomain = "cloudwatch:UpdateDomain";
	/** [Write] cloudwatch:UpdateDomainForOrganization */
	static readonly UpdateDomainForOrganization =
		"cloudwatch:UpdateDomainForOrganization";
	/** [Write] cloudwatch:UpdateExperiment */
	static readonly UpdateExperiment = "cloudwatch:UpdateExperiment";
	/** [Write] cloudwatch:UpdateIngestionEndpoint */
	static readonly UpdateIngestionEndpoint =
		"cloudwatch:UpdateIngestionEndpoint";
	/** [Write] cloudwatch:UpdateIntegration */
	static readonly UpdateIntegration = "cloudwatch:UpdateIntegration";
	/** [Write] cloudwatch:UpdateLookup */
	static readonly UpdateLookup = "cloudwatch:UpdateLookup";
	/** [Write] cloudwatch:UpdateOTelEnrichment */
	static readonly UpdateOTelEnrichment = "cloudwatch:UpdateOTelEnrichment";
	/** [Write] cloudwatch:UpdateOmniAgentAsset */
	static readonly UpdateOmniAgentAsset = "cloudwatch:UpdateOmniAgentAsset";
	/** [Write] cloudwatch:UpdateOmniDashboard */
	static readonly UpdateOmniDashboard = "cloudwatch:UpdateOmniDashboard";
	/** [Write] cloudwatch:UpdateOmniSlo */
	static readonly UpdateOmniSlo = "cloudwatch:UpdateOmniSlo";
	/** [Write] cloudwatch:UpdateOmniThread */
	static readonly UpdateOmniThread = "cloudwatch:UpdateOmniThread";
	/** [Write] cloudwatch:UpdatePreferences */
	static readonly UpdatePreferences = "cloudwatch:UpdatePreferences";
	/** [Write] cloudwatch:UpdateResourceMetricsConfiguration */
	static readonly UpdateResourceMetricsConfiguration =
		"cloudwatch:UpdateResourceMetricsConfiguration";
	/** [Write] cloudwatch:UpdateServiceLevelObjective */
	static readonly UpdateServiceLevelObjective =
		"cloudwatch:UpdateServiceLevelObjective";
	/** [Write] cloudwatch:UpdateSpace */
	static readonly UpdateSpace = "cloudwatch:UpdateSpace";
	/** [Write] cloudwatch:UpdateView */
	static readonly UpdateView = "cloudwatch:UpdateView";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		CloudWatchActions.BatchGetOmniSloReport,
		CloudWatchActions.BatchGetServiceLevelIndicatorReport,
		CloudWatchActions.BatchGetServiceLevelObjectiveBudgetReport,
		CloudWatchActions.DescribeAlarmHistory,
		CloudWatchActions.DescribeAlarms,
		CloudWatchActions.DescribeAlarmsForMetric,
		CloudWatchActions.DescribeAnomalyDetectors,
		CloudWatchActions.DescribeInsightRules,
		CloudWatchActions.DetectGroupOutliers,
		CloudWatchActions.GenerateQuery,
		CloudWatchActions.GenerateQueryResultsSummary,
		CloudWatchActions.actionGetAccessGrant,
		CloudWatchActions.actionGetAccessProfile,
		CloudWatchActions.actionGetAgentGraph,
		CloudWatchActions.actionGetAlarmMuteRule,
		CloudWatchActions.actionGetAlert,
		CloudWatchActions.actionGetContextGraph,
		CloudWatchActions.actionGetDashboard,
		CloudWatchActions.actionGetDataset,
		CloudWatchActions.actionGetDomain,
		CloudWatchActions.actionGetDomainAccessGrantForOrganization,
		CloudWatchActions.actionGetDomainForOrganization,
		CloudWatchActions.actionGetExperiment,
		CloudWatchActions.actionGetExperimentRun,
		CloudWatchActions.actionGetIngestionEndpoint,
		CloudWatchActions.actionGetInsightRuleReport,
		CloudWatchActions.actionGetIntegration,
		CloudWatchActions.actionGetIntelligenceConfiguration,
		CloudWatchActions.actionGetLookup,
		CloudWatchActions.actionGetMetricData,
		CloudWatchActions.actionGetMetricDataQueryDefinition,
		CloudWatchActions.actionGetMetricStatistics,
		CloudWatchActions.actionGetMetricStream,
		CloudWatchActions.actionGetMetricWidgetImage,
		CloudWatchActions.actionGetMonitoringAssessment,
		CloudWatchActions.actionGetOTelEnrichment,
		CloudWatchActions.actionGetOmniAgentAsset,
		CloudWatchActions.actionGetOmniDashboard,
		CloudWatchActions.actionGetOmniSlo,
		CloudWatchActions.actionGetOmniThread,
		CloudWatchActions.actionGetPreferences,
		CloudWatchActions.actionGetProfileRecords,
		CloudWatchActions.actionGetRecords,
		CloudWatchActions.actionGetResourceMetricsConfiguration,
		CloudWatchActions.actionGetService,
		CloudWatchActions.actionGetServiceData,
		CloudWatchActions.actionGetServiceLevelObjective,
		CloudWatchActions.actionGetSpace,
		CloudWatchActions.actionGetSpaceCredentials,
		CloudWatchActions.actionGetSpaceCredentialsForOrganization,
		CloudWatchActions.actionGetSpaceDataAccess,
		CloudWatchActions.actionGetTelemetryQueryResults,
		CloudWatchActions.actionGetTopologyDiscoveryStatus,
		CloudWatchActions.actionGetTopologyMap,
		CloudWatchActions.actionGetView,
		CloudWatchActions.ListManagedInsightRules,
		CloudWatchActions.StartMonitoringAssessment,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		CloudWatchActions.CallWithBearerToken,
		CloudWatchActions.CompleteExperimentRun,
		CloudWatchActions.CreateAlert,
		CloudWatchActions.CreateDomain,
		CloudWatchActions.CreateDomainForOrganization,
		CloudWatchActions.CreateExperiment,
		CloudWatchActions.CreateIngestionEndpoint,
		CloudWatchActions.CreateIntegration,
		CloudWatchActions.CreateLookup,
		CloudWatchActions.CreateOmniAgentAsset,
		CloudWatchActions.CreateOmniDashboard,
		CloudWatchActions.CreateOmniSlo,
		CloudWatchActions.CreateOmniThread,
		CloudWatchActions.CreateOneTimeDeepLinkCode,
		CloudWatchActions.CreateProvisioningRolesForOrganization,
		CloudWatchActions.CreateResourceMetricsConfiguration,
		CloudWatchActions.CreateServiceLevelObjective,
		CloudWatchActions.CreateSpace,
		CloudWatchActions.CreateView,
		CloudWatchActions.DeleteAlarmMuteRule,
		CloudWatchActions.DeleteAlarms,
		CloudWatchActions.DeleteAlert,
		CloudWatchActions.DeleteAnomalyDetector,
		CloudWatchActions.DeleteDashboards,
		CloudWatchActions.DeleteDomain,
		CloudWatchActions.DeleteDomainForOrganization,
		CloudWatchActions.DeleteExperiment,
		CloudWatchActions.DeleteExperimentRun,
		CloudWatchActions.DeleteIngestionEndpoint,
		CloudWatchActions.DeleteInsightRules,
		CloudWatchActions.DeleteIntegration,
		CloudWatchActions.DeleteLookup,
		CloudWatchActions.DeleteMetricDataQueryDefinition,
		CloudWatchActions.DeleteMetricStream,
		CloudWatchActions.DeleteOmniAgentAsset,
		CloudWatchActions.DeleteOmniDashboard,
		CloudWatchActions.DeleteOmniSlo,
		CloudWatchActions.DeleteOmniThread,
		CloudWatchActions.DeletePipelineRule,
		CloudWatchActions.DeleteResourceMetricsConfiguration,
		CloudWatchActions.DeleteServiceLevelObjective,
		CloudWatchActions.DeleteSpace,
		CloudWatchActions.DeleteView,
		CloudWatchActions.DisableAlarmActions,
		CloudWatchActions.DisableInsightRules,
		CloudWatchActions.EnableAlarmActions,
		CloudWatchActions.EnableInsightRules,
		CloudWatchActions.EnableTopologyDiscovery,
		CloudWatchActions.InvokeIntegration,
		CloudWatchActions.Link,
		CloudWatchActions.PutAlarmMuteRule,
		CloudWatchActions.PutAnomalyDetector,
		CloudWatchActions.PutCompositeAlarm,
		CloudWatchActions.PutDashboard,
		CloudWatchActions.PutExperimentRunResults,
		CloudWatchActions.PutInsightRule,
		CloudWatchActions.PutIntelligenceConfiguration,
		CloudWatchActions.PutLogAlarm,
		CloudWatchActions.PutManagedInsightRules,
		CloudWatchActions.PutMetricAlarm,
		CloudWatchActions.PutMetricData,
		CloudWatchActions.PutMetricDataQueryDefinition,
		CloudWatchActions.PutMetricStream,
		CloudWatchActions.PutPipelineRule,
		CloudWatchActions.PutProfileRecords,
		CloudWatchActions.PutRecords,
		CloudWatchActions.QueryTraces,
		CloudWatchActions.SearchPrincipals,
		CloudWatchActions.actionSetAlarmState,
		CloudWatchActions.StartExperimentRun,
		CloudWatchActions.StartMetricStreams,
		CloudWatchActions.StartOTelEnrichment,
		CloudWatchActions.StartOmniThreadSession,
		CloudWatchActions.StartTelemetryQuery,
		CloudWatchActions.StartTelemetryQuerySession,
		CloudWatchActions.StopExperimentRun,
		CloudWatchActions.StopMetricStreams,
		CloudWatchActions.StopOTelEnrichment,
		CloudWatchActions.StopTelemetryQuery,
		CloudWatchActions.StopTelemetryQuerySession,
		CloudWatchActions.SubmitAlarmFeedback,
		CloudWatchActions.SubmitFeedback,
		CloudWatchActions.UpdateAlert,
		CloudWatchActions.UpdateDomain,
		CloudWatchActions.UpdateDomainForOrganization,
		CloudWatchActions.UpdateExperiment,
		CloudWatchActions.UpdateIngestionEndpoint,
		CloudWatchActions.UpdateIntegration,
		CloudWatchActions.UpdateLookup,
		CloudWatchActions.UpdateOTelEnrichment,
		CloudWatchActions.UpdateOmniAgentAsset,
		CloudWatchActions.UpdateOmniDashboard,
		CloudWatchActions.UpdateOmniSlo,
		CloudWatchActions.UpdateOmniThread,
		CloudWatchActions.UpdatePreferences,
		CloudWatchActions.UpdateResourceMetricsConfiguration,
		CloudWatchActions.UpdateServiceLevelObjective,
		CloudWatchActions.UpdateSpace,
		CloudWatchActions.UpdateView,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		CloudWatchActions.ListAccessGrants,
		CloudWatchActions.ListAccessProfiles,
		CloudWatchActions.ListAlarmMuteRules,
		CloudWatchActions.ListAlertContributors,
		CloudWatchActions.ListAlerts,
		CloudWatchActions.ListAnomalies,
		CloudWatchActions.ListDashboards,
		CloudWatchActions.ListDomainAccessGrantsForOrganization,
		CloudWatchActions.ListDomains,
		CloudWatchActions.ListEntitiesForMetric,
		CloudWatchActions.ListExperimentRuns,
		CloudWatchActions.ListExperiments,
		CloudWatchActions.ListIngestionEndpoints,
		CloudWatchActions.ListIntegrationTargets,
		CloudWatchActions.ListIntegrations,
		CloudWatchActions.ListLookups,
		CloudWatchActions.ListMetricDataQueryDefinitions,
		CloudWatchActions.ListMetricStreams,
		CloudWatchActions.ListMetrics,
		CloudWatchActions.ListMonitoringAssessmentResults,
		CloudWatchActions.ListMonitoringAssessments,
		CloudWatchActions.ListObservations,
		CloudWatchActions.ListOmniAgentAssets,
		CloudWatchActions.ListOmniDashboards,
		CloudWatchActions.ListOmniSlos,
		CloudWatchActions.ListOmniThreads,
		CloudWatchActions.ListServiceLevelObjectives,
		CloudWatchActions.ListServices,
		CloudWatchActions.ListSpaceAccess,
		CloudWatchActions.ListSpaces,
		CloudWatchActions.ListSpacesForOrganization,
		CloudWatchActions.ListTagsForResource,
		CloudWatchActions.ListTelemetryFields,
		CloudWatchActions.ListTelemetryQuerySessions,
		CloudWatchActions.ListViews,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [
		CloudWatchActions.AssumeAccessProfile,
		CloudWatchActions.CreateAccessGrant,
		CloudWatchActions.CreateAccessProfile,
		CloudWatchActions.CreateDomainAccessGrantForOrganization,
		CloudWatchActions.DeleteAccessGrant,
		CloudWatchActions.DeleteAccessProfile,
		CloudWatchActions.DeleteDomainAccessGrantForOrganization,
		CloudWatchActions.UpdateAccessProfile,
	];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		CloudWatchActions.TagResource,
		CloudWatchActions.UntagResource,
	];
}

/**
 * Properties for building a access-grant ARN.
 */
export interface CloudWatchAccessGrantArnProps {
	/** The GrantId component of the ARN. */
	readonly grantId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a access-grant ARN.
 */
export interface CloudWatchAccessGrantArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The GrantId component. */
	readonly grantId: string;
}

/**
 * Properties for building a access-profile ARN.
 */
export interface CloudWatchAccessProfileArnProps {
	/** The ProfileId component of the ARN. */
	readonly profileId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a access-profile ARN.
 */
export interface CloudWatchAccessProfileArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ProfileId component. */
	readonly profileId: string;
}

/**
 * Properties for building a alarm ARN.
 */
export interface CloudWatchAlarmArnProps {
	/** The AlarmName component of the ARN. */
	readonly alarmName: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a alarm ARN.
 */
export interface CloudWatchAlarmArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AlarmName component. */
	readonly alarmName: string;
}

/**
 * Properties for building a alarm-mute-rule ARN.
 */
export interface CloudWatchAlarmMuteRuleArnProps {
	/** The AlarmMuteRuleName component of the ARN. */
	readonly alarmMuteRuleName: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a alarm-mute-rule ARN.
 */
export interface CloudWatchAlarmMuteRuleArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AlarmMuteRuleName component. */
	readonly alarmMuteRuleName: string;
}

/**
 * Properties for building a alert ARN.
 */
export interface CloudWatchAlertArnProps {
	/** The AlertId component of the ARN. */
	readonly alertId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a alert ARN.
 */
export interface CloudWatchAlertArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AlertId component. */
	readonly alertId: string;
}

/**
 * Properties for building a dashboard ARN.
 */
export interface CloudWatchDashboardArnProps {
	/** The DashboardName component of the ARN. */
	readonly dashboardName: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a dashboard ARN.
 */
export interface CloudWatchDashboardArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS account ID. */
	readonly account: string;
	/** The DashboardName component. */
	readonly dashboardName: string;
}

/**
 * Properties for building a dataset ARN.
 */
export interface CloudWatchDatasetArnProps {
	/** The DatasetId component of the ARN. */
	readonly datasetId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a dataset ARN.
 */
export interface CloudWatchDatasetArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The DatasetId component. */
	readonly datasetId: string;
}

/**
 * Properties for building a domain ARN.
 */
export interface CloudWatchDomainArnProps {
	/** The DomainId component of the ARN. */
	readonly domainId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a domain ARN.
 */
export interface CloudWatchDomainArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The DomainId component. */
	readonly domainId: string;
}

/**
 * Properties for building a experiment ARN.
 */
export interface CloudWatchExperimentArnProps {
	/** The ExperimentId component of the ARN. */
	readonly experimentId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a experiment ARN.
 */
export interface CloudWatchExperimentArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ExperimentId component. */
	readonly experimentId: string;
}

/**
 * Properties for building a ingestion-endpoint ARN.
 */
export interface CloudWatchIngestionEndpointArnProps {
	/** The IngestionEndpointName component of the ARN. */
	readonly ingestionEndpointName: string;
	/** The IngestionEndpointId component of the ARN. */
	readonly ingestionEndpointId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a ingestion-endpoint ARN.
 */
export interface CloudWatchIngestionEndpointArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The IngestionEndpointName component. */
	readonly ingestionEndpointName: string;
	/** The IngestionEndpointId component. */
	readonly ingestionEndpointId: string;
}

/**
 * Properties for building a insight-rule ARN.
 */
export interface CloudWatchInsightRuleArnProps {
	/** The InsightRuleName component of the ARN. */
	readonly insightRuleName: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a insight-rule ARN.
 */
export interface CloudWatchInsightRuleArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The InsightRuleName component. */
	readonly insightRuleName: string;
}

/**
 * Properties for building a integration ARN.
 */
export interface CloudWatchIntegrationArnProps {
	/** The IntegrationId component of the ARN. */
	readonly integrationId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a integration ARN.
 */
export interface CloudWatchIntegrationArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The IntegrationId component. */
	readonly integrationId: string;
}

/**
 * Properties for building a lookup ARN.
 */
export interface CloudWatchLookupArnProps {
	/** The LookupName component of the ARN. */
	readonly lookupName: string;
	/** The LookupId component of the ARN. */
	readonly lookupId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a lookup ARN.
 */
export interface CloudWatchLookupArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The LookupName component. */
	readonly lookupName: string;
	/** The LookupId component. */
	readonly lookupId: string;
}

/**
 * Properties for building a metric-query-definition ARN.
 */
export interface CloudWatchMetricQueryDefinitionArnProps {
	/** The MetricDataQueryDefinitionId component of the ARN. */
	readonly metricDataQueryDefinitionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a metric-query-definition ARN.
 */
export interface CloudWatchMetricQueryDefinitionArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The MetricDataQueryDefinitionId component. */
	readonly metricDataQueryDefinitionId: string;
}

/**
 * Properties for building a metric-stream ARN.
 */
export interface CloudWatchMetricStreamArnProps {
	/** The MetricStreamName component of the ARN. */
	readonly metricStreamName: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a metric-stream ARN.
 */
export interface CloudWatchMetricStreamArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The MetricStreamName component. */
	readonly metricStreamName: string;
}

/**
 * Properties for building a omni-agent-asset ARN.
 */
export interface CloudWatchOmniAgentAssetArnProps {
	/** The AssetId component of the ARN. */
	readonly assetId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a omni-agent-asset ARN.
 */
export interface CloudWatchOmniAgentAssetArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AssetId component. */
	readonly assetId: string;
}

/**
 * Properties for building a omni-dashboard ARN.
 */
export interface CloudWatchOmniDashboardArnProps {
	/** The DashboardId component of the ARN. */
	readonly dashboardId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a omni-dashboard ARN.
 */
export interface CloudWatchOmniDashboardArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The DashboardId component. */
	readonly dashboardId: string;
}

/**
 * Properties for building a omni-slo ARN.
 */
export interface CloudWatchOmniSloArnProps {
	/** The SloId component of the ARN. */
	readonly sloId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a omni-slo ARN.
 */
export interface CloudWatchOmniSloArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The SloId component. */
	readonly sloId: string;
}

/**
 * Properties for building a organization-access-grant ARN.
 */
export interface CloudWatchOrganizationAccessGrantArnProps {
	/** The GrantId component of the ARN. */
	readonly grantId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a organization-access-grant ARN.
 */
export interface CloudWatchOrganizationAccessGrantArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The GrantId component. */
	readonly grantId: string;
}

/**
 * Properties for building a organization-domain ARN.
 */
export interface CloudWatchOrganizationDomainArnProps {
	/** The DomainId component of the ARN. */
	readonly domainId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a organization-domain ARN.
 */
export interface CloudWatchOrganizationDomainArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The DomainId component. */
	readonly domainId: string;
}

/**
 * Properties for building a service ARN.
 */
export interface CloudWatchServiceArnProps {
	/** The ServiceName component of the ARN. */
	readonly serviceName: string;
	/** The UniqueAttributesHex component of the ARN. */
	readonly uniqueAttributesHex: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a service ARN.
 */
export interface CloudWatchServiceArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ServiceName component. */
	readonly serviceName: string;
	/** The UniqueAttributesHex component. */
	readonly uniqueAttributesHex: string;
}

/**
 * Properties for building a slo ARN.
 */
export interface CloudWatchSloArnProps {
	/** The SloName component of the ARN. */
	readonly sloName: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a slo ARN.
 */
export interface CloudWatchSloArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The SloName component. */
	readonly sloName: string;
}

/**
 * Properties for building a space ARN.
 */
export interface CloudWatchSpaceArnProps {
	/** The SpaceId component of the ARN. */
	readonly spaceId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a space ARN.
 */
export interface CloudWatchSpaceArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The SpaceId component. */
	readonly spaceId: string;
}

/**
 * Properties for building a view ARN.
 */
export interface CloudWatchViewArnProps {
	/** The ViewName component of the ARN. */
	readonly viewName: string;
	/** The ViewId component of the ARN. */
	readonly viewId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a view ARN.
 */
export interface CloudWatchViewArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ViewName component. */
	readonly viewName: string;
	/** The ViewId component. */
	readonly viewId: string;
}

const AccessGrantArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):access-grant\/(?<grantId>[^:/?]+)$/;
const AccessProfileArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):access-profile\/(?<profileId>[^:/?]+)$/;
const AlarmArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):alarm:(?<alarmName>[^:/?]+)$/;
const AlarmMuteRuleArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):alarm-mute-rule:(?<alarmMuteRuleName>[^:/?]+)$/;
const AlertArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):alert\/(?<alertId>[^:/?]+)$/;
const DashboardArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch::(?<account>[^:]*):dashboard\/(?<dashboardName>[^:/?]+)$/;
const DatasetArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):dataset\/(?<datasetId>[^:/?]+)$/;
const DomainArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):domain\/(?<domainId>[^:/?]+)$/;
const ExperimentArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):experiment\/(?<experimentId>[^:/?]+)$/;
const IngestionEndpointArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):ingestion-endpoint\/(?<ingestionEndpointName>[^:/?]+)\/(?<ingestionEndpointId>[^:/?]+)$/;
const InsightRuleArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):insight-rule\/(?<insightRuleName>[^:/?]+)$/;
const IntegrationArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):integration\/(?<integrationId>[^:/?]+)$/;
const LookupArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):lookup\/(?<lookupName>[^:/?]+)\/(?<lookupId>[^:/?]+)$/;
const MetricQueryDefinitionArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):metric-query-definition\/(?<metricDataQueryDefinitionId>[^:/?]+)$/;
const MetricStreamArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):metric-stream\/(?<metricStreamName>[^:/?]+)$/;
const OmniAgentAssetArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):omni-agent-asset\/(?<assetId>[^:/?]+)$/;
const OmniDashboardArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):omni-dashboard\/(?<dashboardId>[^:/?]+)$/;
const OmniSloArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):omni-slo\/(?<sloId>[^:/?]+)$/;
const OrganizationAccessGrantArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):organization-access-grant\/(?<grantId>[^:/?]+)$/;
const OrganizationDomainArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):organization-domain\/(?<domainId>[^:/?]+)$/;
const ServiceArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):service\/(?<serviceName>[^:/?]+)-(?<uniqueAttributesHex>[^:/?]+)$/;
const SloArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):slo\/(?<sloName>[^:/?]+)$/;
const SpaceArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):space\/(?<spaceId>[^:/?]+)$/;
const ViewArnRegex =
	/^arn:(?<partition>[^:]+):cloudwatch:(?<region>[^:]*):(?<account>[^:]*):view\/(?<viewName>[^:/?]+)\/(?<viewId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for cloudwatch resources.
 */
export class CloudWatchResources {
	/**
	 * Builds an ARN for the access-grant resource.
	 */
	static accessGrant(props: CloudWatchAccessGrantArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:access-grant/${props.grantId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the access-grant resource.
	 */
	static isValidAccessGrantArn(arn: string): boolean {
		return AccessGrantArnRegex.test(arn);
	}

	/**
	 * Parses a access-grant ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAccessGrantArn(arn: string): CloudWatchAccessGrantArnComponents {
		const match = AccessGrantArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid access-grant ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			grantId: match.groups!.grantId,
		};
	}

	/**
	 * Builds an ARN for the access-profile resource.
	 */
	static accessProfile(props: CloudWatchAccessProfileArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:access-profile/${props.profileId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the access-profile resource.
	 */
	static isValidAccessProfileArn(arn: string): boolean {
		return AccessProfileArnRegex.test(arn);
	}

	/**
	 * Parses a access-profile ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAccessProfileArn(
		arn: string,
	): CloudWatchAccessProfileArnComponents {
		const match = AccessProfileArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid access-profile ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			profileId: match.groups!.profileId,
		};
	}

	/**
	 * Builds an ARN for the alarm resource.
	 */
	static alarm(props: CloudWatchAlarmArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:alarm:${props.alarmName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the alarm resource.
	 */
	static isValidAlarmArn(arn: string): boolean {
		return AlarmArnRegex.test(arn);
	}

	/**
	 * Parses a alarm ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAlarmArn(arn: string): CloudWatchAlarmArnComponents {
		const match = AlarmArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid alarm ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			alarmName: match.groups!.alarmName,
		};
	}

	/**
	 * Builds an ARN for the alarm-mute-rule resource.
	 */
	static alarmMuteRule(props: CloudWatchAlarmMuteRuleArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:alarm-mute-rule:${props.alarmMuteRuleName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the alarm-mute-rule resource.
	 */
	static isValidAlarmMuteRuleArn(arn: string): boolean {
		return AlarmMuteRuleArnRegex.test(arn);
	}

	/**
	 * Parses a alarm-mute-rule ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAlarmMuteRuleArn(
		arn: string,
	): CloudWatchAlarmMuteRuleArnComponents {
		const match = AlarmMuteRuleArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid alarm-mute-rule ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			alarmMuteRuleName: match.groups!.alarmMuteRuleName,
		};
	}

	/**
	 * Builds an ARN for the alert resource.
	 */
	static alert(props: CloudWatchAlertArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:alert/${props.alertId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the alert resource.
	 */
	static isValidAlertArn(arn: string): boolean {
		return AlertArnRegex.test(arn);
	}

	/**
	 * Parses a alert ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAlertArn(arn: string): CloudWatchAlertArnComponents {
		const match = AlertArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid alert ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			alertId: match.groups!.alertId,
		};
	}

	/**
	 * Builds an ARN for the dashboard resource.
	 */
	static dashboard(props: CloudWatchDashboardArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch::${props.account ?? "*"}:dashboard/${props.dashboardName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the dashboard resource.
	 */
	static isValidDashboardArn(arn: string): boolean {
		return DashboardArnRegex.test(arn);
	}

	/**
	 * Parses a dashboard ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseDashboardArn(arn: string): CloudWatchDashboardArnComponents {
		const match = DashboardArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid dashboard ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			account: match.groups.account,
			dashboardName: match.groups!.dashboardName,
		};
	}

	/**
	 * Builds an ARN for the dataset resource.
	 */
	static dataset(props: CloudWatchDatasetArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:dataset/${props.datasetId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the dataset resource.
	 */
	static isValidDatasetArn(arn: string): boolean {
		return DatasetArnRegex.test(arn);
	}

	/**
	 * Parses a dataset ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseDatasetArn(arn: string): CloudWatchDatasetArnComponents {
		const match = DatasetArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid dataset ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			datasetId: match.groups!.datasetId,
		};
	}

	/**
	 * Builds an ARN for the domain resource.
	 */
	static domain(props: CloudWatchDomainArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:domain/${props.domainId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the domain resource.
	 */
	static isValidDomainArn(arn: string): boolean {
		return DomainArnRegex.test(arn);
	}

	/**
	 * Parses a domain ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseDomainArn(arn: string): CloudWatchDomainArnComponents {
		const match = DomainArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid domain ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			domainId: match.groups!.domainId,
		};
	}

	/**
	 * Builds an ARN for the experiment resource.
	 */
	static experiment(props: CloudWatchExperimentArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:experiment/${props.experimentId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the experiment resource.
	 */
	static isValidExperimentArn(arn: string): boolean {
		return ExperimentArnRegex.test(arn);
	}

	/**
	 * Parses a experiment ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseExperimentArn(arn: string): CloudWatchExperimentArnComponents {
		const match = ExperimentArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid experiment ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			experimentId: match.groups!.experimentId,
		};
	}

	/**
	 * Builds an ARN for the ingestion-endpoint resource.
	 */
	static ingestionEndpoint(props: CloudWatchIngestionEndpointArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:ingestion-endpoint/${props.ingestionEndpointName}/${props.ingestionEndpointId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the ingestion-endpoint resource.
	 */
	static isValidIngestionEndpointArn(arn: string): boolean {
		return IngestionEndpointArnRegex.test(arn);
	}

	/**
	 * Parses a ingestion-endpoint ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseIngestionEndpointArn(
		arn: string,
	): CloudWatchIngestionEndpointArnComponents {
		const match = IngestionEndpointArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid ingestion-endpoint ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			ingestionEndpointName: match.groups!.ingestionEndpointName,
			ingestionEndpointId: match.groups!.ingestionEndpointId,
		};
	}

	/**
	 * Builds an ARN for the insight-rule resource.
	 */
	static insightRule(props: CloudWatchInsightRuleArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:insight-rule/${props.insightRuleName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the insight-rule resource.
	 */
	static isValidInsightRuleArn(arn: string): boolean {
		return InsightRuleArnRegex.test(arn);
	}

	/**
	 * Parses a insight-rule ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseInsightRuleArn(arn: string): CloudWatchInsightRuleArnComponents {
		const match = InsightRuleArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid insight-rule ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			insightRuleName: match.groups!.insightRuleName,
		};
	}

	/**
	 * Builds an ARN for the integration resource.
	 */
	static integration(props: CloudWatchIntegrationArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:integration/${props.integrationId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the integration resource.
	 */
	static isValidIntegrationArn(arn: string): boolean {
		return IntegrationArnRegex.test(arn);
	}

	/**
	 * Parses a integration ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseIntegrationArn(arn: string): CloudWatchIntegrationArnComponents {
		const match = IntegrationArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid integration ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			integrationId: match.groups!.integrationId,
		};
	}

	/**
	 * Builds an ARN for the lookup resource.
	 */
	static lookup(props: CloudWatchLookupArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:lookup/${props.lookupName}/${props.lookupId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the lookup resource.
	 */
	static isValidLookupArn(arn: string): boolean {
		return LookupArnRegex.test(arn);
	}

	/**
	 * Parses a lookup ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseLookupArn(arn: string): CloudWatchLookupArnComponents {
		const match = LookupArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid lookup ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			lookupName: match.groups!.lookupName,
			lookupId: match.groups!.lookupId,
		};
	}

	/**
	 * Builds an ARN for the metric-query-definition resource.
	 */
	static metricQueryDefinition(
		props: CloudWatchMetricQueryDefinitionArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:metric-query-definition/${props.metricDataQueryDefinitionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the metric-query-definition resource.
	 */
	static isValidMetricQueryDefinitionArn(arn: string): boolean {
		return MetricQueryDefinitionArnRegex.test(arn);
	}

	/**
	 * Parses a metric-query-definition ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseMetricQueryDefinitionArn(
		arn: string,
	): CloudWatchMetricQueryDefinitionArnComponents {
		const match = MetricQueryDefinitionArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid metric-query-definition ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			metricDataQueryDefinitionId: match.groups!.metricDataQueryDefinitionId,
		};
	}

	/**
	 * Builds an ARN for the metric-stream resource.
	 */
	static metricStream(props: CloudWatchMetricStreamArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:metric-stream/${props.metricStreamName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the metric-stream resource.
	 */
	static isValidMetricStreamArn(arn: string): boolean {
		return MetricStreamArnRegex.test(arn);
	}

	/**
	 * Parses a metric-stream ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseMetricStreamArn(
		arn: string,
	): CloudWatchMetricStreamArnComponents {
		const match = MetricStreamArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid metric-stream ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			metricStreamName: match.groups!.metricStreamName,
		};
	}

	/**
	 * Builds an ARN for the omni-agent-asset resource.
	 */
	static omniAgentAsset(props: CloudWatchOmniAgentAssetArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:omni-agent-asset/${props.assetId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the omni-agent-asset resource.
	 */
	static isValidOmniAgentAssetArn(arn: string): boolean {
		return OmniAgentAssetArnRegex.test(arn);
	}

	/**
	 * Parses a omni-agent-asset ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOmniAgentAssetArn(
		arn: string,
	): CloudWatchOmniAgentAssetArnComponents {
		const match = OmniAgentAssetArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid omni-agent-asset ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			assetId: match.groups!.assetId,
		};
	}

	/**
	 * Builds an ARN for the omni-dashboard resource.
	 */
	static omniDashboard(props: CloudWatchOmniDashboardArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:omni-dashboard/${props.dashboardId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the omni-dashboard resource.
	 */
	static isValidOmniDashboardArn(arn: string): boolean {
		return OmniDashboardArnRegex.test(arn);
	}

	/**
	 * Parses a omni-dashboard ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOmniDashboardArn(
		arn: string,
	): CloudWatchOmniDashboardArnComponents {
		const match = OmniDashboardArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid omni-dashboard ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			dashboardId: match.groups!.dashboardId,
		};
	}

	/**
	 * Builds an ARN for the omni-slo resource.
	 */
	static omniSlo(props: CloudWatchOmniSloArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:omni-slo/${props.sloId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the omni-slo resource.
	 */
	static isValidOmniSloArn(arn: string): boolean {
		return OmniSloArnRegex.test(arn);
	}

	/**
	 * Parses a omni-slo ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOmniSloArn(arn: string): CloudWatchOmniSloArnComponents {
		const match = OmniSloArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid omni-slo ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			sloId: match.groups!.sloId,
		};
	}

	/**
	 * Builds an ARN for the organization-access-grant resource.
	 */
	static organizationAccessGrant(
		props: CloudWatchOrganizationAccessGrantArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:organization-access-grant/${props.grantId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the organization-access-grant resource.
	 */
	static isValidOrganizationAccessGrantArn(arn: string): boolean {
		return OrganizationAccessGrantArnRegex.test(arn);
	}

	/**
	 * Parses a organization-access-grant ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOrganizationAccessGrantArn(
		arn: string,
	): CloudWatchOrganizationAccessGrantArnComponents {
		const match = OrganizationAccessGrantArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid organization-access-grant ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			grantId: match.groups!.grantId,
		};
	}

	/**
	 * Builds an ARN for the organization-domain resource.
	 */
	static organizationDomain(
		props: CloudWatchOrganizationDomainArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:organization-domain/${props.domainId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the organization-domain resource.
	 */
	static isValidOrganizationDomainArn(arn: string): boolean {
		return OrganizationDomainArnRegex.test(arn);
	}

	/**
	 * Parses a organization-domain ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOrganizationDomainArn(
		arn: string,
	): CloudWatchOrganizationDomainArnComponents {
		const match = OrganizationDomainArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid organization-domain ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			domainId: match.groups!.domainId,
		};
	}

	/**
	 * Builds an ARN for the service resource.
	 */
	static service(props: CloudWatchServiceArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:service/${props.serviceName}-${props.uniqueAttributesHex}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the service resource.
	 */
	static isValidServiceArn(arn: string): boolean {
		return ServiceArnRegex.test(arn);
	}

	/**
	 * Parses a service ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseServiceArn(arn: string): CloudWatchServiceArnComponents {
		const match = ServiceArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid service ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			serviceName: match.groups!.serviceName,
			uniqueAttributesHex: match.groups!.uniqueAttributesHex,
		};
	}

	/**
	 * Builds an ARN for the slo resource.
	 */
	static slo(props: CloudWatchSloArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:slo/${props.sloName}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the slo resource.
	 */
	static isValidSloArn(arn: string): boolean {
		return SloArnRegex.test(arn);
	}

	/**
	 * Parses a slo ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseSloArn(arn: string): CloudWatchSloArnComponents {
		const match = SloArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid slo ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			sloName: match.groups!.sloName,
		};
	}

	/**
	 * Builds an ARN for the space resource.
	 */
	static space(props: CloudWatchSpaceArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:space/${props.spaceId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the space resource.
	 */
	static isValidSpaceArn(arn: string): boolean {
		return SpaceArnRegex.test(arn);
	}

	/**
	 * Parses a space ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseSpaceArn(arn: string): CloudWatchSpaceArnComponents {
		const match = SpaceArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid space ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			spaceId: match.groups!.spaceId,
		};
	}

	/**
	 * Builds an ARN for the view resource.
	 */
	static view(props: CloudWatchViewArnProps): string {
		return `arn:${props.partition ?? "aws"}:cloudwatch:${props.region ?? "*"}:${props.account ?? "*"}:view/${props.viewName}/${props.viewId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the view resource.
	 */
	static isValidViewArn(arn: string): boolean {
		return ViewArnRegex.test(arn);
	}

	/**
	 * Parses a view ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseViewArn(arn: string): CloudWatchViewArnComponents {
		const match = ViewArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid view ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			viewName: match.groups!.viewName,
			viewId: match.groups!.viewId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for cloudwatch.
 */
export class CloudWatchOperations {
	/** IAM actions required for the AssociateDatasetKmsKey API call. */
	static readonly AssociateDatasetKmsKey: string[] = [];
	/** IAM actions required for the BatchGetOmniSloReport API call. */
	static readonly BatchGetOmniSloReport: string[] = [
		"cloudwatch:BatchGetOmniSloReport",
	];
	/** IAM actions required for the CompleteExperimentRun API call. */
	static readonly CompleteExperimentRun: string[] = [
		"cloudwatch:CompleteExperimentRun",
	];
	/** IAM actions required for the CreateAccessGrant API call. */
	static readonly CreateAccessGrant: string[] = [
		"cloudwatch:CreateAccessGrant",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateAccessProfile API call. */
	static readonly CreateAccessProfile: string[] = [
		"cloudwatch:CreateAccessProfile",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateAlert API call. */
	static readonly CreateAlert: string[] = [];
	/** IAM actions required for the CreateDomain API call. */
	static readonly CreateDomain: string[] = [
		"cloudwatch:CreateDomain",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateDomainAccessGrantForOrganization API call. */
	static readonly CreateDomainAccessGrantForOrganization: string[] = [
		"cloudwatch:CreateDomainAccessGrantForOrganization",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateDomainForOrganization API call. */
	static readonly CreateDomainForOrganization: string[] = [
		"cloudwatch:CreateDomainForOrganization",
		"iam:PassRole",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateExperiment API call. */
	static readonly CreateExperiment: string[] = [
		"cloudwatch:CreateExperiment",
		"iam:PassRole",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateIntegration API call. */
	static readonly CreateIntegration: string[] = [
		"cloudwatch:CreateIntegration",
		"iam:PassRole",
		"cloudwatch:PutRecords",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateLookup API call. */
	static readonly CreateLookup: string[] = [
		"cloudwatch:CreateLookup",
		"cloudwatch:GetTelemetryQueryResults",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateOmniDashboard API call. */
	static readonly CreateOmniDashboard: string[] = [
		"cloudwatch:CreateOmniDashboard",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateOmniSlo API call. */
	static readonly CreateOmniSlo: string[] = [];
	/** IAM actions required for the CreateOneTimeDeepLinkCode API call. */
	static readonly CreateOneTimeDeepLinkCode: string[] = [
		"cloudwatch:CreateOneTimeDeepLinkCode",
	];
	/** IAM actions required for the CreateProvisioningRolesForOrganization API call. */
	static readonly CreateProvisioningRolesForOrganization: string[] = [
		"cloudwatch:CreateProvisioningRolesForOrganization",
	];
	/** IAM actions required for the CreateResourceMetricsConfiguration API call. */
	static readonly CreateResourceMetricsConfiguration: string[] = [
		"cloudwatch:CreateResourceMetricsConfiguration",
	];
	/** IAM actions required for the CreateSpace API call. */
	static readonly CreateSpace: string[] = [
		"cloudwatch:CreateSpace",
		"iam:PassRole",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the CreateView API call. */
	static readonly CreateView: string[] = [
		"cloudwatch:CreateView",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the DeleteAccessGrant API call. */
	static readonly DeleteAccessGrant: string[] = [
		"cloudwatch:DeleteAccessGrant",
	];
	/** IAM actions required for the DeleteAccessProfile API call. */
	static readonly DeleteAccessProfile: string[] = [
		"cloudwatch:DeleteAccessProfile",
	];
	/** IAM actions required for the DeleteAlarmMuteRule API call. */
	static readonly DeleteAlarmMuteRule: string[] = [
		"cloudwatch:DeleteAlarmMuteRule",
	];
	/** IAM actions required for the DeleteAlarms API call. */
	static readonly DeleteAlarms: string[] = ["cloudwatch:DeleteAlarms"];
	/** IAM actions required for the DeleteAlert API call. */
	static readonly DeleteAlert: string[] = ["cloudwatch:DeleteAlert"];
	/** IAM actions required for the DeleteAnomalyDetector API call. */
	static readonly DeleteAnomalyDetector: string[] = [
		"cloudwatch:DeleteAnomalyDetector",
	];
	/** IAM actions required for the DeleteDashboards API call. */
	static readonly DeleteDashboards: string[] = ["cloudwatch:DeleteDashboards"];
	/** IAM actions required for the DeleteDomain API call. */
	static readonly DeleteDomain: string[] = ["cloudwatch:DeleteDomain"];
	/** IAM actions required for the DeleteDomainAccessGrantForOrganization API call. */
	static readonly DeleteDomainAccessGrantForOrganization: string[] = [
		"cloudwatch:DeleteDomainAccessGrantForOrganization",
	];
	/** IAM actions required for the DeleteDomainForOrganization API call. */
	static readonly DeleteDomainForOrganization: string[] = [
		"cloudwatch:DeleteDomainForOrganization",
	];
	/** IAM actions required for the DeleteExperiment API call. */
	static readonly DeleteExperiment: string[] = ["cloudwatch:DeleteExperiment"];
	/** IAM actions required for the DeleteExperimentRun API call. */
	static readonly DeleteExperimentRun: string[] = [
		"cloudwatch:DeleteExperimentRun",
	];
	/** IAM actions required for the DeleteInsightRules API call. */
	static readonly DeleteInsightRules: string[] = [
		"cloudwatch:DeleteInsightRules",
	];
	/** IAM actions required for the DeleteIntegration API call. */
	static readonly DeleteIntegration: string[] = [
		"cloudwatch:DeleteIntegration",
	];
	/** IAM actions required for the DeleteLookup API call. */
	static readonly DeleteLookup: string[] = ["cloudwatch:DeleteLookup"];
	/** IAM actions required for the DeleteMetricDataQueryDefinition API call. */
	static readonly DeleteMetricDataQueryDefinition: string[] = [
		"cloudwatch:DeleteMetricDataQueryDefinition",
	];
	/** IAM actions required for the DeleteMetricStream API call. */
	static readonly DeleteMetricStream: string[] = [
		"cloudwatch:DeleteMetricStream",
	];
	/** IAM actions required for the DeleteOmniDashboard API call. */
	static readonly DeleteOmniDashboard: string[] = [
		"cloudwatch:DeleteOmniDashboard",
	];
	/** IAM actions required for the DeleteOmniSlo API call. */
	static readonly DeleteOmniSlo: string[] = ["cloudwatch:DeleteOmniSlo"];
	/** IAM actions required for the DeleteResourceMetricsConfiguration API call. */
	static readonly DeleteResourceMetricsConfiguration: string[] = [
		"cloudwatch:DeleteResourceMetricsConfiguration",
	];
	/** IAM actions required for the DeleteSpace API call. */
	static readonly DeleteSpace: string[] = ["cloudwatch:DeleteSpace"];
	/** IAM actions required for the DeleteView API call. */
	static readonly DeleteView: string[] = ["cloudwatch:DeleteView"];
	/** IAM actions required for the DescribeAlarmContributors API call. */
	static readonly DescribeAlarmContributors: string[] = [];
	/** IAM actions required for the DescribeAlarmHistory API call. */
	static readonly DescribeAlarmHistory: string[] = [
		"cloudwatch:DescribeAlarmHistory",
	];
	/** IAM actions required for the DescribeAlarms API call. */
	static readonly DescribeAlarms: string[] = ["cloudwatch:DescribeAlarms"];
	/** IAM actions required for the DescribeAlarmsForMetric API call. */
	static readonly DescribeAlarmsForMetric: string[] = [
		"cloudwatch:DescribeAlarmsForMetric",
	];
	/** IAM actions required for the DescribeAnomalyDetectors API call. */
	static readonly DescribeAnomalyDetectors: string[] = [
		"cloudwatch:DescribeAnomalyDetectors",
	];
	/** IAM actions required for the DescribeInsightRules API call. */
	static readonly DescribeInsightRules: string[] = [
		"cloudwatch:DescribeInsightRules",
	];
	/** IAM actions required for the DisableAlarmActions API call. */
	static readonly DisableAlarmActions: string[] = [
		"cloudwatch:DisableAlarmActions",
	];
	/** IAM actions required for the DisableInsightRules API call. */
	static readonly DisableInsightRules: string[] = [
		"cloudwatch:DisableInsightRules",
	];
	/** IAM actions required for the DisassociateDatasetKmsKey API call. */
	static readonly DisassociateDatasetKmsKey: string[] = [];
	/** IAM actions required for the EnableAlarmActions API call. */
	static readonly EnableAlarmActions: string[] = [
		"cloudwatch:EnableAlarmActions",
	];
	/** IAM actions required for the EnableInsightRules API call. */
	static readonly EnableInsightRules: string[] = [
		"cloudwatch:EnableInsightRules",
	];
	/** IAM actions required for the GetAccessGrant API call. */
	static readonly opGetAccessGrant: string[] = ["cloudwatch:GetAccessGrant"];
	/** IAM actions required for the GetAccessProfile API call. */
	static readonly opGetAccessProfile: string[] = [
		"cloudwatch:GetAccessProfile",
	];
	/** IAM actions required for the GetAlarmMuteRule API call. */
	static readonly opGetAlarmMuteRule: string[] = [
		"cloudwatch:GetAlarmMuteRule",
	];
	/** IAM actions required for the GetAlert API call. */
	static readonly opGetAlert: string[] = ["cloudwatch:GetAlert"];
	/** IAM actions required for the GetContextGraph API call. */
	static readonly opGetContextGraph: string[] = ["cloudwatch:GetContextGraph"];
	/** IAM actions required for the GetDashboard API call. */
	static readonly opGetDashboard: string[] = ["cloudwatch:GetDashboard"];
	/** IAM actions required for the GetDataset API call. */
	static readonly opGetDataset: string[] = ["cloudwatch:GetDataset"];
	/** IAM actions required for the GetDomain API call. */
	static readonly opGetDomain: string[] = ["cloudwatch:GetDomain"];
	/** IAM actions required for the GetDomainAccessGrantForOrganization API call. */
	static readonly opGetDomainAccessGrantForOrganization: string[] = [
		"cloudwatch:GetDomainAccessGrantForOrganization",
	];
	/** IAM actions required for the GetDomainForOrganization API call. */
	static readonly opGetDomainForOrganization: string[] = [
		"cloudwatch:GetDomainForOrganization",
	];
	/** IAM actions required for the GetExperiment API call. */
	static readonly opGetExperiment: string[] = ["cloudwatch:GetExperiment"];
	/** IAM actions required for the GetExperimentRun API call. */
	static readonly opGetExperimentRun: string[] = [
		"cloudwatch:GetExperimentRun",
	];
	/** IAM actions required for the GetInsightRuleReport API call. */
	static readonly opGetInsightRuleReport: string[] = [
		"cloudwatch:GetInsightRuleReport",
	];
	/** IAM actions required for the GetIntegration API call. */
	static readonly opGetIntegration: string[] = ["cloudwatch:GetIntegration"];
	/** IAM actions required for the GetIntelligenceConfiguration API call. */
	static readonly opGetIntelligenceConfiguration: string[] = [
		"cloudwatch:GetIntelligenceConfiguration",
	];
	/** IAM actions required for the GetLookup API call. */
	static readonly opGetLookup: string[] = ["cloudwatch:GetLookup"];
	/** IAM actions required for the GetLookupData API call. */
	static readonly opGetLookupData: string[] = ["cloudwatch:GetLookup"];
	/** IAM actions required for the GetMetricData API call. */
	static readonly opGetMetricData: string[] = ["cloudwatch:GetMetricData"];
	/** IAM actions required for the GetMetricDataQueryDefinition API call. */
	static readonly opGetMetricDataQueryDefinition: string[] = [
		"cloudwatch:GetMetricDataQueryDefinition",
	];
	/** IAM actions required for the GetMetricStatistics API call. */
	static readonly opGetMetricStatistics: string[] = [
		"cloudwatch:GetMetricStatistics",
	];
	/** IAM actions required for the GetMetricStream API call. */
	static readonly opGetMetricStream: string[] = ["cloudwatch:GetMetricStream"];
	/** IAM actions required for the GetMetricWidgetImage API call. */
	static readonly opGetMetricWidgetImage: string[] = [
		"cloudwatch:GetMetricWidgetImage",
	];
	/** IAM actions required for the GetOTelEnrichment API call. */
	static readonly opGetOTelEnrichment: string[] = [
		"cloudwatch:GetOTelEnrichment",
	];
	/** IAM actions required for the GetOmniDashboard API call. */
	static readonly opGetOmniDashboard: string[] = [
		"cloudwatch:GetOmniDashboard",
	];
	/** IAM actions required for the GetOmniSlo API call. */
	static readonly opGetOmniSlo: string[] = ["cloudwatch:GetOmniSlo"];
	/** IAM actions required for the GetResourceMetricsConfiguration API call. */
	static readonly opGetResourceMetricsConfiguration: string[] = [
		"cloudwatch:GetResourceMetricsConfiguration",
	];
	/** IAM actions required for the GetSpace API call. */
	static readonly opGetSpace: string[] = ["cloudwatch:GetSpace"];
	/** IAM actions required for the GetSpaceCredentialsForOrganization API call. */
	static readonly opGetSpaceCredentialsForOrganization: string[] = [
		"cloudwatch:GetSpaceCredentialsForOrganization",
	];
	/** IAM actions required for the GetSpaceDataAccess API call. */
	static readonly opGetSpaceDataAccess: string[] = [
		"cloudwatch:GetSpaceDataAccess",
	];
	/** IAM actions required for the GetTelemetryQueryResults API call. */
	static readonly opGetTelemetryQueryResults: string[] = [
		"cloudwatch:GetTelemetryQueryResults",
	];
	/** IAM actions required for the GetView API call. */
	static readonly opGetView: string[] = ["cloudwatch:GetView"];
	/** IAM actions required for the ListAccessGrants API call. */
	static readonly ListAccessGrants: string[] = ["cloudwatch:ListAccessGrants"];
	/** IAM actions required for the ListAccessProfiles API call. */
	static readonly ListAccessProfiles: string[] = [
		"cloudwatch:ListAccessProfiles",
	];
	/** IAM actions required for the ListAlarmMuteRules API call. */
	static readonly ListAlarmMuteRules: string[] = [
		"cloudwatch:ListAlarmMuteRules",
	];
	/** IAM actions required for the ListAlerts API call. */
	static readonly ListAlerts: string[] = ["cloudwatch:ListAlerts"];
	/** IAM actions required for the ListAnomalies API call. */
	static readonly ListAnomalies: string[] = ["cloudwatch:ListAnomalies"];
	/** IAM actions required for the ListDashboards API call. */
	static readonly ListDashboards: string[] = ["cloudwatch:ListDashboards"];
	/** IAM actions required for the ListDomainAccessGrantsForOrganization API call. */
	static readonly ListDomainAccessGrantsForOrganization: string[] = [
		"cloudwatch:ListDomainAccessGrantsForOrganization",
	];
	/** IAM actions required for the ListDomains API call. */
	static readonly ListDomains: string[] = ["cloudwatch:ListDomains"];
	/** IAM actions required for the ListExperimentRuns API call. */
	static readonly ListExperimentRuns: string[] = [
		"cloudwatch:ListExperimentRuns",
	];
	/** IAM actions required for the ListExperiments API call. */
	static readonly ListExperiments: string[] = ["cloudwatch:ListExperiments"];
	/** IAM actions required for the ListIntegrations API call. */
	static readonly ListIntegrations: string[] = ["cloudwatch:ListIntegrations"];
	/** IAM actions required for the ListLookups API call. */
	static readonly ListLookups: string[] = ["cloudwatch:ListLookups"];
	/** IAM actions required for the ListManagedInsightRules API call. */
	static readonly ListManagedInsightRules: string[] = [
		"cloudwatch:ListManagedInsightRules",
	];
	/** IAM actions required for the ListMetricDataQueryDefinitions API call. */
	static readonly ListMetricDataQueryDefinitions: string[] = [
		"cloudwatch:ListMetricDataQueryDefinitions",
	];
	/** IAM actions required for the ListMetricStreams API call. */
	static readonly ListMetricStreams: string[] = [
		"cloudwatch:ListMetricStreams",
	];
	/** IAM actions required for the ListMetrics API call. */
	static readonly ListMetrics: string[] = ["cloudwatch:ListMetrics"];
	/** IAM actions required for the ListObservations API call. */
	static readonly ListObservations: string[] = ["cloudwatch:ListObservations"];
	/** IAM actions required for the ListOmniDashboards API call. */
	static readonly ListOmniDashboards: string[] = [
		"cloudwatch:ListOmniDashboards",
	];
	/** IAM actions required for the ListOmniSlos API call. */
	static readonly ListOmniSlos: string[] = ["cloudwatch:ListOmniSlos"];
	/** IAM actions required for the ListSpaces API call. */
	static readonly ListSpaces: string[] = ["cloudwatch:ListSpaces"];
	/** IAM actions required for the ListSpacesForOrganization API call. */
	static readonly ListSpacesForOrganization: string[] = [
		"cloudwatch:ListSpacesForOrganization",
	];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = [
		"cloudwatch:ListTagsForResource",
		"oam:ListTagsForResource",
	];
	/** IAM actions required for the ListTelemetryFields API call. */
	static readonly ListTelemetryFields: string[] = [
		"cloudwatch:GetRecords",
		"cloudwatch:ListMetrics",
	];
	/** IAM actions required for the ListTelemetryQuerySessions API call. */
	static readonly ListTelemetryQuerySessions: string[] = [
		"cloudwatch:ListTelemetryQuerySessions",
	];
	/** IAM actions required for the ListViews API call. */
	static readonly ListViews: string[] = ["cloudwatch:ListViews"];
	/** IAM actions required for the PutAlarmMuteRule API call. */
	static readonly PutAlarmMuteRule: string[] = [
		"cloudwatch:PutAlarmMuteRule",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the PutAnomalyDetector API call. */
	static readonly PutAnomalyDetector: string[] = [
		"cloudwatch:PutAnomalyDetector",
	];
	/** IAM actions required for the PutCompositeAlarm API call. */
	static readonly PutCompositeAlarm: string[] = [
		"cloudwatch:ListTagsForResource",
		"cloudwatch:PutCompositeAlarm",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the PutDashboard API call. */
	static readonly PutDashboard: string[] = [
		"cloudwatch:PutDashboard",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the PutExperimentRunResults API call. */
	static readonly PutExperimentRunResults: string[] = [
		"cloudwatch:PutExperimentRunResults",
	];
	/** IAM actions required for the PutInsightRule API call. */
	static readonly PutInsightRule: string[] = [
		"cloudwatch:PutInsightRule",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the PutIntelligenceConfiguration API call. */
	static readonly PutIntelligenceConfiguration: string[] = [
		"cloudwatch:PutIntelligenceConfiguration",
	];
	/** IAM actions required for the PutLogAlarm API call. */
	static readonly PutLogAlarm: string[] = [
		"cloudwatch:ListTagsForResource",
		"iam:PassRole",
		"cloudwatch:PutLogAlarm",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the PutManagedInsightRules API call. */
	static readonly PutManagedInsightRules: string[] = [
		"cloudwatch:PutManagedInsightRules",
	];
	/** IAM actions required for the PutMetricAlarm API call. */
	static readonly PutMetricAlarm: string[] = [
		"cloudwatch:ListTagsForResource",
		"cloudwatch:PutMetricAlarm",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the PutMetricData API call. */
	static readonly PutMetricData: string[] = ["cloudwatch:PutMetricData"];
	/** IAM actions required for the PutMetricDataQueryDefinition API call. */
	static readonly PutMetricDataQueryDefinition: string[] = [
		"cloudwatch:PutMetricDataQueryDefinition",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the PutMetricStream API call. */
	static readonly PutMetricStream: string[] = [
		"iam:PassRole",
		"cloudwatch:PutMetricStream",
		"cloudwatch:TagResource",
	];
	/** IAM actions required for the SearchPrincipals API call. */
	static readonly SearchPrincipals: string[] = ["cloudwatch:SearchPrincipals"];
	/** IAM actions required for the SetAlarmState API call. */
	static readonly opSetAlarmState: string[] = ["cloudwatch:SetAlarmState"];
	/** IAM actions required for the StartExperimentRun API call. */
	static readonly StartExperimentRun: string[] = [
		"cloudwatch:StartExperimentRun",
	];
	/** IAM actions required for the StartMetricStreams API call. */
	static readonly StartMetricStreams: string[] = [
		"cloudwatch:StartMetricStreams",
	];
	/** IAM actions required for the StartOTelEnrichment API call. */
	static readonly StartOTelEnrichment: string[] = [
		"cloudwatch:StartOTelEnrichment",
	];
	/** IAM actions required for the StartTelemetryQuery API call. */
	static readonly StartTelemetryQuery: string[] = [
		"cloudwatch:GetMetricData",
		"cloudwatch:GetRecords",
		"cloudwatch:ListMetrics",
	];
	/** IAM actions required for the StartTelemetryQuerySession API call. */
	static readonly StartTelemetryQuerySession: string[] = [
		"cloudwatch:StartTelemetryQuerySession",
	];
	/** IAM actions required for the StopExperimentRun API call. */
	static readonly StopExperimentRun: string[] = [
		"cloudwatch:StopExperimentRun",
	];
	/** IAM actions required for the StopMetricStreams API call. */
	static readonly StopMetricStreams: string[] = [
		"cloudwatch:StopMetricStreams",
	];
	/** IAM actions required for the StopOTelEnrichment API call. */
	static readonly StopOTelEnrichment: string[] = [
		"cloudwatch:StopOTelEnrichment",
	];
	/** IAM actions required for the StopTelemetryQuery API call. */
	static readonly StopTelemetryQuery: string[] = [
		"cloudwatch:StopTelemetryQuery",
	];
	/** IAM actions required for the StopTelemetryQuerySession API call. */
	static readonly StopTelemetryQuerySession: string[] = [
		"cloudwatch:StopTelemetryQuerySession",
	];
	/** IAM actions required for the SubmitFeedback API call. */
	static readonly SubmitFeedback: string[] = ["cloudwatch:SubmitFeedback"];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = [
		"cloudwatch:TagResource",
		"oam:TagResource",
	];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = [
		"cloudwatch:UntagResource",
		"oam:UntagResource",
	];
	/** IAM actions required for the UpdateAccessProfile API call. */
	static readonly UpdateAccessProfile: string[] = [
		"cloudwatch:UpdateAccessProfile",
	];
	/** IAM actions required for the UpdateAlert API call. */
	static readonly UpdateAlert: string[] = ["cloudwatch:UpdateAlert"];
	/** IAM actions required for the UpdateDomain API call. */
	static readonly UpdateDomain: string[] = ["cloudwatch:UpdateDomain"];
	/** IAM actions required for the UpdateDomainForOrganization API call. */
	static readonly UpdateDomainForOrganization: string[] = [
		"cloudwatch:UpdateDomainForOrganization",
	];
	/** IAM actions required for the UpdateExperiment API call. */
	static readonly UpdateExperiment: string[] = [
		"iam:PassRole",
		"cloudwatch:UpdateExperiment",
	];
	/** IAM actions required for the UpdateIntegration API call. */
	static readonly UpdateIntegration: string[] = [
		"iam:PassRole",
		"cloudwatch:UpdateIntegration",
	];
	/** IAM actions required for the UpdateLookup API call. */
	static readonly UpdateLookup: string[] = ["cloudwatch:UpdateLookup"];
	/** IAM actions required for the UpdateOTelEnrichment API call. */
	static readonly UpdateOTelEnrichment: string[] = [
		"cloudwatch:UpdateOTelEnrichment",
	];
	/** IAM actions required for the UpdateOmniDashboard API call. */
	static readonly UpdateOmniDashboard: string[] = [
		"cloudwatch:UpdateOmniDashboard",
	];
	/** IAM actions required for the UpdateOmniSlo API call. */
	static readonly UpdateOmniSlo: string[] = ["cloudwatch:UpdateOmniSlo"];
	/** IAM actions required for the UpdateResourceMetricsConfiguration API call. */
	static readonly UpdateResourceMetricsConfiguration: string[] = [
		"cloudwatch:UpdateResourceMetricsConfiguration",
	];
	/** IAM actions required for the UpdateSpace API call. */
	static readonly UpdateSpace: string[] = [
		"iam:PassRole",
		"cloudwatch:UpdateSpace",
	];
	/** IAM actions required for the UpdateView API call. */
	static readonly UpdateView: string[] = ["cloudwatch:UpdateView"];
}

/**
 * Condition key constants and builders for cloudwatch.
 */
export class CloudWatchConditions {
	/** Condition keys applicable to the AssumeAccessProfile action. */
	static readonly AssumeAccessProfileConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the BatchGetOmniSloReport action. */
	static readonly BatchGetOmniSloReportConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CompleteExperimentRun action. */
	static readonly CompleteExperimentRunConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateAccessGrant action. */
	static readonly CreateAccessGrantConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateAccessProfile action. */
	static readonly CreateAccessProfileConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateAlert action. */
	static readonly CreateAlertConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateDomainAccessGrantForOrganization action. */
	static readonly CreateDomainAccessGrantForOrganizationConditionKeys: string[] =
		["cloudwatch:HasAccessGrant"];
	/** Condition keys applicable to the CreateExperiment action. */
	static readonly CreateExperimentConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateIntegration action. */
	static readonly CreateIntegrationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateLookup action. */
	static readonly CreateLookupConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateOmniAgentAsset action. */
	static readonly CreateOmniAgentAssetConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateOmniDashboard action. */
	static readonly CreateOmniDashboardConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateOmniSlo action. */
	static readonly CreateOmniSloConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateOmniThread action. */
	static readonly CreateOmniThreadConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the CreateResourceMetricsConfiguration action. */
	static readonly CreateResourceMetricsConfigurationConditionKeys: string[] = [
		"cloudwatch:ResourceArn",
	];
	/** Condition keys applicable to the CreateServiceLevelObjective action. */
	static readonly CreateServiceLevelObjectiveConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateView action. */
	static readonly CreateViewConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteAccessGrant action. */
	static readonly DeleteAccessGrantConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteAccessProfile action. */
	static readonly DeleteAccessProfileConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteAlert action. */
	static readonly DeleteAlertConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteDomainAccessGrantForOrganization action. */
	static readonly DeleteDomainAccessGrantForOrganizationConditionKeys: string[] =
		["cloudwatch:HasAccessGrant"];
	/** Condition keys applicable to the DeleteExperiment action. */
	static readonly DeleteExperimentConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteExperimentRun action. */
	static readonly DeleteExperimentRunConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteIntegration action. */
	static readonly DeleteIntegrationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteLookup action. */
	static readonly DeleteLookupConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteOmniAgentAsset action. */
	static readonly DeleteOmniAgentAssetConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteOmniDashboard action. */
	static readonly DeleteOmniDashboardConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteOmniSlo action. */
	static readonly DeleteOmniSloConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteOmniThread action. */
	static readonly DeleteOmniThreadConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the DeleteResourceMetricsConfiguration action. */
	static readonly DeleteResourceMetricsConfigurationConditionKeys: string[] = [
		"cloudwatch:ResourceArn",
	];
	/** Condition keys applicable to the DeleteView action. */
	static readonly DeleteViewConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetAccessGrant action. */
	static readonly actionGetAccessGrantConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetAccessProfile action. */
	static readonly actionGetAccessProfileConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetAlert action. */
	static readonly actionGetAlertConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetContextGraph action. */
	static readonly actionGetContextGraphConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetDataset action. */
	static readonly actionGetDatasetConditionKeys: string[] = [
		"aws:ResourceTag/${TagKey}",
	];
	/** Condition keys applicable to the GetDomain action. */
	static readonly actionGetDomainConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetDomainAccessGrantForOrganization action. */
	static readonly actionGetDomainAccessGrantForOrganizationConditionKeys: string[] =
		["cloudwatch:HasAccessGrant"];
	/** Condition keys applicable to the GetExperiment action. */
	static readonly actionGetExperimentConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetExperimentRun action. */
	static readonly actionGetExperimentRunConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetIntegration action. */
	static readonly actionGetIntegrationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetIntelligenceConfiguration action. */
	static readonly actionGetIntelligenceConfigurationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetLookup action. */
	static readonly actionGetLookupConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetMetricData action. */
	static readonly actionGetMetricDataConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetOmniAgentAsset action. */
	static readonly actionGetOmniAgentAssetConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetOmniDashboard action. */
	static readonly actionGetOmniDashboardConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetOmniSlo action. */
	static readonly actionGetOmniSloConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetOmniThread action. */
	static readonly actionGetOmniThreadConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetPreferences action. */
	static readonly actionGetPreferencesConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetProfileRecords action. */
	static readonly actionGetProfileRecordsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetRecords action. */
	static readonly actionGetRecordsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetResourceMetricsConfiguration action. */
	static readonly actionGetResourceMetricsConfigurationConditionKeys: string[] =
		["cloudwatch:ResourceArn"];
	/** Condition keys applicable to the GetSpace action. */
	static readonly actionGetSpaceConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetSpaceDataAccess action. */
	static readonly actionGetSpaceDataAccessConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetTelemetryQueryResults action. */
	static readonly actionGetTelemetryQueryResultsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the GetView action. */
	static readonly actionGetViewConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the InvokeIntegration action. */
	static readonly InvokeIntegrationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListAccessGrants action. */
	static readonly ListAccessGrantsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListAccessProfiles action. */
	static readonly ListAccessProfilesConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListAlertContributors action. */
	static readonly ListAlertContributorsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListAlerts action. */
	static readonly ListAlertsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListAnomalies action. */
	static readonly ListAnomaliesConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListDomainAccessGrantsForOrganization action. */
	static readonly ListDomainAccessGrantsForOrganizationConditionKeys: string[] =
		["cloudwatch:HasAccessGrant"];
	/** Condition keys applicable to the ListExperimentRuns action. */
	static readonly ListExperimentRunsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListExperiments action. */
	static readonly ListExperimentsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListIntegrationTargets action. */
	static readonly ListIntegrationTargetsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListIntegrations action. */
	static readonly ListIntegrationsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListLookups action. */
	static readonly ListLookupsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListManagedInsightRules action. */
	static readonly ListManagedInsightRulesConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:requestManagedResourceARNs",
	];
	/** Condition keys applicable to the ListMetrics action. */
	static readonly ListMetricsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListObservations action. */
	static readonly ListObservationsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListOmniAgentAssets action. */
	static readonly ListOmniAgentAssetsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListOmniDashboards action. */
	static readonly ListOmniDashboardsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListOmniSlos action. */
	static readonly ListOmniSlosConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListOmniThreads action. */
	static readonly ListOmniThreadsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListSpaceAccess action. */
	static readonly ListSpaceAccessConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListSpaces action. */
	static readonly ListSpacesConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListSpacesForOrganization action. */
	static readonly ListSpacesForOrganizationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListTagsForResource action. */
	static readonly ListTagsForResourceConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListTelemetryFields action. */
	static readonly ListTelemetryFieldsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListTelemetryQuerySessions action. */
	static readonly ListTelemetryQuerySessionsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the ListViews action. */
	static readonly ListViewsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the PutAlarmMuteRule action. */
	static readonly PutAlarmMuteRuleConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the PutCompositeAlarm action. */
	static readonly PutCompositeAlarmConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:AlarmActions",
		"cloudwatch:AlarmTagsPropagationEnabled",
	];
	/** Condition keys applicable to the PutDashboard action. */
	static readonly PutDashboardConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the PutExperimentRunResults action. */
	static readonly PutExperimentRunResultsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the PutInsightRule action. */
	static readonly PutInsightRuleConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:requestInsightRuleLogGroups",
	];
	/** Condition keys applicable to the PutIntelligenceConfiguration action. */
	static readonly PutIntelligenceConfigurationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the PutLogAlarm action. */
	static readonly PutLogAlarmConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:AlarmActions",
		"cloudwatch:AlarmTagsPropagationEnabled",
	];
	/** Condition keys applicable to the PutManagedInsightRules action. */
	static readonly PutManagedInsightRulesConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:requestManagedResourceARNs",
	];
	/** Condition keys applicable to the PutMetricAlarm action. */
	static readonly PutMetricAlarmConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:AlarmActions",
		"cloudwatch:AlarmTagsPropagationEnabled",
	];
	/** Condition keys applicable to the PutMetricData action. */
	static readonly PutMetricDataConditionKeys: string[] = [
		"cloudwatch:namespace",
	];
	/** Condition keys applicable to the PutMetricDataQueryDefinition action. */
	static readonly PutMetricDataQueryDefinitionConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the PutMetricStream action. */
	static readonly PutMetricStreamConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the PutRecords action. */
	static readonly PutRecordsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the SearchPrincipals action. */
	static readonly SearchPrincipalsConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the StartExperimentRun action. */
	static readonly StartExperimentRunConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the StartOmniThreadSession action. */
	static readonly StartOmniThreadSessionConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the StartTelemetryQuery action. */
	static readonly StartTelemetryQueryConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the StartTelemetryQuerySession action. */
	static readonly StartTelemetryQuerySessionConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the StopExperimentRun action. */
	static readonly StopExperimentRunConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the StopTelemetryQuery action. */
	static readonly StopTelemetryQueryConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the StopTelemetryQuerySession action. */
	static readonly StopTelemetryQuerySessionConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the SubmitFeedback action. */
	static readonly SubmitFeedbackConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the TagResource action. */
	static readonly TagResourceConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UntagResource action. */
	static readonly UntagResourceConditionKeys: string[] = [
		"aws:TagKeys",
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateAccessProfile action. */
	static readonly UpdateAccessProfileConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateAlert action. */
	static readonly UpdateAlertConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateExperiment action. */
	static readonly UpdateExperimentConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateIntegration action. */
	static readonly UpdateIntegrationConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateLookup action. */
	static readonly UpdateLookupConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateOmniAgentAsset action. */
	static readonly UpdateOmniAgentAssetConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateOmniDashboard action. */
	static readonly UpdateOmniDashboardConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateOmniSlo action. */
	static readonly UpdateOmniSloConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateOmniThread action. */
	static readonly UpdateOmniThreadConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdatePreferences action. */
	static readonly UpdatePreferencesConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateResourceMetricsConfiguration action. */
	static readonly UpdateResourceMetricsConfigurationConditionKeys: string[] = [
		"cloudwatch:ResourceArn",
	];
	/** Condition keys applicable to the UpdateSpace action. */
	static readonly UpdateSpaceConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];
	/** Condition keys applicable to the UpdateView action. */
	static readonly UpdateViewConditionKeys: string[] = [
		"cloudwatch:HasAccessGrant",
	];

	/** Condition key: aws:RequestTag/${TagKey} (String) */
	static readonly AWS_REQUEST_TAG = "aws:RequestTag/${TagKey}";
	/** Condition key: aws:ResourceTag/${TagKey} (String) */
	static readonly AWS_RESOURCE_TAG = "aws:ResourceTag/${TagKey}";
	/** Condition key: aws:TagKeys (ArrayOfString) */
	static readonly AWS_TAG_KEYS = "aws:TagKeys";
	/** Condition key: cloudwatch:AlarmActions (ArrayOfString) */
	static readonly ALARM_ACTIONS = "cloudwatch:AlarmActions";
	/** Condition key: cloudwatch:AlarmTagsPropagationEnabled (Bool) */
	static readonly ALARM_TAGS_PROPAGATION_ENABLED =
		"cloudwatch:AlarmTagsPropagationEnabled";
	/** Condition key: cloudwatch:HasAccessGrant (String) */
	static readonly HAS_ACCESS_GRANT = "cloudwatch:HasAccessGrant";
	/** Condition key: cloudwatch:ResourceArn (ARN) */
	static readonly RESOURCE_ARN = "cloudwatch:ResourceArn";
	/** Condition key: cloudwatch:namespace (String) */
	static readonly NAMESPACE = "cloudwatch:namespace";
	/** Condition key: cloudwatch:requestInsightRuleLogGroups (ArrayOfString) */
	static readonly REQUEST_INSIGHT_RULE_LOG_GROUPS =
		"cloudwatch:requestInsightRuleLogGroups";
	/** Condition key: cloudwatch:requestManagedResourceARNs (ArrayOfARN) */
	static readonly REQUEST_MANAGED_RESOURCE_AR_NS =
		"cloudwatch:requestManagedResourceARNs";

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
	 * Generates a condition block for `cloudwatch:AlarmActions`.
	 */
	static alarmActions(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": { "cloudwatch:AlarmActions": values },
		};
	}

	/**
	 * Generates a condition block for `cloudwatch:AlarmTagsPropagationEnabled`.
	 */
	static alarmTagsPropagationEnabled(
		value: boolean,
	): Record<string, Record<string, boolean>> {
		return { Bool: { "cloudwatch:AlarmTagsPropagationEnabled": value } };
	}

	/**
	 * Generates a condition block for `cloudwatch:HasAccessGrant`.
	 */
	static hasAccessGrant(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "cloudwatch:HasAccessGrant": value } };
	}

	/**
	 * Generates a condition block for `cloudwatch:ResourceArn`.
	 */
	static resourceARN(value: string): Record<string, Record<string, string>> {
		return { ArnEquals: { "cloudwatch:ResourceArn": value } };
	}

	/**
	 * Generates a condition block for `cloudwatch:namespace`.
	 */
	static namespace(value: string): Record<string, Record<string, string>> {
		return { StringEquals: { "cloudwatch:namespace": value } };
	}

	/**
	 * Generates a condition block for `cloudwatch:requestInsightRuleLogGroups`.
	 */
	static requestInsightRuleLogGroups(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:StringEquals": {
				"cloudwatch:requestInsightRuleLogGroups": values,
			},
		};
	}

	/**
	 * Generates a condition block for `cloudwatch:requestManagedResourceARNs`.
	 */
	static requestManagedResourceArNs(
		values: string[],
	): Record<string, Record<string, string[]>> {
		return {
			"ForAllValues:ArnEquals": {
				"cloudwatch:requestManagedResourceARNs": values,
			},
		};
	}
}
