// =============================================================================
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
// Generated from AWS Service Authorization Reference data
// Source: data/service-reference/odb.json
// Run `npx projen generate-constants` to regenerate
// =============================================================================

/**
 * IAM action constants for the odb service.
 */
export class OdbActions {
	/** The IAM service prefix. */
	static readonly SERVICE_PREFIX = "odb";

	/** [Write] odb:AcceptMarketplaceRegistration */
	static readonly AcceptMarketplaceRegistration =
		"odb:AcceptMarketplaceRegistration";
	/** [Write] odb:AssociateIamRoleToResource */
	static readonly AssociateIamRoleToResource = "odb:AssociateIamRoleToResource";
	/** [Write] odb:AssociateVirtualMachinesToCloudVmCluster */
	static readonly AssociateVirtualMachinesToCloudVmCluster =
		"odb:AssociateVirtualMachinesToCloudVmCluster";
	/** [Write] odb:AssociateVirtualMachinesToExadbVmCluster */
	static readonly AssociateVirtualMachinesToExadbVmCluster =
		"odb:AssociateVirtualMachinesToExadbVmCluster";
	/** [Write] odb:CreateAutonomousDatabase */
	static readonly CreateAutonomousDatabase = "odb:CreateAutonomousDatabase";
	/** [Write] odb:CreateAutonomousDatabaseBackup */
	static readonly CreateAutonomousDatabaseBackup =
		"odb:CreateAutonomousDatabaseBackup";
	/** [Write] odb:CreateAutonomousDatabaseWallet */
	static readonly CreateAutonomousDatabaseWallet =
		"odb:CreateAutonomousDatabaseWallet";
	/** [Write] odb:CreateCloudAutonomousVmCluster */
	static readonly CreateCloudAutonomousVmCluster =
		"odb:CreateCloudAutonomousVmCluster";
	/** [Write] odb:CreateCloudExadataInfrastructure */
	static readonly CreateCloudExadataInfrastructure =
		"odb:CreateCloudExadataInfrastructure";
	/** [Write] odb:CreateCloudVmCluster */
	static readonly CreateCloudVmCluster = "odb:CreateCloudVmCluster";
	/** [Write] odb:CreateDbNode */
	static readonly CreateDbNode = "odb:CreateDbNode";
	/** [Write] odb:CreateExadbVmCluster */
	static readonly CreateExadbVmCluster = "odb:CreateExadbVmCluster";
	/** [Write] odb:CreateExascaleDbStorageVault */
	static readonly CreateExascaleDbStorageVault =
		"odb:CreateExascaleDbStorageVault";
	/** [Write] odb:CreateGrantShare */
	static readonly CreateGrantShare = "odb:CreateGrantShare";
	/** [Write] odb:CreateOdbNetwork */
	static readonly CreateOdbNetwork = "odb:CreateOdbNetwork";
	/** [Write] odb:CreateOdbPeeringConnection */
	static readonly CreateOdbPeeringConnection = "odb:CreateOdbPeeringConnection";
	/** [Write] odb:CreateOutboundIntegration */
	static readonly CreateOutboundIntegration = "odb:CreateOutboundIntegration";
	/** [Write] odb:DeleteAutonomousDatabase */
	static readonly DeleteAutonomousDatabase = "odb:DeleteAutonomousDatabase";
	/** [Write] odb:DeleteAutonomousDatabaseBackup */
	static readonly DeleteAutonomousDatabaseBackup =
		"odb:DeleteAutonomousDatabaseBackup";
	/** [Write] odb:DeleteCloudAutonomousVmCluster */
	static readonly DeleteCloudAutonomousVmCluster =
		"odb:DeleteCloudAutonomousVmCluster";
	/** [Write] odb:DeleteCloudExadataInfrastructure */
	static readonly DeleteCloudExadataInfrastructure =
		"odb:DeleteCloudExadataInfrastructure";
	/** [Write] odb:DeleteCloudVmCluster */
	static readonly DeleteCloudVmCluster = "odb:DeleteCloudVmCluster";
	/** [Write] odb:DeleteDbNode */
	static readonly DeleteDbNode = "odb:DeleteDbNode";
	/** [Write] odb:DeleteExadbVmCluster */
	static readonly DeleteExadbVmCluster = "odb:DeleteExadbVmCluster";
	/** [Write] odb:DeleteExascaleDbStorageVault */
	static readonly DeleteExascaleDbStorageVault =
		"odb:DeleteExascaleDbStorageVault";
	/** [Write] odb:DeleteGrantShare */
	static readonly DeleteGrantShare = "odb:DeleteGrantShare";
	/** [Write] odb:DeleteOdbNetwork */
	static readonly DeleteOdbNetwork = "odb:DeleteOdbNetwork";
	/** [Write] odb:DeleteOdbPeeringConnection */
	static readonly DeleteOdbPeeringConnection = "odb:DeleteOdbPeeringConnection";
	/** [Write] odb:DeleteResourcePolicy */
	static readonly DeleteResourcePolicy = "odb:DeleteResourcePolicy";
	/** [Write] odb:DisassociateIamRoleFromResource */
	static readonly DisassociateIamRoleFromResource =
		"odb:DisassociateIamRoleFromResource";
	/** [Write] odb:DisassociateVirtualMachinesFromCloudVmCluster */
	static readonly DisassociateVirtualMachinesFromCloudVmCluster =
		"odb:DisassociateVirtualMachinesFromCloudVmCluster";
	/** [Write] odb:DisassociateVirtualMachinesFromExadbVmCluster */
	static readonly DisassociateVirtualMachinesFromExadbVmCluster =
		"odb:DisassociateVirtualMachinesFromExadbVmCluster";
	/** [Write] odb:FailoverAutonomousDatabase */
	static readonly FailoverAutonomousDatabase = "odb:FailoverAutonomousDatabase";
	/** [Read] odb:GetAutonomousDatabase */
	static readonly actionGetAutonomousDatabase = "odb:GetAutonomousDatabase";
	/** [Read] odb:GetAutonomousDatabaseBackup */
	static readonly actionGetAutonomousDatabaseBackup =
		"odb:GetAutonomousDatabaseBackup";
	/** [Read] odb:GetAutonomousDatabaseWalletDetails */
	static readonly actionGetAutonomousDatabaseWalletDetails =
		"odb:GetAutonomousDatabaseWalletDetails";
	/** [Read] odb:GetCloudAutonomousVmCluster */
	static readonly actionGetCloudAutonomousVmCluster =
		"odb:GetCloudAutonomousVmCluster";
	/** [Read] odb:GetCloudExadataInfrastructure */
	static readonly actionGetCloudExadataInfrastructure =
		"odb:GetCloudExadataInfrastructure";
	/** [Read] odb:GetCloudExadataInfrastructureUnallocatedResources */
	static readonly actionGetCloudExadataInfrastructureUnallocatedResources =
		"odb:GetCloudExadataInfrastructureUnallocatedResources";
	/** [Read] odb:GetCloudVmCluster */
	static readonly actionGetCloudVmCluster = "odb:GetCloudVmCluster";
	/** [Read] odb:GetDbNode */
	static readonly actionGetDbNode = "odb:GetDbNode";
	/** [Read] odb:GetDbServer */
	static readonly actionGetDbServer = "odb:GetDbServer";
	/** [Read] odb:GetExadbVmCluster */
	static readonly actionGetExadbVmCluster = "odb:GetExadbVmCluster";
	/** [Read] odb:GetExascaleDbStorageVault */
	static readonly actionGetExascaleDbStorageVault =
		"odb:GetExascaleDbStorageVault";
	/** [Read] odb:GetOciOnboardingStatus */
	static readonly actionGetOciOnboardingStatus = "odb:GetOciOnboardingStatus";
	/** [Read] odb:GetOdbNetwork */
	static readonly actionGetOdbNetwork = "odb:GetOdbNetwork";
	/** [Read] odb:GetOdbPeeringConnection */
	static readonly actionGetOdbPeeringConnection = "odb:GetOdbPeeringConnection";
	/** [Read] odb:GetResourcePolicy */
	static readonly actionGetResourcePolicy = "odb:GetResourcePolicy";
	/** [Write] odb:InitializeService */
	static readonly InitializeService = "odb:InitializeService";
	/** [List] odb:ListAutonomousDatabaseBackups */
	static readonly ListAutonomousDatabaseBackups =
		"odb:ListAutonomousDatabaseBackups";
	/** [List] odb:ListAutonomousDatabaseCharacterSets */
	static readonly ListAutonomousDatabaseCharacterSets =
		"odb:ListAutonomousDatabaseCharacterSets";
	/** [List] odb:ListAutonomousDatabaseClones */
	static readonly ListAutonomousDatabaseClones =
		"odb:ListAutonomousDatabaseClones";
	/** [List] odb:ListAutonomousDatabasePeers */
	static readonly ListAutonomousDatabasePeers =
		"odb:ListAutonomousDatabasePeers";
	/** [List] odb:ListAutonomousDatabaseRefreshableClones */
	static readonly ListAutonomousDatabaseRefreshableClones =
		"odb:ListAutonomousDatabaseRefreshableClones";
	/** [List] odb:ListAutonomousDatabaseVersions */
	static readonly ListAutonomousDatabaseVersions =
		"odb:ListAutonomousDatabaseVersions";
	/** [List] odb:ListAutonomousDatabases */
	static readonly ListAutonomousDatabases = "odb:ListAutonomousDatabases";
	/** [List] odb:ListAutonomousVirtualMachines */
	static readonly ListAutonomousVirtualMachines =
		"odb:ListAutonomousVirtualMachines";
	/** [List] odb:ListCloudAutonomousVmClusters */
	static readonly ListCloudAutonomousVmClusters =
		"odb:ListCloudAutonomousVmClusters";
	/** [List] odb:ListCloudExadataInfrastructures */
	static readonly ListCloudExadataInfrastructures =
		"odb:ListCloudExadataInfrastructures";
	/** [List] odb:ListCloudVmClusters */
	static readonly ListCloudVmClusters = "odb:ListCloudVmClusters";
	/** [List] odb:ListDbNodes */
	static readonly ListDbNodes = "odb:ListDbNodes";
	/** [List] odb:ListDbServers */
	static readonly ListDbServers = "odb:ListDbServers";
	/** [List] odb:ListDbSystemShapes */
	static readonly ListDbSystemShapes = "odb:ListDbSystemShapes";
	/** [List] odb:ListExadbVmClusters */
	static readonly ListExadbVmClusters = "odb:ListExadbVmClusters";
	/** [List] odb:ListExascaleDbStorageVaults */
	static readonly ListExascaleDbStorageVaults =
		"odb:ListExascaleDbStorageVaults";
	/** [List] odb:ListFlexComponents */
	static readonly ListFlexComponents = "odb:ListFlexComponents";
	/** [List] odb:ListGiMinorVersions */
	static readonly ListGiMinorVersions = "odb:ListGiMinorVersions";
	/** [List] odb:ListGiVersions */
	static readonly ListGiVersions = "odb:ListGiVersions";
	/** [List] odb:ListOdbNetworks */
	static readonly ListOdbNetworks = "odb:ListOdbNetworks";
	/** [List] odb:ListOdbPeeringConnections */
	static readonly ListOdbPeeringConnections = "odb:ListOdbPeeringConnections";
	/** [List] odb:ListSystemVersions */
	static readonly ListSystemVersions = "odb:ListSystemVersions";
	/** [Read] odb:ListTagsForResource */
	static readonly ListTagsForResource = "odb:ListTagsForResource";
	/** [Write] odb:PutResourcePolicy */
	static readonly PutResourcePolicy = "odb:PutResourcePolicy";
	/** [Write] odb:RebootAutonomousDatabase */
	static readonly RebootAutonomousDatabase = "odb:RebootAutonomousDatabase";
	/** [Write] odb:RebootDbNode */
	static readonly RebootDbNode = "odb:RebootDbNode";
	/** [Write] odb:RestoreAutonomousDatabase */
	static readonly RestoreAutonomousDatabase = "odb:RestoreAutonomousDatabase";
	/** [Write] odb:ShrinkAutonomousDatabase */
	static readonly ShrinkAutonomousDatabase = "odb:ShrinkAutonomousDatabase";
	/** [Write] odb:StartAutonomousDatabase */
	static readonly StartAutonomousDatabase = "odb:StartAutonomousDatabase";
	/** [Write] odb:StartAutonomousDatabaseRefresh */
	static readonly StartAutonomousDatabaseRefresh =
		"odb:StartAutonomousDatabaseRefresh";
	/** [Write] odb:StartDbNode */
	static readonly StartDbNode = "odb:StartDbNode";
	/** [Write] odb:StopAutonomousDatabase */
	static readonly StopAutonomousDatabase = "odb:StopAutonomousDatabase";
	/** [Write] odb:StopDbNode */
	static readonly StopDbNode = "odb:StopDbNode";
	/** [Write] odb:SwitchoverAutonomousDatabase */
	static readonly SwitchoverAutonomousDatabase =
		"odb:SwitchoverAutonomousDatabase";
	/** [Tagging] odb:TagResource */
	static readonly TagResource = "odb:TagResource";
	/** [Tagging] odb:UntagResource */
	static readonly UntagResource = "odb:UntagResource";
	/** [Write] odb:UpdateAutonomousDatabase */
	static readonly UpdateAutonomousDatabase = "odb:UpdateAutonomousDatabase";
	/** [Write] odb:UpdateAutonomousDatabaseBackup */
	static readonly UpdateAutonomousDatabaseBackup =
		"odb:UpdateAutonomousDatabaseBackup";
	/** [Write] odb:UpdateCloudAutonomousVmCluster */
	static readonly UpdateCloudAutonomousVmCluster =
		"odb:UpdateCloudAutonomousVmCluster";
	/** [Write] odb:UpdateCloudExadataInfrastructure */
	static readonly UpdateCloudExadataInfrastructure =
		"odb:UpdateCloudExadataInfrastructure";
	/** [Write] odb:UpdateCloudExadataInfrastructureStorageCapacity */
	static readonly UpdateCloudExadataInfrastructureStorageCapacity =
		"odb:UpdateCloudExadataInfrastructureStorageCapacity";
	/** [Write] odb:UpdateCloudVmCluster */
	static readonly UpdateCloudVmCluster = "odb:UpdateCloudVmCluster";
	/** [Write] odb:UpdateExadbVmCluster */
	static readonly UpdateExadbVmCluster = "odb:UpdateExadbVmCluster";
	/** [Write] odb:UpdateExascaleCloudExadataInfrastructure */
	static readonly UpdateExascaleCloudExadataInfrastructure =
		"odb:UpdateExascaleCloudExadataInfrastructure";
	/** [Write] odb:UpdateExascaleDbStorageVault */
	static readonly UpdateExascaleDbStorageVault =
		"odb:UpdateExascaleDbStorageVault";
	/** [Write] odb:UpdateGrantShare */
	static readonly UpdateGrantShare = "odb:UpdateGrantShare";
	/** [Write] odb:UpdateOdbNetwork */
	static readonly UpdateOdbNetwork = "odb:UpdateOdbNetwork";
	/** [Write] odb:UpdateOdbPeeringConnection */
	static readonly UpdateOdbPeeringConnection = "odb:UpdateOdbPeeringConnection";
	/** [Write] odb:UpdateOutboundIntegration */
	static readonly UpdateOutboundIntegration = "odb:UpdateOutboundIntegration";

	/** All read-level actions. */
	static readonly AllReadActions: string[] = [
		OdbActions.actionGetAutonomousDatabase,
		OdbActions.actionGetAutonomousDatabaseBackup,
		OdbActions.actionGetAutonomousDatabaseWalletDetails,
		OdbActions.actionGetCloudAutonomousVmCluster,
		OdbActions.actionGetCloudExadataInfrastructure,
		OdbActions.actionGetCloudExadataInfrastructureUnallocatedResources,
		OdbActions.actionGetCloudVmCluster,
		OdbActions.actionGetDbNode,
		OdbActions.actionGetDbServer,
		OdbActions.actionGetExadbVmCluster,
		OdbActions.actionGetExascaleDbStorageVault,
		OdbActions.actionGetOciOnboardingStatus,
		OdbActions.actionGetOdbNetwork,
		OdbActions.actionGetOdbPeeringConnection,
		OdbActions.actionGetResourcePolicy,
		OdbActions.ListTagsForResource,
	];
	/** All write-level actions. */
	static readonly AllWriteActions: string[] = [
		OdbActions.AcceptMarketplaceRegistration,
		OdbActions.AssociateIamRoleToResource,
		OdbActions.AssociateVirtualMachinesToCloudVmCluster,
		OdbActions.AssociateVirtualMachinesToExadbVmCluster,
		OdbActions.CreateAutonomousDatabase,
		OdbActions.CreateAutonomousDatabaseBackup,
		OdbActions.CreateAutonomousDatabaseWallet,
		OdbActions.CreateCloudAutonomousVmCluster,
		OdbActions.CreateCloudExadataInfrastructure,
		OdbActions.CreateCloudVmCluster,
		OdbActions.CreateDbNode,
		OdbActions.CreateExadbVmCluster,
		OdbActions.CreateExascaleDbStorageVault,
		OdbActions.CreateGrantShare,
		OdbActions.CreateOdbNetwork,
		OdbActions.CreateOdbPeeringConnection,
		OdbActions.CreateOutboundIntegration,
		OdbActions.DeleteAutonomousDatabase,
		OdbActions.DeleteAutonomousDatabaseBackup,
		OdbActions.DeleteCloudAutonomousVmCluster,
		OdbActions.DeleteCloudExadataInfrastructure,
		OdbActions.DeleteCloudVmCluster,
		OdbActions.DeleteDbNode,
		OdbActions.DeleteExadbVmCluster,
		OdbActions.DeleteExascaleDbStorageVault,
		OdbActions.DeleteGrantShare,
		OdbActions.DeleteOdbNetwork,
		OdbActions.DeleteOdbPeeringConnection,
		OdbActions.DeleteResourcePolicy,
		OdbActions.DisassociateIamRoleFromResource,
		OdbActions.DisassociateVirtualMachinesFromCloudVmCluster,
		OdbActions.DisassociateVirtualMachinesFromExadbVmCluster,
		OdbActions.FailoverAutonomousDatabase,
		OdbActions.InitializeService,
		OdbActions.PutResourcePolicy,
		OdbActions.RebootAutonomousDatabase,
		OdbActions.RebootDbNode,
		OdbActions.RestoreAutonomousDatabase,
		OdbActions.ShrinkAutonomousDatabase,
		OdbActions.StartAutonomousDatabase,
		OdbActions.StartAutonomousDatabaseRefresh,
		OdbActions.StartDbNode,
		OdbActions.StopAutonomousDatabase,
		OdbActions.StopDbNode,
		OdbActions.SwitchoverAutonomousDatabase,
		OdbActions.UpdateAutonomousDatabase,
		OdbActions.UpdateAutonomousDatabaseBackup,
		OdbActions.UpdateCloudAutonomousVmCluster,
		OdbActions.UpdateCloudExadataInfrastructure,
		OdbActions.UpdateCloudExadataInfrastructureStorageCapacity,
		OdbActions.UpdateCloudVmCluster,
		OdbActions.UpdateExadbVmCluster,
		OdbActions.UpdateExascaleCloudExadataInfrastructure,
		OdbActions.UpdateExascaleDbStorageVault,
		OdbActions.UpdateGrantShare,
		OdbActions.UpdateOdbNetwork,
		OdbActions.UpdateOdbPeeringConnection,
		OdbActions.UpdateOutboundIntegration,
	];
	/** All list-level actions. */
	static readonly AllListActions: string[] = [
		OdbActions.ListAutonomousDatabaseBackups,
		OdbActions.ListAutonomousDatabaseCharacterSets,
		OdbActions.ListAutonomousDatabaseClones,
		OdbActions.ListAutonomousDatabasePeers,
		OdbActions.ListAutonomousDatabaseRefreshableClones,
		OdbActions.ListAutonomousDatabaseVersions,
		OdbActions.ListAutonomousDatabases,
		OdbActions.ListAutonomousVirtualMachines,
		OdbActions.ListCloudAutonomousVmClusters,
		OdbActions.ListCloudExadataInfrastructures,
		OdbActions.ListCloudVmClusters,
		OdbActions.ListDbNodes,
		OdbActions.ListDbServers,
		OdbActions.ListDbSystemShapes,
		OdbActions.ListExadbVmClusters,
		OdbActions.ListExascaleDbStorageVaults,
		OdbActions.ListFlexComponents,
		OdbActions.ListGiMinorVersions,
		OdbActions.ListGiVersions,
		OdbActions.ListOdbNetworks,
		OdbActions.ListOdbPeeringConnections,
		OdbActions.ListSystemVersions,
	];
	/** All permission-management-level actions. */
	static readonly AllPermissionManagementActions: string[] = [];
	/** All tagging-level actions. */
	static readonly AllTaggingActions: string[] = [
		OdbActions.TagResource,
		OdbActions.UntagResource,
	];
}

/**
 * Properties for building a autonomous-database ARN.
 */
export interface OdbAutonomousDatabaseArnProps {
	/** The AutonomousDatabaseId component of the ARN. */
	readonly autonomousDatabaseId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a autonomous-database ARN.
 */
export interface OdbAutonomousDatabaseArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AutonomousDatabaseId component. */
	readonly autonomousDatabaseId: string;
}

/**
 * Properties for building a autonomous-database-backup ARN.
 */
export interface OdbAutonomousDatabaseBackupArnProps {
	/** The AutonomousDatabaseBackupId component of the ARN. */
	readonly autonomousDatabaseBackupId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a autonomous-database-backup ARN.
 */
export interface OdbAutonomousDatabaseBackupArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The AutonomousDatabaseBackupId component. */
	readonly autonomousDatabaseBackupId: string;
}

/**
 * Properties for building a cloud-autonomous-vm-cluster ARN.
 */
export interface OdbCloudAutonomousVmClusterArnProps {
	/** The CloudAutonomousVmClusterId component of the ARN. */
	readonly cloudAutonomousVmClusterId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a cloud-autonomous-vm-cluster ARN.
 */
export interface OdbCloudAutonomousVmClusterArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CloudAutonomousVmClusterId component. */
	readonly cloudAutonomousVmClusterId: string;
}

/**
 * Properties for building a cloud-exadata-infrastructure ARN.
 */
export interface OdbCloudExadataInfrastructureArnProps {
	/** The CloudExadataInfrastructureId component of the ARN. */
	readonly cloudExadataInfrastructureId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a cloud-exadata-infrastructure ARN.
 */
export interface OdbCloudExadataInfrastructureArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CloudExadataInfrastructureId component. */
	readonly cloudExadataInfrastructureId: string;
}

/**
 * Properties for building a cloud-vm-cluster ARN.
 */
export interface OdbCloudVmClusterArnProps {
	/** The CloudVmClusterId component of the ARN. */
	readonly cloudVmClusterId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a cloud-vm-cluster ARN.
 */
export interface OdbCloudVmClusterArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The CloudVmClusterId component. */
	readonly cloudVmClusterId: string;
}

/**
 * Properties for building a db-node ARN.
 */
export interface OdbDBNodeArnProps {
	/** The DbNodeId component of the ARN. */
	readonly dbNodeId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a db-node ARN.
 */
export interface OdbDBNodeArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The DbNodeId component. */
	readonly dbNodeId: string;
}

/**
 * Properties for building a exadb-vm-cluster ARN.
 */
export interface OdbExadbVmClusterArnProps {
	/** The ExadbVmClusterId component of the ARN. */
	readonly exadbVmClusterId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a exadb-vm-cluster ARN.
 */
export interface OdbExadbVmClusterArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ExadbVmClusterId component. */
	readonly exadbVmClusterId: string;
}

/**
 * Properties for building a exascale-db-storage-vault ARN.
 */
export interface OdbExascaleDBStorageVaultArnProps {
	/** The ExascaleDbStorageVaultId component of the ARN. */
	readonly exascaleDBStorageVaultId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a exascale-db-storage-vault ARN.
 */
export interface OdbExascaleDBStorageVaultArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The ExascaleDbStorageVaultId component. */
	readonly exascaleDBStorageVaultId: string;
}

/**
 * Properties for building a odb-network ARN.
 */
export interface OdbOdbNetworkArnProps {
	/** The OdbNetworkId component of the ARN. */
	readonly odbNetworkId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a odb-network ARN.
 */
export interface OdbOdbNetworkArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The OdbNetworkId component. */
	readonly odbNetworkId: string;
}

/**
 * Properties for building a odb-peering-connection ARN.
 */
export interface OdbOdbPeeringConnectionArnProps {
	/** The OdbPeeringConnectionId component of the ARN. */
	readonly odbPeeringConnectionId: string;
	/** AWS region. Defaults to "*". */
	readonly region?: string;
	/** AWS account ID. Defaults to "*". */
	readonly account?: string;
	/** AWS partition. Defaults to "aws". */
	readonly partition?: string;
}

/**
 * Parsed components of a odb-peering-connection ARN.
 */
export interface OdbOdbPeeringConnectionArnComponents {
	/** AWS partition. */
	readonly partition: string;
	/** AWS region. */
	readonly region: string;
	/** AWS account ID. */
	readonly account: string;
	/** The OdbPeeringConnectionId component. */
	readonly odbPeeringConnectionId: string;
}

const AutonomousDatabaseArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):autonomous-database\/(?<autonomousDatabaseId>[^:/?]+)$/;
const AutonomousDatabaseBackupArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):autonomous-database-backup\/(?<autonomousDatabaseBackupId>[^:/?]+)$/;
const CloudAutonomousVmClusterArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):cloud-autonomous-vm-cluster\/(?<cloudAutonomousVmClusterId>[^:/?]+)$/;
const CloudExadataInfrastructureArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):cloud-exadata-infrastructure\/(?<cloudExadataInfrastructureId>[^:/?]+)$/;
const CloudVmClusterArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):cloud-vm-cluster\/(?<cloudVmClusterId>[^:/?]+)$/;
const DBNodeArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):db-node\/(?<dbNodeId>[^:/?]+)$/;
const ExadbVmClusterArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):exadb-vm-cluster\/(?<exadbVmClusterId>[^:/?]+)$/;
const ExascaleDBStorageVaultArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):exascale-db-storage-vault\/(?<exascaleDBStorageVaultId>[^:/?]+)$/;
const OdbNetworkArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):odb-network\/(?<odbNetworkId>[^:/?]+)$/;
const OdbPeeringConnectionArnRegex =
	/^arn:(?<partition>[^:]+):odb:(?<region>[^:]*):(?<account>[^:]*):odb-peering-connection\/(?<odbPeeringConnectionId>[^:/?]+)$/;

/**
 * ARN builders, validators, and parsers for odb resources.
 */
export class OdbResources {
	/**
	 * Builds an ARN for the autonomous-database resource.
	 */
	static autonomousDatabase(props: OdbAutonomousDatabaseArnProps): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:autonomous-database/${props.autonomousDatabaseId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the autonomous-database resource.
	 */
	static isValidAutonomousDatabaseArn(arn: string): boolean {
		return AutonomousDatabaseArnRegex.test(arn);
	}

	/**
	 * Parses a autonomous-database ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAutonomousDatabaseArn(
		arn: string,
	): OdbAutonomousDatabaseArnComponents {
		const match = AutonomousDatabaseArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid autonomous-database ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			autonomousDatabaseId: match.groups!.autonomousDatabaseId,
		};
	}

	/**
	 * Builds an ARN for the autonomous-database-backup resource.
	 */
	static autonomousDatabaseBackup(
		props: OdbAutonomousDatabaseBackupArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:autonomous-database-backup/${props.autonomousDatabaseBackupId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the autonomous-database-backup resource.
	 */
	static isValidAutonomousDatabaseBackupArn(arn: string): boolean {
		return AutonomousDatabaseBackupArnRegex.test(arn);
	}

	/**
	 * Parses a autonomous-database-backup ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseAutonomousDatabaseBackupArn(
		arn: string,
	): OdbAutonomousDatabaseBackupArnComponents {
		const match = AutonomousDatabaseBackupArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid autonomous-database-backup ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			autonomousDatabaseBackupId: match.groups!.autonomousDatabaseBackupId,
		};
	}

	/**
	 * Builds an ARN for the cloud-autonomous-vm-cluster resource.
	 */
	static cloudAutonomousVmCluster(
		props: OdbCloudAutonomousVmClusterArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:cloud-autonomous-vm-cluster/${props.cloudAutonomousVmClusterId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the cloud-autonomous-vm-cluster resource.
	 */
	static isValidCloudAutonomousVmClusterArn(arn: string): boolean {
		return CloudAutonomousVmClusterArnRegex.test(arn);
	}

	/**
	 * Parses a cloud-autonomous-vm-cluster ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCloudAutonomousVmClusterArn(
		arn: string,
	): OdbCloudAutonomousVmClusterArnComponents {
		const match = CloudAutonomousVmClusterArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid cloud-autonomous-vm-cluster ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			cloudAutonomousVmClusterId: match.groups!.cloudAutonomousVmClusterId,
		};
	}

	/**
	 * Builds an ARN for the cloud-exadata-infrastructure resource.
	 */
	static cloudExadataInfrastructure(
		props: OdbCloudExadataInfrastructureArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:cloud-exadata-infrastructure/${props.cloudExadataInfrastructureId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the cloud-exadata-infrastructure resource.
	 */
	static isValidCloudExadataInfrastructureArn(arn: string): boolean {
		return CloudExadataInfrastructureArnRegex.test(arn);
	}

	/**
	 * Parses a cloud-exadata-infrastructure ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCloudExadataInfrastructureArn(
		arn: string,
	): OdbCloudExadataInfrastructureArnComponents {
		const match = CloudExadataInfrastructureArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid cloud-exadata-infrastructure ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			cloudExadataInfrastructureId: match.groups!.cloudExadataInfrastructureId,
		};
	}

	/**
	 * Builds an ARN for the cloud-vm-cluster resource.
	 */
	static cloudVmCluster(props: OdbCloudVmClusterArnProps): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:cloud-vm-cluster/${props.cloudVmClusterId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the cloud-vm-cluster resource.
	 */
	static isValidCloudVmClusterArn(arn: string): boolean {
		return CloudVmClusterArnRegex.test(arn);
	}

	/**
	 * Parses a cloud-vm-cluster ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseCloudVmClusterArn(arn: string): OdbCloudVmClusterArnComponents {
		const match = CloudVmClusterArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid cloud-vm-cluster ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			cloudVmClusterId: match.groups!.cloudVmClusterId,
		};
	}

	/**
	 * Builds an ARN for the db-node resource.
	 */
	static dbNode(props: OdbDBNodeArnProps): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:db-node/${props.dbNodeId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the db-node resource.
	 */
	static isValidDBNodeArn(arn: string): boolean {
		return DBNodeArnRegex.test(arn);
	}

	/**
	 * Parses a db-node ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseDBNodeArn(arn: string): OdbDBNodeArnComponents {
		const match = DBNodeArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid db-node ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			dbNodeId: match.groups!.dbNodeId,
		};
	}

	/**
	 * Builds an ARN for the exadb-vm-cluster resource.
	 */
	static exadbVmCluster(props: OdbExadbVmClusterArnProps): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:exadb-vm-cluster/${props.exadbVmClusterId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the exadb-vm-cluster resource.
	 */
	static isValidExadbVmClusterArn(arn: string): boolean {
		return ExadbVmClusterArnRegex.test(arn);
	}

	/**
	 * Parses a exadb-vm-cluster ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseExadbVmClusterArn(arn: string): OdbExadbVmClusterArnComponents {
		const match = ExadbVmClusterArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid exadb-vm-cluster ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			exadbVmClusterId: match.groups!.exadbVmClusterId,
		};
	}

	/**
	 * Builds an ARN for the exascale-db-storage-vault resource.
	 */
	static exascaleDBStorageVault(
		props: OdbExascaleDBStorageVaultArnProps,
	): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:exascale-db-storage-vault/${props.exascaleDBStorageVaultId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the exascale-db-storage-vault resource.
	 */
	static isValidExascaleDBStorageVaultArn(arn: string): boolean {
		return ExascaleDBStorageVaultArnRegex.test(arn);
	}

	/**
	 * Parses a exascale-db-storage-vault ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseExascaleDBStorageVaultArn(
		arn: string,
	): OdbExascaleDBStorageVaultArnComponents {
		const match = ExascaleDBStorageVaultArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid exascale-db-storage-vault ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			exascaleDBStorageVaultId: match.groups!.exascaleDBStorageVaultId,
		};
	}

	/**
	 * Builds an ARN for the odb-network resource.
	 */
	static odbNetwork(props: OdbOdbNetworkArnProps): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:odb-network/${props.odbNetworkId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the odb-network resource.
	 */
	static isValidOdbNetworkArn(arn: string): boolean {
		return OdbNetworkArnRegex.test(arn);
	}

	/**
	 * Parses a odb-network ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOdbNetworkArn(arn: string): OdbOdbNetworkArnComponents {
		const match = OdbNetworkArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid odb-network ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			odbNetworkId: match.groups!.odbNetworkId,
		};
	}

	/**
	 * Builds an ARN for the odb-peering-connection resource.
	 */
	static odbPeeringConnection(props: OdbOdbPeeringConnectionArnProps): string {
		return `arn:${props.partition ?? "aws"}:odb:${props.region ?? "*"}:${props.account ?? "*"}:odb-peering-connection/${props.odbPeeringConnectionId}`;
	}

	/**
	 * Validates whether a string is a valid ARN for the odb-peering-connection resource.
	 */
	static isValidOdbPeeringConnectionArn(arn: string): boolean {
		return OdbPeeringConnectionArnRegex.test(arn);
	}

	/**
	 * Parses a odb-peering-connection ARN into its components.
	 * @throws Error if the ARN does not match the expected format.
	 */
	static parseOdbPeeringConnectionArn(
		arn: string,
	): OdbOdbPeeringConnectionArnComponents {
		const match = OdbPeeringConnectionArnRegex.exec(arn);
		if (!match?.groups) {
			throw new Error(`Invalid odb-peering-connection ARN: ${arn}`);
		}
		return {
			partition: match.groups.partition,
			region: match.groups.region,
			account: match.groups.account,
			odbPeeringConnectionId: match.groups!.odbPeeringConnectionId,
		};
	}
}

/**
 * API operation to required IAM actions mapping for odb.
 */
export class OdbOperations {
	/** IAM actions required for the AcceptMarketplaceRegistration API call. */
	static readonly AcceptMarketplaceRegistration: string[] = [
		"odb:AcceptMarketplaceRegistration",
	];
	/** IAM actions required for the AssociateIamRoleToResource API call. */
	static readonly AssociateIamRoleToResource: string[] = [
		"odb:AssociateIamRoleToResource",
		"iam:PassRole",
	];
	/** IAM actions required for the AssociateVirtualMachinesToCloudVmCluster API call. */
	static readonly AssociateVirtualMachinesToCloudVmCluster: string[] = [
		"odb:AssociateVirtualMachinesToCloudVmCluster",
		"odb:CreateDbNode",
	];
	/** IAM actions required for the AssociateVirtualMachinesToExadbVmCluster API call. */
	static readonly AssociateVirtualMachinesToExadbVmCluster: string[] = [];
	/** IAM actions required for the CreateAutonomousDatabase API call. */
	static readonly CreateAutonomousDatabase: string[] = [
		"odb:CreateAutonomousDatabase",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateAutonomousDatabaseBackup API call. */
	static readonly CreateAutonomousDatabaseBackup: string[] = [
		"odb:CreateAutonomousDatabaseBackup",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateAutonomousDatabaseWallet API call. */
	static readonly CreateAutonomousDatabaseWallet: string[] = [
		"odb:CreateAutonomousDatabaseWallet",
		"iam:PassRole",
	];
	/** IAM actions required for the CreateCloudAutonomousVmCluster API call. */
	static readonly CreateCloudAutonomousVmCluster: string[] = [
		"odb:CreateCloudAutonomousVmCluster",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateCloudExadataInfrastructure API call. */
	static readonly CreateCloudExadataInfrastructure: string[] = [
		"odb:CreateCloudExadataInfrastructure",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateCloudVmCluster API call. */
	static readonly CreateCloudVmCluster: string[] = [
		"odb:CreateCloudVmCluster",
		"odb:CreateDbNode",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateExadbVmCluster API call. */
	static readonly CreateExadbVmCluster: string[] = [
		"odb:CreateDbNode",
		"odb:CreateExadbVmCluster",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateExascaleDbStorageVault API call. */
	static readonly CreateExascaleDbStorageVault: string[] = [
		"odb:CreateExascaleDbStorageVault",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateOdbNetwork API call. */
	static readonly CreateOdbNetwork: string[] = [
		"odb:CreateOdbNetwork",
		"odb:TagResource",
	];
	/** IAM actions required for the CreateOdbPeeringConnection API call. */
	static readonly CreateOdbPeeringConnection: string[] = [
		"odb:CreateOdbPeeringConnection",
		"odb:TagResource",
	];
	/** IAM actions required for the DeleteAutonomousDatabase API call. */
	static readonly DeleteAutonomousDatabase: string[] = [
		"odb:DeleteAutonomousDatabase",
	];
	/** IAM actions required for the DeleteAutonomousDatabaseBackup API call. */
	static readonly DeleteAutonomousDatabaseBackup: string[] = [
		"odb:DeleteAutonomousDatabaseBackup",
	];
	/** IAM actions required for the DeleteCloudAutonomousVmCluster API call. */
	static readonly DeleteCloudAutonomousVmCluster: string[] = [
		"odb:DeleteCloudAutonomousVmCluster",
	];
	/** IAM actions required for the DeleteCloudExadataInfrastructure API call. */
	static readonly DeleteCloudExadataInfrastructure: string[] = [
		"odb:DeleteCloudExadataInfrastructure",
	];
	/** IAM actions required for the DeleteCloudVmCluster API call. */
	static readonly DeleteCloudVmCluster: string[] = [
		"odb:DeleteCloudVmCluster",
		"odb:DeleteDbNode",
	];
	/** IAM actions required for the DeleteExadbVmCluster API call. */
	static readonly DeleteExadbVmCluster: string[] = [
		"odb:DeleteDbNode",
		"odb:DeleteExadbVmCluster",
	];
	/** IAM actions required for the DeleteExascaleDbStorageVault API call. */
	static readonly DeleteExascaleDbStorageVault: string[] = [
		"odb:DeleteExascaleDbStorageVault",
	];
	/** IAM actions required for the DeleteOdbNetwork API call. */
	static readonly DeleteOdbNetwork: string[] = ["odb:DeleteOdbNetwork"];
	/** IAM actions required for the DeleteOdbPeeringConnection API call. */
	static readonly DeleteOdbPeeringConnection: string[] = [
		"odb:DeleteOdbPeeringConnection",
	];
	/** IAM actions required for the DisassociateIamRoleFromResource API call. */
	static readonly DisassociateIamRoleFromResource: string[] = [
		"odb:DisassociateIamRoleFromResource",
	];
	/** IAM actions required for the DisassociateVirtualMachinesFromCloudVmCluster API call. */
	static readonly DisassociateVirtualMachinesFromCloudVmCluster: string[] = [
		"odb:DeleteDbNode",
		"odb:DisassociateVirtualMachinesFromCloudVmCluster",
	];
	/** IAM actions required for the DisassociateVirtualMachinesFromExadbVmCluster API call. */
	static readonly DisassociateVirtualMachinesFromExadbVmCluster: string[] = [];
	/** IAM actions required for the FailoverAutonomousDatabase API call. */
	static readonly FailoverAutonomousDatabase: string[] = [
		"odb:FailoverAutonomousDatabase",
	];
	/** IAM actions required for the GetAutonomousDatabase API call. */
	static readonly opGetAutonomousDatabase: string[] = [
		"odb:GetAutonomousDatabase",
	];
	/** IAM actions required for the GetAutonomousDatabaseBackup API call. */
	static readonly opGetAutonomousDatabaseBackup: string[] = [
		"odb:GetAutonomousDatabaseBackup",
	];
	/** IAM actions required for the GetAutonomousDatabaseWalletDetails API call. */
	static readonly opGetAutonomousDatabaseWalletDetails: string[] = [
		"odb:GetAutonomousDatabaseWalletDetails",
	];
	/** IAM actions required for the GetCloudAutonomousVmCluster API call. */
	static readonly opGetCloudAutonomousVmCluster: string[] = [
		"odb:GetCloudAutonomousVmCluster",
	];
	/** IAM actions required for the GetCloudExadataInfrastructure API call. */
	static readonly opGetCloudExadataInfrastructure: string[] = [
		"odb:GetCloudExadataInfrastructure",
	];
	/** IAM actions required for the GetCloudExadataInfrastructureUnallocatedResources API call. */
	static readonly opGetCloudExadataInfrastructureUnallocatedResources: string[] =
		["odb:GetCloudExadataInfrastructureUnallocatedResources"];
	/** IAM actions required for the GetCloudVmCluster API call. */
	static readonly opGetCloudVmCluster: string[] = ["odb:GetCloudVmCluster"];
	/** IAM actions required for the GetDbNode API call. */
	static readonly opGetDbNode: string[] = ["odb:GetDbNode"];
	/** IAM actions required for the GetDbServer API call. */
	static readonly opGetDbServer: string[] = ["odb:GetDbServer"];
	/** IAM actions required for the GetExadbVmCluster API call. */
	static readonly opGetExadbVmCluster: string[] = ["odb:GetExadbVmCluster"];
	/** IAM actions required for the GetExascaleDbStorageVault API call. */
	static readonly opGetExascaleDbStorageVault: string[] = [
		"odb:GetExascaleDbStorageVault",
	];
	/** IAM actions required for the GetOciOnboardingStatus API call. */
	static readonly opGetOciOnboardingStatus: string[] = [
		"odb:GetOciOnboardingStatus",
	];
	/** IAM actions required for the GetOdbNetwork API call. */
	static readonly opGetOdbNetwork: string[] = ["odb:GetOdbNetwork"];
	/** IAM actions required for the GetOdbPeeringConnection API call. */
	static readonly opGetOdbPeeringConnection: string[] = [
		"odb:GetOdbPeeringConnection",
	];
	/** IAM actions required for the InitializeService API call. */
	static readonly InitializeService: string[] = ["odb:InitializeService"];
	/** IAM actions required for the ListAutonomousDatabaseBackups API call. */
	static readonly ListAutonomousDatabaseBackups: string[] = [
		"odb:ListAutonomousDatabaseBackups",
	];
	/** IAM actions required for the ListAutonomousDatabaseCharacterSets API call. */
	static readonly ListAutonomousDatabaseCharacterSets: string[] = [
		"odb:ListAutonomousDatabaseCharacterSets",
	];
	/** IAM actions required for the ListAutonomousDatabaseClones API call. */
	static readonly ListAutonomousDatabaseClones: string[] = [
		"odb:ListAutonomousDatabaseClones",
	];
	/** IAM actions required for the ListAutonomousDatabasePeers API call. */
	static readonly ListAutonomousDatabasePeers: string[] = [
		"odb:ListAutonomousDatabasePeers",
	];
	/** IAM actions required for the ListAutonomousDatabaseRefreshableClones API call. */
	static readonly ListAutonomousDatabaseRefreshableClones: string[] = [
		"odb:ListAutonomousDatabaseRefreshableClones",
	];
	/** IAM actions required for the ListAutonomousDatabaseVersions API call. */
	static readonly ListAutonomousDatabaseVersions: string[] = [
		"odb:ListAutonomousDatabaseVersions",
	];
	/** IAM actions required for the ListAutonomousDatabases API call. */
	static readonly ListAutonomousDatabases: string[] = [
		"odb:ListAutonomousDatabases",
	];
	/** IAM actions required for the ListAutonomousVirtualMachines API call. */
	static readonly ListAutonomousVirtualMachines: string[] = [
		"odb:ListAutonomousVirtualMachines",
	];
	/** IAM actions required for the ListCloudAutonomousVmClusters API call. */
	static readonly ListCloudAutonomousVmClusters: string[] = [
		"odb:ListCloudAutonomousVmClusters",
	];
	/** IAM actions required for the ListCloudExadataInfrastructures API call. */
	static readonly ListCloudExadataInfrastructures: string[] = [
		"odb:ListCloudExadataInfrastructures",
	];
	/** IAM actions required for the ListCloudVmClusters API call. */
	static readonly ListCloudVmClusters: string[] = ["odb:ListCloudVmClusters"];
	/** IAM actions required for the ListDbNodes API call. */
	static readonly ListDbNodes: string[] = ["odb:ListDbNodes"];
	/** IAM actions required for the ListDbServers API call. */
	static readonly ListDbServers: string[] = ["odb:ListDbServers"];
	/** IAM actions required for the ListDbSystemShapes API call. */
	static readonly ListDbSystemShapes: string[] = ["odb:ListDbSystemShapes"];
	/** IAM actions required for the ListExadbVmClusters API call. */
	static readonly ListExadbVmClusters: string[] = ["odb:ListExadbVmClusters"];
	/** IAM actions required for the ListExascaleDbStorageVaults API call. */
	static readonly ListExascaleDbStorageVaults: string[] = [
		"odb:ListExascaleDbStorageVaults",
	];
	/** IAM actions required for the ListFlexComponents API call. */
	static readonly ListFlexComponents: string[] = ["odb:ListFlexComponents"];
	/** IAM actions required for the ListGiMinorVersions API call. */
	static readonly ListGiMinorVersions: string[] = ["odb:ListGiMinorVersions"];
	/** IAM actions required for the ListGiVersions API call. */
	static readonly ListGiVersions: string[] = ["odb:ListGiVersions"];
	/** IAM actions required for the ListOdbNetworks API call. */
	static readonly ListOdbNetworks: string[] = ["odb:ListOdbNetworks"];
	/** IAM actions required for the ListOdbPeeringConnections API call. */
	static readonly ListOdbPeeringConnections: string[] = [
		"odb:ListOdbPeeringConnections",
	];
	/** IAM actions required for the ListSystemVersions API call. */
	static readonly ListSystemVersions: string[] = ["odb:ListSystemVersions"];
	/** IAM actions required for the ListTagsForResource API call. */
	static readonly ListTagsForResource: string[] = ["odb:ListTagsForResource"];
	/** IAM actions required for the RebootAutonomousDatabase API call. */
	static readonly RebootAutonomousDatabase: string[] = [
		"odb:RebootAutonomousDatabase",
	];
	/** IAM actions required for the RebootDbNode API call. */
	static readonly RebootDbNode: string[] = ["odb:RebootDbNode"];
	/** IAM actions required for the RestoreAutonomousDatabase API call. */
	static readonly RestoreAutonomousDatabase: string[] = [
		"odb:RestoreAutonomousDatabase",
	];
	/** IAM actions required for the ShrinkAutonomousDatabase API call. */
	static readonly ShrinkAutonomousDatabase: string[] = [
		"odb:ShrinkAutonomousDatabase",
	];
	/** IAM actions required for the StartAutonomousDatabase API call. */
	static readonly StartAutonomousDatabase: string[] = [
		"odb:StartAutonomousDatabase",
	];
	/** IAM actions required for the StartAutonomousDatabaseRefresh API call. */
	static readonly StartAutonomousDatabaseRefresh: string[] = [
		"odb:StartAutonomousDatabaseRefresh",
	];
	/** IAM actions required for the StartDbNode API call. */
	static readonly StartDbNode: string[] = ["odb:StartDbNode"];
	/** IAM actions required for the StopAutonomousDatabase API call. */
	static readonly StopAutonomousDatabase: string[] = [
		"odb:StopAutonomousDatabase",
	];
	/** IAM actions required for the StopDbNode API call. */
	static readonly StopDbNode: string[] = ["odb:StopDbNode"];
	/** IAM actions required for the SwitchoverAutonomousDatabase API call. */
	static readonly SwitchoverAutonomousDatabase: string[] = [
		"odb:SwitchoverAutonomousDatabase",
	];
	/** IAM actions required for the TagResource API call. */
	static readonly TagResource: string[] = ["odb:TagResource"];
	/** IAM actions required for the UntagResource API call. */
	static readonly UntagResource: string[] = ["odb:UntagResource"];
	/** IAM actions required for the UpdateAutonomousDatabase API call. */
	static readonly UpdateAutonomousDatabase: string[] = [
		"odb:UpdateAutonomousDatabase",
	];
	/** IAM actions required for the UpdateAutonomousDatabaseBackup API call. */
	static readonly UpdateAutonomousDatabaseBackup: string[] = [
		"odb:UpdateAutonomousDatabaseBackup",
	];
	/** IAM actions required for the UpdateCloudAutonomousVmCluster API call. */
	static readonly UpdateCloudAutonomousVmCluster: string[] = [
		"odb:UpdateCloudAutonomousVmCluster",
	];
	/** IAM actions required for the UpdateCloudExadataInfrastructure API call. */
	static readonly UpdateCloudExadataInfrastructure: string[] = [
		"odb:UpdateCloudExadataInfrastructure",
	];
	/** IAM actions required for the UpdateCloudExadataInfrastructureStorageCapacity API call. */
	static readonly UpdateCloudExadataInfrastructureStorageCapacity: string[] = [
		"odb:UpdateCloudExadataInfrastructureStorageCapacity",
	];
	/** IAM actions required for the UpdateCloudVmCluster API call. */
	static readonly UpdateCloudVmCluster: string[] = ["odb:UpdateCloudVmCluster"];
	/** IAM actions required for the UpdateExadbVmCluster API call. */
	static readonly UpdateExadbVmCluster: string[] = ["odb:UpdateExadbVmCluster"];
	/** IAM actions required for the UpdateExascaleCloudExadataInfrastructure API call. */
	static readonly UpdateExascaleCloudExadataInfrastructure: string[] = [
		"odb:UpdateExascaleCloudExadataInfrastructure",
	];
	/** IAM actions required for the UpdateExascaleDbStorageVault API call. */
	static readonly UpdateExascaleDbStorageVault: string[] = [
		"odb:UpdateExascaleDbStorageVault",
	];
	/** IAM actions required for the UpdateOdbNetwork API call. */
	static readonly UpdateOdbNetwork: string[] = ["odb:UpdateOdbNetwork"];
	/** IAM actions required for the UpdateOdbPeeringConnection API call. */
	static readonly UpdateOdbPeeringConnection: string[] = [
		"odb:UpdateOdbPeeringConnection",
	];
}

/**
 * Condition key constants and builders for odb.
 */
export class OdbConditions {
	/** Condition keys applicable to the CreateAutonomousDatabase action. */
	static readonly CreateAutonomousDatabaseConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateAutonomousDatabaseBackup action. */
	static readonly CreateAutonomousDatabaseBackupConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateCloudAutonomousVmCluster action. */
	static readonly CreateCloudAutonomousVmClusterConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateCloudExadataInfrastructure action. */
	static readonly CreateCloudExadataInfrastructureConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateCloudVmCluster action. */
	static readonly CreateCloudVmClusterConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateExadbVmCluster action. */
	static readonly CreateExadbVmClusterConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateExascaleDbStorageVault action. */
	static readonly CreateExascaleDbStorageVaultConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateOdbNetwork action. */
	static readonly CreateOdbNetworkConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the CreateOdbPeeringConnection action. */
	static readonly CreateOdbPeeringConnectionConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the ListTagsForResource action. */
	static readonly ListTagsForResourceConditionKeys: string[] = [
		"aws:ResourceTag/${TagKey}",
	];
	/** Condition keys applicable to the TagResource action. */
	static readonly TagResourceConditionKeys: string[] = [
		"aws:RequestTag/${TagKey}",
		"aws:ResourceTag/${TagKey}",
		"aws:TagKeys",
	];
	/** Condition keys applicable to the UntagResource action. */
	static readonly UntagResourceConditionKeys: string[] = [
		"aws:ResourceTag/${TagKey}",
		"aws:TagKeys",
	];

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
