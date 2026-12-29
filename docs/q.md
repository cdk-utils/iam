# `q` Submodule <a name="`q` Submodule" id="@cdk_utils/iam.q"></a>


## Structs <a name="Structs" id="Structs"></a>

### QPluginArnComponents <a name="QPluginArnComponents" id="@cdk_utils/iam.q.QPluginArnComponents"></a>

Parsed components of a plugin ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.q.QPluginArnComponents.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

const qPluginArnComponents: q.QPluginArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.q.QPluginArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.q.QPluginArnComponents.property.identifier">identifier</a></code> | <code>string</code> | The Identifier component. |
| <code><a href="#@cdk_utils/iam.q.QPluginArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.q.QPluginArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.q.QPluginArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `identifier`<sup>Required</sup> <a name="identifier" id="@cdk_utils/iam.q.QPluginArnComponents.property.identifier"></a>

```typescript
public readonly identifier: string;
```

- *Type:* string

The Identifier component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.q.QPluginArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.q.QPluginArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### QPluginArnProps <a name="QPluginArnProps" id="@cdk_utils/iam.q.QPluginArnProps"></a>

Properties for building a plugin ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.q.QPluginArnProps.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

const qPluginArnProps: q.QPluginArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.q.QPluginArnProps.property.identifier">identifier</a></code> | <code>string</code> | The Identifier component of the ARN. |
| <code><a href="#@cdk_utils/iam.q.QPluginArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.q.QPluginArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.q.QPluginArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `identifier`<sup>Required</sup> <a name="identifier" id="@cdk_utils/iam.q.QPluginArnProps.property.identifier"></a>

```typescript
public readonly identifier: string;
```

- *Type:* string

The Identifier component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.q.QPluginArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.q.QPluginArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.q.QPluginArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### QProfileArnComponents <a name="QProfileArnComponents" id="@cdk_utils/iam.q.QProfileArnComponents"></a>

Parsed components of a profile ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.q.QProfileArnComponents.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

const qProfileArnComponents: q.QProfileArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.q.QProfileArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.q.QProfileArnComponents.property.identifier">identifier</a></code> | <code>string</code> | The Identifier component. |
| <code><a href="#@cdk_utils/iam.q.QProfileArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.q.QProfileArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.q.QProfileArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `identifier`<sup>Required</sup> <a name="identifier" id="@cdk_utils/iam.q.QProfileArnComponents.property.identifier"></a>

```typescript
public readonly identifier: string;
```

- *Type:* string

The Identifier component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.q.QProfileArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.q.QProfileArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### QProfileArnProps <a name="QProfileArnProps" id="@cdk_utils/iam.q.QProfileArnProps"></a>

Properties for building a profile ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.q.QProfileArnProps.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

const qProfileArnProps: q.QProfileArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.q.QProfileArnProps.property.identifier">identifier</a></code> | <code>string</code> | The Identifier component of the ARN. |
| <code><a href="#@cdk_utils/iam.q.QProfileArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.q.QProfileArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.q.QProfileArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `identifier`<sup>Required</sup> <a name="identifier" id="@cdk_utils/iam.q.QProfileArnProps.property.identifier"></a>

```typescript
public readonly identifier: string;
```

- *Type:* string

The Identifier component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.q.QProfileArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.q.QProfileArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.q.QProfileArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### QActions <a name="QActions" id="@cdk_utils/iam.q.QActions"></a>

IAM action constants for the q service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.q.QActions.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

new q.QActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetArtifact">actionGetArtifact</a></code> | <code>string</code> | [Read] q:GetArtifact. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetArtifactActionResult">actionGetArtifactActionResult</a></code> | <code>string</code> | [Read] q:GetArtifactActionResult. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetConnector">actionGetConnector</a></code> | <code>string</code> | [Read] q:GetConnector. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetConversation">actionGetConversation</a></code> | <code>string</code> | [Read] q:GetConversation. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetCrewIdentity">actionGetCrewIdentity</a></code> | <code>string</code> | [Read] q:GetCrewIdentity. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetEffectiveEnterpriseManagementResource">actionGetEffectiveEnterpriseManagementResource</a></code> | <code>string</code> | [Read] q:GetEffectiveEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetEnterpriseManagementResource">actionGetEnterpriseManagementResource</a></code> | <code>string</code> | [Read] q:GetEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetEnterpriseManagementResourceFile">actionGetEnterpriseManagementResourceFile</a></code> | <code>string</code> | [Read] q:GetEnterpriseManagementResourceFile. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetIdentityMetadata">actionGetIdentityMetadata</a></code> | <code>string</code> | [Read] q:GetIdentityMetadata. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetPaymentModelEligibility">actionGetPaymentModelEligibility</a></code> | <code>string</code> | [Read] q:GetPaymentModelEligibility. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetPlugin">actionGetPlugin</a></code> | <code>string</code> | [Read] q:GetPlugin. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetPrivateConnection">actionGetPrivateConnection</a></code> | <code>string</code> | [Read] q:GetPrivateConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetPrivateConnectionOptions">actionGetPrivateConnectionOptions</a></code> | <code>string</code> | [Read] q:GetPrivateConnectionOptions. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetTroubleshootingResults">actionGetTroubleshootingResults</a></code> | <code>string</code> | [Read] q:GetTroubleshootingResults. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionGetVpcConnection">actionGetVpcConnection</a></code> | <code>string</code> | [Read] q:GetVpcConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.actionSetUsageLimit">actionSetUsageLimit</a></code> | <code>string</code> | [Write] q:SetUsageLimit. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AssignSeats">AssignSeats</a></code> | <code>string</code> | [Write] q:AssignSeats. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AssociateConnectorResource">AssociateConnectorResource</a></code> | <code>string</code> | [Write] q:AssociateConnectorResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AssociateCrewAccess">AssociateCrewAccess</a></code> | <code>string</code> | [Write] q:AssociateCrewAccess. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AssociateEnterpriseManagementResource">AssociateEnterpriseManagementResource</a></code> | <code>string</code> | [Write] q:AssociateEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.AssociateLoginDomain">AssociateLoginDomain</a></code> | <code>string</code> | [Write] q:AssociateLoginDomain. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.BatchDescribeGroups">BatchDescribeGroups</a></code> | <code>string</code> | [Read] q:BatchDescribeGroups. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.BatchDescribeUsers">BatchDescribeUsers</a></code> | <code>string</code> | [Read] q:BatchDescribeUsers. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.BatchGetGroups">BatchGetGroups</a></code> | <code>string</code> | [Read] q:BatchGetGroups. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.BatchGetUsers">BatchGetUsers</a></code> | <code>string</code> | [Read] q:BatchGetUsers. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateArtifact">CreateArtifact</a></code> | <code>string</code> | [Write] q:CreateArtifact. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateAssignment">CreateAssignment</a></code> | <code>string</code> | [Write] q:CreateAssignment. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateAuthGrant">CreateAuthGrant</a></code> | <code>string</code> | [Write] q:CreateAuthGrant. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateCrewApiKey">CreateCrewApiKey</a></code> | <code>string</code> | [Write] q:CreateCrewApiKey. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateCrewIdentity">CreateCrewIdentity</a></code> | <code>string</code> | [Write] q:CreateCrewIdentity. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateEnterpriseManagementResource">CreateEnterpriseManagementResource</a></code> | <code>string</code> | [Write] q:CreateEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateOAuthAppConnection">CreateOAuthAppConnection</a></code> | <code>string</code> | [Write] q:CreateOAuthAppConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreatePlugin">CreatePlugin</a></code> | <code>string</code> | [Write] q:CreatePlugin. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreatePrivateConnection">CreatePrivateConnection</a></code> | <code>string</code> | [Write] q:CreatePrivateConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateScimAccessToken">CreateScimAccessToken</a></code> | <code>string</code> | [Write] q:CreateScimAccessToken. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.CreateVpcConnection">CreateVpcConnection</a></code> | <code>string</code> | [Write] q:CreateVpcConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteAssignment">DeleteAssignment</a></code> | <code>string</code> | [Write] q:DeleteAssignment. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteConversation">DeleteConversation</a></code> | <code>string</code> | [Write] q:DeleteConversation. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteCrewApiKey">DeleteCrewApiKey</a></code> | <code>string</code> | [Write] q:DeleteCrewApiKey. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteCrewIdentity">DeleteCrewIdentity</a></code> | <code>string</code> | [Write] q:DeleteCrewIdentity. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteEnterpriseManagementResource">DeleteEnterpriseManagementResource</a></code> | <code>string</code> | [Write] q:DeleteEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteEnterpriseManagementResourceDraft">DeleteEnterpriseManagementResourceDraft</a></code> | <code>string</code> | [Write] q:DeleteEnterpriseManagementResourceDraft. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteEnterpriseManagementResourceFile">DeleteEnterpriseManagementResourceFile</a></code> | <code>string</code> | [Write] q:DeleteEnterpriseManagementResourceFile. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteOAuthAppConnection">DeleteOAuthAppConnection</a></code> | <code>string</code> | [Write] q:DeleteOAuthAppConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeletePlugin">DeletePlugin</a></code> | <code>string</code> | [Write] q:DeletePlugin. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeletePrivateConnection">DeletePrivateConnection</a></code> | <code>string</code> | [Write] q:DeletePrivateConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteScimAccessToken">DeleteScimAccessToken</a></code> | <code>string</code> | [Write] q:DeleteScimAccessToken. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteSeats">DeleteSeats</a></code> | <code>string</code> | [Write] q:DeleteSeats. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DeleteVpcConnection">DeleteVpcConnection</a></code> | <code>string</code> | [Write] q:DeleteVpcConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DisassociateCrewAccess">DisassociateCrewAccess</a></code> | <code>string</code> | [Write] q:DisassociateCrewAccess. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DisassociateEnterpriseManagementResource">DisassociateEnterpriseManagementResource</a></code> | <code>string</code> | [Write] q:DisassociateEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DisassociateLoginDomain">DisassociateLoginDomain</a></code> | <code>string</code> | [Write] q:DisassociateLoginDomain. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.DiscoverVpc">DiscoverVpc</a></code> | <code>string</code> | [Write] q:DiscoverVpc. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.GenerateCodeFromCommands">GenerateCodeFromCommands</a></code> | <code>string</code> | [Read] q:GenerateCodeFromCommands. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.GenerateCodeRecommendations">GenerateCodeRecommendations</a></code> | <code>string</code> | [Read] q:GenerateCodeRecommendations. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListAssignments">ListAssignments</a></code> | <code>string</code> | [List] q:ListAssignments. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListConversations">ListConversations</a></code> | <code>string</code> | [Read] q:ListConversations. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListCreditPurchases">ListCreditPurchases</a></code> | <code>string</code> | [List] q:ListCreditPurchases. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListCrewAccess">ListCrewAccess</a></code> | <code>string</code> | [List] q:ListCrewAccess. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListCrewApiKeys">ListCrewApiKeys</a></code> | <code>string</code> | [List] q:ListCrewApiKeys. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListCrewIdentities">ListCrewIdentities</a></code> | <code>string</code> | [List] q:ListCrewIdentities. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListDashboardMetrics">ListDashboardMetrics</a></code> | <code>string</code> | [List] q:ListDashboardMetrics. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListEnterpriseManagementResourceFiles">ListEnterpriseManagementResourceFiles</a></code> | <code>string</code> | [List] q:ListEnterpriseManagementResourceFiles. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListEnterpriseManagementResourceRevisions">ListEnterpriseManagementResourceRevisions</a></code> | <code>string</code> | [List] q:ListEnterpriseManagementResourceRevisions. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListEnterpriseManagementResources">ListEnterpriseManagementResources</a></code> | <code>string</code> | [List] q:ListEnterpriseManagementResources. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListGroups">ListGroups</a></code> | <code>string</code> | [List] q:ListGroups. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListLoginDomains">ListLoginDomains</a></code> | <code>string</code> | [List] q:ListLoginDomains. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListPluginProviders">ListPluginProviders</a></code> | <code>string</code> | [List] q:ListPluginProviders. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListPlugins">ListPlugins</a></code> | <code>string</code> | [List] q:ListPlugins. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListPrivateConnections">ListPrivateConnections</a></code> | <code>string</code> | [List] q:ListPrivateConnections. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListScimAccessTokens">ListScimAccessTokens</a></code> | <code>string</code> | [List] q:ListScimAccessTokens. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [List] q:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListUsageLimits">ListUsageLimits</a></code> | <code>string</code> | [List] q:ListUsageLimits. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListUsers">ListUsers</a></code> | <code>string</code> | [List] q:ListUsers. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ListVpcConnections">ListVpcConnections</a></code> | <code>string</code> | [List] q:ListVpcConnections. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.PassRequest">PassRequest</a></code> | <code>string</code> | [Write] q:PassRequest. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.PerformArtifactAction">PerformArtifactAction</a></code> | <code>string</code> | [Write] q:PerformArtifactAction. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.PublishEnterpriseManagementResource">PublishEnterpriseManagementResource</a></code> | <code>string</code> | [Write] q:PublishEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.PurchaseCredits">PurchaseCredits</a></code> | <code>string</code> | [Write] q:PurchaseCredits. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.PutEnterpriseManagementResourceFiles">PutEnterpriseManagementResourceFiles</a></code> | <code>string</code> | [Write] q:PutEnterpriseManagementResourceFiles. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.RejectConnector">RejectConnector</a></code> | <code>string</code> | [Write] q:RejectConnector. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.RestoreEnterpriseManagementResource">RestoreEnterpriseManagementResource</a></code> | <code>string</code> | [Write] q:RestoreEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.RotateCrewApiKey">RotateCrewApiKey</a></code> | <code>string</code> | [Write] q:RotateCrewApiKey. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.SendEvent">SendEvent</a></code> | <code>string</code> | [Write] q:SendEvent. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.SendMessage">SendMessage</a></code> | <code>string</code> | [Write] q:SendMessage. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.StartConversation">StartConversation</a></code> | <code>string</code> | [Write] q:StartConversation. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.StartTroubleshootingAnalysis">StartTroubleshootingAnalysis</a></code> | <code>string</code> | [Write] q:StartTroubleshootingAnalysis. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.StartTroubleshootingResolutionExplanation">StartTroubleshootingResolutionExplanation</a></code> | <code>string</code> | [Write] q:StartTroubleshootingResolutionExplanation. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] q:TagResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] q:UntagResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateAssignment">UpdateAssignment</a></code> | <code>string</code> | [Write] q:UpdateAssignment. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateAuthGrant">UpdateAuthGrant</a></code> | <code>string</code> | [Write] q:UpdateAuthGrant. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateConversation">UpdateConversation</a></code> | <code>string</code> | [Write] q:UpdateConversation. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateCrewIdentity">UpdateCrewIdentity</a></code> | <code>string</code> | [Write] q:UpdateCrewIdentity. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateCrewWorkloadIdentity">UpdateCrewWorkloadIdentity</a></code> | <code>string</code> | [Write] q:UpdateCrewWorkloadIdentity. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateEnterpriseManagementResource">UpdateEnterpriseManagementResource</a></code> | <code>string</code> | [Write] q:UpdateEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateOAuthAppConnection">UpdateOAuthAppConnection</a></code> | <code>string</code> | [Write] q:UpdateOAuthAppConnection. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdatePlugin">UpdatePlugin</a></code> | <code>string</code> | [Write] q:UpdatePlugin. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdatePrivateConnectionCertificate">UpdatePrivateConnectionCertificate</a></code> | <code>string</code> | [Write] q:UpdatePrivateConnectionCertificate. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UpdateTroubleshootingCommandResult">UpdateTroubleshootingCommandResult</a></code> | <code>string</code> | [Write] q:UpdateTroubleshootingCommandResult. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.UsePlugin">UsePlugin</a></code> | <code>string</code> | [Write] q:UsePlugin. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.ValidateEnterpriseManagementResource">ValidateEnterpriseManagementResource</a></code> | <code>string</code> | [Read] q:ValidateEnterpriseManagementResource. |
| <code><a href="#@cdk_utils/iam.q.QActions.property.VerifyOAuthAppConnection">VerifyOAuthAppConnection</a></code> | <code>string</code> | [Write] q:VerifyOAuthAppConnection. |

---

##### `actionGetArtifact`<sup>Required</sup> <a name="actionGetArtifact" id="@cdk_utils/iam.q.QActions.property.actionGetArtifact"></a>

```typescript
public readonly actionGetArtifact: string;
```

- *Type:* string

[Read] q:GetArtifact.

---

##### `actionGetArtifactActionResult`<sup>Required</sup> <a name="actionGetArtifactActionResult" id="@cdk_utils/iam.q.QActions.property.actionGetArtifactActionResult"></a>

```typescript
public readonly actionGetArtifactActionResult: string;
```

- *Type:* string

[Read] q:GetArtifactActionResult.

---

##### `actionGetConnector`<sup>Required</sup> <a name="actionGetConnector" id="@cdk_utils/iam.q.QActions.property.actionGetConnector"></a>

```typescript
public readonly actionGetConnector: string;
```

- *Type:* string

[Read] q:GetConnector.

---

##### `actionGetConversation`<sup>Required</sup> <a name="actionGetConversation" id="@cdk_utils/iam.q.QActions.property.actionGetConversation"></a>

```typescript
public readonly actionGetConversation: string;
```

- *Type:* string

[Read] q:GetConversation.

---

##### `actionGetCrewIdentity`<sup>Required</sup> <a name="actionGetCrewIdentity" id="@cdk_utils/iam.q.QActions.property.actionGetCrewIdentity"></a>

```typescript
public readonly actionGetCrewIdentity: string;
```

- *Type:* string

[Read] q:GetCrewIdentity.

---

##### `actionGetEffectiveEnterpriseManagementResource`<sup>Required</sup> <a name="actionGetEffectiveEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.actionGetEffectiveEnterpriseManagementResource"></a>

```typescript
public readonly actionGetEffectiveEnterpriseManagementResource: string;
```

- *Type:* string

[Read] q:GetEffectiveEnterpriseManagementResource.

---

##### `actionGetEnterpriseManagementResource`<sup>Required</sup> <a name="actionGetEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.actionGetEnterpriseManagementResource"></a>

```typescript
public readonly actionGetEnterpriseManagementResource: string;
```

- *Type:* string

[Read] q:GetEnterpriseManagementResource.

---

##### `actionGetEnterpriseManagementResourceFile`<sup>Required</sup> <a name="actionGetEnterpriseManagementResourceFile" id="@cdk_utils/iam.q.QActions.property.actionGetEnterpriseManagementResourceFile"></a>

```typescript
public readonly actionGetEnterpriseManagementResourceFile: string;
```

- *Type:* string

[Read] q:GetEnterpriseManagementResourceFile.

---

##### `actionGetIdentityMetadata`<sup>Required</sup> <a name="actionGetIdentityMetadata" id="@cdk_utils/iam.q.QActions.property.actionGetIdentityMetadata"></a>

```typescript
public readonly actionGetIdentityMetadata: string;
```

- *Type:* string

[Read] q:GetIdentityMetadata.

---

##### `actionGetPaymentModelEligibility`<sup>Required</sup> <a name="actionGetPaymentModelEligibility" id="@cdk_utils/iam.q.QActions.property.actionGetPaymentModelEligibility"></a>

```typescript
public readonly actionGetPaymentModelEligibility: string;
```

- *Type:* string

[Read] q:GetPaymentModelEligibility.

---

##### `actionGetPlugin`<sup>Required</sup> <a name="actionGetPlugin" id="@cdk_utils/iam.q.QActions.property.actionGetPlugin"></a>

```typescript
public readonly actionGetPlugin: string;
```

- *Type:* string

[Read] q:GetPlugin.

---

##### `actionGetPrivateConnection`<sup>Required</sup> <a name="actionGetPrivateConnection" id="@cdk_utils/iam.q.QActions.property.actionGetPrivateConnection"></a>

```typescript
public readonly actionGetPrivateConnection: string;
```

- *Type:* string

[Read] q:GetPrivateConnection.

---

##### `actionGetPrivateConnectionOptions`<sup>Required</sup> <a name="actionGetPrivateConnectionOptions" id="@cdk_utils/iam.q.QActions.property.actionGetPrivateConnectionOptions"></a>

```typescript
public readonly actionGetPrivateConnectionOptions: string;
```

- *Type:* string

[Read] q:GetPrivateConnectionOptions.

---

##### `actionGetTroubleshootingResults`<sup>Required</sup> <a name="actionGetTroubleshootingResults" id="@cdk_utils/iam.q.QActions.property.actionGetTroubleshootingResults"></a>

```typescript
public readonly actionGetTroubleshootingResults: string;
```

- *Type:* string

[Read] q:GetTroubleshootingResults.

---

##### `actionGetVpcConnection`<sup>Required</sup> <a name="actionGetVpcConnection" id="@cdk_utils/iam.q.QActions.property.actionGetVpcConnection"></a>

```typescript
public readonly actionGetVpcConnection: string;
```

- *Type:* string

[Read] q:GetVpcConnection.

---

##### `actionSetUsageLimit`<sup>Required</sup> <a name="actionSetUsageLimit" id="@cdk_utils/iam.q.QActions.property.actionSetUsageLimit"></a>

```typescript
public readonly actionSetUsageLimit: string;
```

- *Type:* string

[Write] q:SetUsageLimit.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.q.QActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.q.QActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.q.QActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.q.QActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.q.QActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AssignSeats`<sup>Required</sup> <a name="AssignSeats" id="@cdk_utils/iam.q.QActions.property.AssignSeats"></a>

```typescript
public readonly AssignSeats: string;
```

- *Type:* string

[Write] q:AssignSeats.

---

##### `AssociateConnectorResource`<sup>Required</sup> <a name="AssociateConnectorResource" id="@cdk_utils/iam.q.QActions.property.AssociateConnectorResource"></a>

```typescript
public readonly AssociateConnectorResource: string;
```

- *Type:* string

[Write] q:AssociateConnectorResource.

---

##### `AssociateCrewAccess`<sup>Required</sup> <a name="AssociateCrewAccess" id="@cdk_utils/iam.q.QActions.property.AssociateCrewAccess"></a>

```typescript
public readonly AssociateCrewAccess: string;
```

- *Type:* string

[Write] q:AssociateCrewAccess.

---

##### `AssociateEnterpriseManagementResource`<sup>Required</sup> <a name="AssociateEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.AssociateEnterpriseManagementResource"></a>

```typescript
public readonly AssociateEnterpriseManagementResource: string;
```

- *Type:* string

[Write] q:AssociateEnterpriseManagementResource.

---

##### `AssociateLoginDomain`<sup>Required</sup> <a name="AssociateLoginDomain" id="@cdk_utils/iam.q.QActions.property.AssociateLoginDomain"></a>

```typescript
public readonly AssociateLoginDomain: string;
```

- *Type:* string

[Write] q:AssociateLoginDomain.

---

##### `BatchDescribeGroups`<sup>Required</sup> <a name="BatchDescribeGroups" id="@cdk_utils/iam.q.QActions.property.BatchDescribeGroups"></a>

```typescript
public readonly BatchDescribeGroups: string;
```

- *Type:* string

[Read] q:BatchDescribeGroups.

---

##### `BatchDescribeUsers`<sup>Required</sup> <a name="BatchDescribeUsers" id="@cdk_utils/iam.q.QActions.property.BatchDescribeUsers"></a>

```typescript
public readonly BatchDescribeUsers: string;
```

- *Type:* string

[Read] q:BatchDescribeUsers.

---

##### `BatchGetGroups`<sup>Required</sup> <a name="BatchGetGroups" id="@cdk_utils/iam.q.QActions.property.BatchGetGroups"></a>

```typescript
public readonly BatchGetGroups: string;
```

- *Type:* string

[Read] q:BatchGetGroups.

---

##### `BatchGetUsers`<sup>Required</sup> <a name="BatchGetUsers" id="@cdk_utils/iam.q.QActions.property.BatchGetUsers"></a>

```typescript
public readonly BatchGetUsers: string;
```

- *Type:* string

[Read] q:BatchGetUsers.

---

##### `CreateArtifact`<sup>Required</sup> <a name="CreateArtifact" id="@cdk_utils/iam.q.QActions.property.CreateArtifact"></a>

```typescript
public readonly CreateArtifact: string;
```

- *Type:* string

[Write] q:CreateArtifact.

---

##### `CreateAssignment`<sup>Required</sup> <a name="CreateAssignment" id="@cdk_utils/iam.q.QActions.property.CreateAssignment"></a>

```typescript
public readonly CreateAssignment: string;
```

- *Type:* string

[Write] q:CreateAssignment.

---

##### `CreateAuthGrant`<sup>Required</sup> <a name="CreateAuthGrant" id="@cdk_utils/iam.q.QActions.property.CreateAuthGrant"></a>

```typescript
public readonly CreateAuthGrant: string;
```

- *Type:* string

[Write] q:CreateAuthGrant.

---

##### `CreateCrewApiKey`<sup>Required</sup> <a name="CreateCrewApiKey" id="@cdk_utils/iam.q.QActions.property.CreateCrewApiKey"></a>

```typescript
public readonly CreateCrewApiKey: string;
```

- *Type:* string

[Write] q:CreateCrewApiKey.

---

##### `CreateCrewIdentity`<sup>Required</sup> <a name="CreateCrewIdentity" id="@cdk_utils/iam.q.QActions.property.CreateCrewIdentity"></a>

```typescript
public readonly CreateCrewIdentity: string;
```

- *Type:* string

[Write] q:CreateCrewIdentity.

---

##### `CreateEnterpriseManagementResource`<sup>Required</sup> <a name="CreateEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.CreateEnterpriseManagementResource"></a>

```typescript
public readonly CreateEnterpriseManagementResource: string;
```

- *Type:* string

[Write] q:CreateEnterpriseManagementResource.

---

##### `CreateOAuthAppConnection`<sup>Required</sup> <a name="CreateOAuthAppConnection" id="@cdk_utils/iam.q.QActions.property.CreateOAuthAppConnection"></a>

```typescript
public readonly CreateOAuthAppConnection: string;
```

- *Type:* string

[Write] q:CreateOAuthAppConnection.

---

##### `CreatePlugin`<sup>Required</sup> <a name="CreatePlugin" id="@cdk_utils/iam.q.QActions.property.CreatePlugin"></a>

```typescript
public readonly CreatePlugin: string;
```

- *Type:* string

[Write] q:CreatePlugin.

---

##### `CreatePrivateConnection`<sup>Required</sup> <a name="CreatePrivateConnection" id="@cdk_utils/iam.q.QActions.property.CreatePrivateConnection"></a>

```typescript
public readonly CreatePrivateConnection: string;
```

- *Type:* string

[Write] q:CreatePrivateConnection.

---

##### `CreateScimAccessToken`<sup>Required</sup> <a name="CreateScimAccessToken" id="@cdk_utils/iam.q.QActions.property.CreateScimAccessToken"></a>

```typescript
public readonly CreateScimAccessToken: string;
```

- *Type:* string

[Write] q:CreateScimAccessToken.

---

##### `CreateVpcConnection`<sup>Required</sup> <a name="CreateVpcConnection" id="@cdk_utils/iam.q.QActions.property.CreateVpcConnection"></a>

```typescript
public readonly CreateVpcConnection: string;
```

- *Type:* string

[Write] q:CreateVpcConnection.

---

##### `DeleteAssignment`<sup>Required</sup> <a name="DeleteAssignment" id="@cdk_utils/iam.q.QActions.property.DeleteAssignment"></a>

```typescript
public readonly DeleteAssignment: string;
```

- *Type:* string

[Write] q:DeleteAssignment.

---

##### `DeleteConversation`<sup>Required</sup> <a name="DeleteConversation" id="@cdk_utils/iam.q.QActions.property.DeleteConversation"></a>

```typescript
public readonly DeleteConversation: string;
```

- *Type:* string

[Write] q:DeleteConversation.

---

##### `DeleteCrewApiKey`<sup>Required</sup> <a name="DeleteCrewApiKey" id="@cdk_utils/iam.q.QActions.property.DeleteCrewApiKey"></a>

```typescript
public readonly DeleteCrewApiKey: string;
```

- *Type:* string

[Write] q:DeleteCrewApiKey.

---

##### `DeleteCrewIdentity`<sup>Required</sup> <a name="DeleteCrewIdentity" id="@cdk_utils/iam.q.QActions.property.DeleteCrewIdentity"></a>

```typescript
public readonly DeleteCrewIdentity: string;
```

- *Type:* string

[Write] q:DeleteCrewIdentity.

---

##### `DeleteEnterpriseManagementResource`<sup>Required</sup> <a name="DeleteEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.DeleteEnterpriseManagementResource"></a>

```typescript
public readonly DeleteEnterpriseManagementResource: string;
```

- *Type:* string

[Write] q:DeleteEnterpriseManagementResource.

---

##### `DeleteEnterpriseManagementResourceDraft`<sup>Required</sup> <a name="DeleteEnterpriseManagementResourceDraft" id="@cdk_utils/iam.q.QActions.property.DeleteEnterpriseManagementResourceDraft"></a>

```typescript
public readonly DeleteEnterpriseManagementResourceDraft: string;
```

- *Type:* string

[Write] q:DeleteEnterpriseManagementResourceDraft.

---

##### `DeleteEnterpriseManagementResourceFile`<sup>Required</sup> <a name="DeleteEnterpriseManagementResourceFile" id="@cdk_utils/iam.q.QActions.property.DeleteEnterpriseManagementResourceFile"></a>

```typescript
public readonly DeleteEnterpriseManagementResourceFile: string;
```

- *Type:* string

[Write] q:DeleteEnterpriseManagementResourceFile.

---

##### `DeleteOAuthAppConnection`<sup>Required</sup> <a name="DeleteOAuthAppConnection" id="@cdk_utils/iam.q.QActions.property.DeleteOAuthAppConnection"></a>

```typescript
public readonly DeleteOAuthAppConnection: string;
```

- *Type:* string

[Write] q:DeleteOAuthAppConnection.

---

##### `DeletePlugin`<sup>Required</sup> <a name="DeletePlugin" id="@cdk_utils/iam.q.QActions.property.DeletePlugin"></a>

```typescript
public readonly DeletePlugin: string;
```

- *Type:* string

[Write] q:DeletePlugin.

---

##### `DeletePrivateConnection`<sup>Required</sup> <a name="DeletePrivateConnection" id="@cdk_utils/iam.q.QActions.property.DeletePrivateConnection"></a>

```typescript
public readonly DeletePrivateConnection: string;
```

- *Type:* string

[Write] q:DeletePrivateConnection.

---

##### `DeleteScimAccessToken`<sup>Required</sup> <a name="DeleteScimAccessToken" id="@cdk_utils/iam.q.QActions.property.DeleteScimAccessToken"></a>

```typescript
public readonly DeleteScimAccessToken: string;
```

- *Type:* string

[Write] q:DeleteScimAccessToken.

---

##### `DeleteSeats`<sup>Required</sup> <a name="DeleteSeats" id="@cdk_utils/iam.q.QActions.property.DeleteSeats"></a>

```typescript
public readonly DeleteSeats: string;
```

- *Type:* string

[Write] q:DeleteSeats.

---

##### `DeleteVpcConnection`<sup>Required</sup> <a name="DeleteVpcConnection" id="@cdk_utils/iam.q.QActions.property.DeleteVpcConnection"></a>

```typescript
public readonly DeleteVpcConnection: string;
```

- *Type:* string

[Write] q:DeleteVpcConnection.

---

##### `DisassociateCrewAccess`<sup>Required</sup> <a name="DisassociateCrewAccess" id="@cdk_utils/iam.q.QActions.property.DisassociateCrewAccess"></a>

```typescript
public readonly DisassociateCrewAccess: string;
```

- *Type:* string

[Write] q:DisassociateCrewAccess.

---

##### `DisassociateEnterpriseManagementResource`<sup>Required</sup> <a name="DisassociateEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.DisassociateEnterpriseManagementResource"></a>

```typescript
public readonly DisassociateEnterpriseManagementResource: string;
```

- *Type:* string

[Write] q:DisassociateEnterpriseManagementResource.

---

##### `DisassociateLoginDomain`<sup>Required</sup> <a name="DisassociateLoginDomain" id="@cdk_utils/iam.q.QActions.property.DisassociateLoginDomain"></a>

```typescript
public readonly DisassociateLoginDomain: string;
```

- *Type:* string

[Write] q:DisassociateLoginDomain.

---

##### `DiscoverVpc`<sup>Required</sup> <a name="DiscoverVpc" id="@cdk_utils/iam.q.QActions.property.DiscoverVpc"></a>

```typescript
public readonly DiscoverVpc: string;
```

- *Type:* string

[Write] q:DiscoverVpc.

---

##### `GenerateCodeFromCommands`<sup>Required</sup> <a name="GenerateCodeFromCommands" id="@cdk_utils/iam.q.QActions.property.GenerateCodeFromCommands"></a>

```typescript
public readonly GenerateCodeFromCommands: string;
```

- *Type:* string

[Read] q:GenerateCodeFromCommands.

---

##### `GenerateCodeRecommendations`<sup>Required</sup> <a name="GenerateCodeRecommendations" id="@cdk_utils/iam.q.QActions.property.GenerateCodeRecommendations"></a>

```typescript
public readonly GenerateCodeRecommendations: string;
```

- *Type:* string

[Read] q:GenerateCodeRecommendations.

---

##### `ListAssignments`<sup>Required</sup> <a name="ListAssignments" id="@cdk_utils/iam.q.QActions.property.ListAssignments"></a>

```typescript
public readonly ListAssignments: string;
```

- *Type:* string

[List] q:ListAssignments.

---

##### `ListConversations`<sup>Required</sup> <a name="ListConversations" id="@cdk_utils/iam.q.QActions.property.ListConversations"></a>

```typescript
public readonly ListConversations: string;
```

- *Type:* string

[Read] q:ListConversations.

---

##### `ListCreditPurchases`<sup>Required</sup> <a name="ListCreditPurchases" id="@cdk_utils/iam.q.QActions.property.ListCreditPurchases"></a>

```typescript
public readonly ListCreditPurchases: string;
```

- *Type:* string

[List] q:ListCreditPurchases.

---

##### `ListCrewAccess`<sup>Required</sup> <a name="ListCrewAccess" id="@cdk_utils/iam.q.QActions.property.ListCrewAccess"></a>

```typescript
public readonly ListCrewAccess: string;
```

- *Type:* string

[List] q:ListCrewAccess.

---

##### `ListCrewApiKeys`<sup>Required</sup> <a name="ListCrewApiKeys" id="@cdk_utils/iam.q.QActions.property.ListCrewApiKeys"></a>

```typescript
public readonly ListCrewApiKeys: string;
```

- *Type:* string

[List] q:ListCrewApiKeys.

---

##### `ListCrewIdentities`<sup>Required</sup> <a name="ListCrewIdentities" id="@cdk_utils/iam.q.QActions.property.ListCrewIdentities"></a>

```typescript
public readonly ListCrewIdentities: string;
```

- *Type:* string

[List] q:ListCrewIdentities.

---

##### `ListDashboardMetrics`<sup>Required</sup> <a name="ListDashboardMetrics" id="@cdk_utils/iam.q.QActions.property.ListDashboardMetrics"></a>

```typescript
public readonly ListDashboardMetrics: string;
```

- *Type:* string

[List] q:ListDashboardMetrics.

---

##### `ListEnterpriseManagementResourceFiles`<sup>Required</sup> <a name="ListEnterpriseManagementResourceFiles" id="@cdk_utils/iam.q.QActions.property.ListEnterpriseManagementResourceFiles"></a>

```typescript
public readonly ListEnterpriseManagementResourceFiles: string;
```

- *Type:* string

[List] q:ListEnterpriseManagementResourceFiles.

---

##### `ListEnterpriseManagementResourceRevisions`<sup>Required</sup> <a name="ListEnterpriseManagementResourceRevisions" id="@cdk_utils/iam.q.QActions.property.ListEnterpriseManagementResourceRevisions"></a>

```typescript
public readonly ListEnterpriseManagementResourceRevisions: string;
```

- *Type:* string

[List] q:ListEnterpriseManagementResourceRevisions.

---

##### `ListEnterpriseManagementResources`<sup>Required</sup> <a name="ListEnterpriseManagementResources" id="@cdk_utils/iam.q.QActions.property.ListEnterpriseManagementResources"></a>

```typescript
public readonly ListEnterpriseManagementResources: string;
```

- *Type:* string

[List] q:ListEnterpriseManagementResources.

---

##### `ListGroups`<sup>Required</sup> <a name="ListGroups" id="@cdk_utils/iam.q.QActions.property.ListGroups"></a>

```typescript
public readonly ListGroups: string;
```

- *Type:* string

[List] q:ListGroups.

---

##### `ListLoginDomains`<sup>Required</sup> <a name="ListLoginDomains" id="@cdk_utils/iam.q.QActions.property.ListLoginDomains"></a>

```typescript
public readonly ListLoginDomains: string;
```

- *Type:* string

[List] q:ListLoginDomains.

---

##### `ListPluginProviders`<sup>Required</sup> <a name="ListPluginProviders" id="@cdk_utils/iam.q.QActions.property.ListPluginProviders"></a>

```typescript
public readonly ListPluginProviders: string;
```

- *Type:* string

[List] q:ListPluginProviders.

---

##### `ListPlugins`<sup>Required</sup> <a name="ListPlugins" id="@cdk_utils/iam.q.QActions.property.ListPlugins"></a>

```typescript
public readonly ListPlugins: string;
```

- *Type:* string

[List] q:ListPlugins.

---

##### `ListPrivateConnections`<sup>Required</sup> <a name="ListPrivateConnections" id="@cdk_utils/iam.q.QActions.property.ListPrivateConnections"></a>

```typescript
public readonly ListPrivateConnections: string;
```

- *Type:* string

[List] q:ListPrivateConnections.

---

##### `ListScimAccessTokens`<sup>Required</sup> <a name="ListScimAccessTokens" id="@cdk_utils/iam.q.QActions.property.ListScimAccessTokens"></a>

```typescript
public readonly ListScimAccessTokens: string;
```

- *Type:* string

[List] q:ListScimAccessTokens.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.q.QActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[List] q:ListTagsForResource.

---

##### `ListUsageLimits`<sup>Required</sup> <a name="ListUsageLimits" id="@cdk_utils/iam.q.QActions.property.ListUsageLimits"></a>

```typescript
public readonly ListUsageLimits: string;
```

- *Type:* string

[List] q:ListUsageLimits.

---

##### `ListUsers`<sup>Required</sup> <a name="ListUsers" id="@cdk_utils/iam.q.QActions.property.ListUsers"></a>

```typescript
public readonly ListUsers: string;
```

- *Type:* string

[List] q:ListUsers.

---

##### `ListVpcConnections`<sup>Required</sup> <a name="ListVpcConnections" id="@cdk_utils/iam.q.QActions.property.ListVpcConnections"></a>

```typescript
public readonly ListVpcConnections: string;
```

- *Type:* string

[List] q:ListVpcConnections.

---

##### `PassRequest`<sup>Required</sup> <a name="PassRequest" id="@cdk_utils/iam.q.QActions.property.PassRequest"></a>

```typescript
public readonly PassRequest: string;
```

- *Type:* string

[Write] q:PassRequest.

---

##### `PerformArtifactAction`<sup>Required</sup> <a name="PerformArtifactAction" id="@cdk_utils/iam.q.QActions.property.PerformArtifactAction"></a>

```typescript
public readonly PerformArtifactAction: string;
```

- *Type:* string

[Write] q:PerformArtifactAction.

---

##### `PublishEnterpriseManagementResource`<sup>Required</sup> <a name="PublishEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.PublishEnterpriseManagementResource"></a>

```typescript
public readonly PublishEnterpriseManagementResource: string;
```

- *Type:* string

[Write] q:PublishEnterpriseManagementResource.

---

##### `PurchaseCredits`<sup>Required</sup> <a name="PurchaseCredits" id="@cdk_utils/iam.q.QActions.property.PurchaseCredits"></a>

```typescript
public readonly PurchaseCredits: string;
```

- *Type:* string

[Write] q:PurchaseCredits.

---

##### `PutEnterpriseManagementResourceFiles`<sup>Required</sup> <a name="PutEnterpriseManagementResourceFiles" id="@cdk_utils/iam.q.QActions.property.PutEnterpriseManagementResourceFiles"></a>

```typescript
public readonly PutEnterpriseManagementResourceFiles: string;
```

- *Type:* string

[Write] q:PutEnterpriseManagementResourceFiles.

---

##### `RejectConnector`<sup>Required</sup> <a name="RejectConnector" id="@cdk_utils/iam.q.QActions.property.RejectConnector"></a>

```typescript
public readonly RejectConnector: string;
```

- *Type:* string

[Write] q:RejectConnector.

---

##### `RestoreEnterpriseManagementResource`<sup>Required</sup> <a name="RestoreEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.RestoreEnterpriseManagementResource"></a>

```typescript
public readonly RestoreEnterpriseManagementResource: string;
```

- *Type:* string

[Write] q:RestoreEnterpriseManagementResource.

---

##### `RotateCrewApiKey`<sup>Required</sup> <a name="RotateCrewApiKey" id="@cdk_utils/iam.q.QActions.property.RotateCrewApiKey"></a>

```typescript
public readonly RotateCrewApiKey: string;
```

- *Type:* string

[Write] q:RotateCrewApiKey.

---

##### `SendEvent`<sup>Required</sup> <a name="SendEvent" id="@cdk_utils/iam.q.QActions.property.SendEvent"></a>

```typescript
public readonly SendEvent: string;
```

- *Type:* string

[Write] q:SendEvent.

---

##### `SendMessage`<sup>Required</sup> <a name="SendMessage" id="@cdk_utils/iam.q.QActions.property.SendMessage"></a>

```typescript
public readonly SendMessage: string;
```

- *Type:* string

[Write] q:SendMessage.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.q.QActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `StartConversation`<sup>Required</sup> <a name="StartConversation" id="@cdk_utils/iam.q.QActions.property.StartConversation"></a>

```typescript
public readonly StartConversation: string;
```

- *Type:* string

[Write] q:StartConversation.

---

##### `StartTroubleshootingAnalysis`<sup>Required</sup> <a name="StartTroubleshootingAnalysis" id="@cdk_utils/iam.q.QActions.property.StartTroubleshootingAnalysis"></a>

```typescript
public readonly StartTroubleshootingAnalysis: string;
```

- *Type:* string

[Write] q:StartTroubleshootingAnalysis.

---

##### `StartTroubleshootingResolutionExplanation`<sup>Required</sup> <a name="StartTroubleshootingResolutionExplanation" id="@cdk_utils/iam.q.QActions.property.StartTroubleshootingResolutionExplanation"></a>

```typescript
public readonly StartTroubleshootingResolutionExplanation: string;
```

- *Type:* string

[Write] q:StartTroubleshootingResolutionExplanation.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.q.QActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] q:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.q.QActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] q:UntagResource.

---

##### `UpdateAssignment`<sup>Required</sup> <a name="UpdateAssignment" id="@cdk_utils/iam.q.QActions.property.UpdateAssignment"></a>

```typescript
public readonly UpdateAssignment: string;
```

- *Type:* string

[Write] q:UpdateAssignment.

---

##### `UpdateAuthGrant`<sup>Required</sup> <a name="UpdateAuthGrant" id="@cdk_utils/iam.q.QActions.property.UpdateAuthGrant"></a>

```typescript
public readonly UpdateAuthGrant: string;
```

- *Type:* string

[Write] q:UpdateAuthGrant.

---

##### `UpdateConversation`<sup>Required</sup> <a name="UpdateConversation" id="@cdk_utils/iam.q.QActions.property.UpdateConversation"></a>

```typescript
public readonly UpdateConversation: string;
```

- *Type:* string

[Write] q:UpdateConversation.

---

##### `UpdateCrewIdentity`<sup>Required</sup> <a name="UpdateCrewIdentity" id="@cdk_utils/iam.q.QActions.property.UpdateCrewIdentity"></a>

```typescript
public readonly UpdateCrewIdentity: string;
```

- *Type:* string

[Write] q:UpdateCrewIdentity.

---

##### `UpdateCrewWorkloadIdentity`<sup>Required</sup> <a name="UpdateCrewWorkloadIdentity" id="@cdk_utils/iam.q.QActions.property.UpdateCrewWorkloadIdentity"></a>

```typescript
public readonly UpdateCrewWorkloadIdentity: string;
```

- *Type:* string

[Write] q:UpdateCrewWorkloadIdentity.

---

##### `UpdateEnterpriseManagementResource`<sup>Required</sup> <a name="UpdateEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.UpdateEnterpriseManagementResource"></a>

```typescript
public readonly UpdateEnterpriseManagementResource: string;
```

- *Type:* string

[Write] q:UpdateEnterpriseManagementResource.

---

##### `UpdateOAuthAppConnection`<sup>Required</sup> <a name="UpdateOAuthAppConnection" id="@cdk_utils/iam.q.QActions.property.UpdateOAuthAppConnection"></a>

```typescript
public readonly UpdateOAuthAppConnection: string;
```

- *Type:* string

[Write] q:UpdateOAuthAppConnection.

---

##### `UpdatePlugin`<sup>Required</sup> <a name="UpdatePlugin" id="@cdk_utils/iam.q.QActions.property.UpdatePlugin"></a>

```typescript
public readonly UpdatePlugin: string;
```

- *Type:* string

[Write] q:UpdatePlugin.

---

##### `UpdatePrivateConnectionCertificate`<sup>Required</sup> <a name="UpdatePrivateConnectionCertificate" id="@cdk_utils/iam.q.QActions.property.UpdatePrivateConnectionCertificate"></a>

```typescript
public readonly UpdatePrivateConnectionCertificate: string;
```

- *Type:* string

[Write] q:UpdatePrivateConnectionCertificate.

---

##### `UpdateTroubleshootingCommandResult`<sup>Required</sup> <a name="UpdateTroubleshootingCommandResult" id="@cdk_utils/iam.q.QActions.property.UpdateTroubleshootingCommandResult"></a>

```typescript
public readonly UpdateTroubleshootingCommandResult: string;
```

- *Type:* string

[Write] q:UpdateTroubleshootingCommandResult.

---

##### `UsePlugin`<sup>Required</sup> <a name="UsePlugin" id="@cdk_utils/iam.q.QActions.property.UsePlugin"></a>

```typescript
public readonly UsePlugin: string;
```

- *Type:* string

[Write] q:UsePlugin.

---

##### `ValidateEnterpriseManagementResource`<sup>Required</sup> <a name="ValidateEnterpriseManagementResource" id="@cdk_utils/iam.q.QActions.property.ValidateEnterpriseManagementResource"></a>

```typescript
public readonly ValidateEnterpriseManagementResource: string;
```

- *Type:* string

[Read] q:ValidateEnterpriseManagementResource.

---

##### `VerifyOAuthAppConnection`<sup>Required</sup> <a name="VerifyOAuthAppConnection" id="@cdk_utils/iam.q.QActions.property.VerifyOAuthAppConnection"></a>

```typescript
public readonly VerifyOAuthAppConnection: string;
```

- *Type:* string

[Write] q:VerifyOAuthAppConnection.

---

### QConditions <a name="QConditions" id="@cdk_utils/iam.q.QConditions"></a>

Condition key constants and builders for q.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.q.QConditions.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

new q.QConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.q.QConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.q.QConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.q.QConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.q.QConditions.requestTag"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.q.QConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.q.QConditions.resourceTag"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.q.QConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.q.QConditions.tagKeys"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.q.QConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.actionGetPluginConditionKeys">actionGetPluginConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the GetPlugin action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.CreateAssignmentConditionKeys">CreateAssignmentConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateAssignment action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.CreatePluginConditionKeys">CreatePluginConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreatePlugin action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.DeleteAssignmentConditionKeys">DeleteAssignmentConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DeleteAssignment action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.DeletePluginConditionKeys">DeletePluginConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DeletePlugin action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.GROUP_ID">GROUP_ID</a></code> | <code>string</code> | Condition key: identitystore:GroupId (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.ListTagsForResourceConditionKeys">ListTagsForResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ListTagsForResource action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.UpdateAssignmentConditionKeys">UpdateAssignmentConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UpdateAssignment action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.UpdatePluginConditionKeys">UpdatePluginConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UpdatePlugin action. |
| <code><a href="#@cdk_utils/iam.q.QConditions.property.USER_ID">USER_ID</a></code> | <code>string</code> | Condition key: identitystore:UserId (ArrayOfString). |

---

##### `actionGetPluginConditionKeys`<sup>Required</sup> <a name="actionGetPluginConditionKeys" id="@cdk_utils/iam.q.QConditions.property.actionGetPluginConditionKeys"></a>

```typescript
public readonly actionGetPluginConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the GetPlugin action.

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.q.QConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.q.QConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.q.QConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateAssignmentConditionKeys`<sup>Required</sup> <a name="CreateAssignmentConditionKeys" id="@cdk_utils/iam.q.QConditions.property.CreateAssignmentConditionKeys"></a>

```typescript
public readonly CreateAssignmentConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateAssignment action.

---

##### `CreatePluginConditionKeys`<sup>Required</sup> <a name="CreatePluginConditionKeys" id="@cdk_utils/iam.q.QConditions.property.CreatePluginConditionKeys"></a>

```typescript
public readonly CreatePluginConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreatePlugin action.

---

##### `DeleteAssignmentConditionKeys`<sup>Required</sup> <a name="DeleteAssignmentConditionKeys" id="@cdk_utils/iam.q.QConditions.property.DeleteAssignmentConditionKeys"></a>

```typescript
public readonly DeleteAssignmentConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DeleteAssignment action.

---

##### `DeletePluginConditionKeys`<sup>Required</sup> <a name="DeletePluginConditionKeys" id="@cdk_utils/iam.q.QConditions.property.DeletePluginConditionKeys"></a>

```typescript
public readonly DeletePluginConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DeletePlugin action.

---

##### `GROUP_ID`<sup>Required</sup> <a name="GROUP_ID" id="@cdk_utils/iam.q.QConditions.property.GROUP_ID"></a>

```typescript
public readonly GROUP_ID: string;
```

- *Type:* string

Condition key: identitystore:GroupId (ArrayOfString).

---

##### `ListTagsForResourceConditionKeys`<sup>Required</sup> <a name="ListTagsForResourceConditionKeys" id="@cdk_utils/iam.q.QConditions.property.ListTagsForResourceConditionKeys"></a>

```typescript
public readonly ListTagsForResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ListTagsForResource action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.q.QConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.q.QConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

##### `UpdateAssignmentConditionKeys`<sup>Required</sup> <a name="UpdateAssignmentConditionKeys" id="@cdk_utils/iam.q.QConditions.property.UpdateAssignmentConditionKeys"></a>

```typescript
public readonly UpdateAssignmentConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UpdateAssignment action.

---

##### `UpdatePluginConditionKeys`<sup>Required</sup> <a name="UpdatePluginConditionKeys" id="@cdk_utils/iam.q.QConditions.property.UpdatePluginConditionKeys"></a>

```typescript
public readonly UpdatePluginConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UpdatePlugin action.

---

##### `USER_ID`<sup>Required</sup> <a name="USER_ID" id="@cdk_utils/iam.q.QConditions.property.USER_ID"></a>

```typescript
public readonly USER_ID: string;
```

- *Type:* string

Condition key: identitystore:UserId (ArrayOfString).

---

### QOperations <a name="QOperations" id="@cdk_utils/iam.q.QOperations"></a>

API operation to required IAM actions mapping for q.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.q.QOperations.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

new q.QOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.BatchDescribeGroups">BatchDescribeGroups</a></code> | <code>string[]</code> | IAM actions required for the BatchDescribeGroups API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.BatchDescribeUsers">BatchDescribeUsers</a></code> | <code>string[]</code> | IAM actions required for the BatchDescribeUsers API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.CreateAssignment">CreateAssignment</a></code> | <code>string[]</code> | IAM actions required for the CreateAssignment API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.CreateProfile">CreateProfile</a></code> | <code>string[]</code> | IAM actions required for the CreateProfile API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.DeleteAssignment">DeleteAssignment</a></code> | <code>string[]</code> | IAM actions required for the DeleteAssignment API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.DeleteProfile">DeleteProfile</a></code> | <code>string[]</code> | IAM actions required for the DeleteProfile API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.ListAssignments">ListAssignments</a></code> | <code>string[]</code> | IAM actions required for the ListAssignments API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.ListCreditPurchases">ListCreditPurchases</a></code> | <code>string[]</code> | IAM actions required for the ListCreditPurchases API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.ListGroups">ListGroups</a></code> | <code>string[]</code> | IAM actions required for the ListGroups API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.ListProfiles">ListProfiles</a></code> | <code>string[]</code> | IAM actions required for the ListProfiles API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.ListUsageLimits">ListUsageLimits</a></code> | <code>string[]</code> | IAM actions required for the ListUsageLimits API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.ListUsers">ListUsers</a></code> | <code>string[]</code> | IAM actions required for the ListUsers API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.opGetPaymentModelEligibility">opGetPaymentModelEligibility</a></code> | <code>string[]</code> | IAM actions required for the GetPaymentModelEligibility API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.opSetUsageLimit">opSetUsageLimit</a></code> | <code>string[]</code> | IAM actions required for the SetUsageLimit API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.UpdateAssignment">UpdateAssignment</a></code> | <code>string[]</code> | IAM actions required for the UpdateAssignment API call. |
| <code><a href="#@cdk_utils/iam.q.QOperations.property.UpdateProfile">UpdateProfile</a></code> | <code>string[]</code> | IAM actions required for the UpdateProfile API call. |

---

##### `BatchDescribeGroups`<sup>Required</sup> <a name="BatchDescribeGroups" id="@cdk_utils/iam.q.QOperations.property.BatchDescribeGroups"></a>

```typescript
public readonly BatchDescribeGroups: string[];
```

- *Type:* string[]

IAM actions required for the BatchDescribeGroups API call.

---

##### `BatchDescribeUsers`<sup>Required</sup> <a name="BatchDescribeUsers" id="@cdk_utils/iam.q.QOperations.property.BatchDescribeUsers"></a>

```typescript
public readonly BatchDescribeUsers: string[];
```

- *Type:* string[]

IAM actions required for the BatchDescribeUsers API call.

---

##### `CreateAssignment`<sup>Required</sup> <a name="CreateAssignment" id="@cdk_utils/iam.q.QOperations.property.CreateAssignment"></a>

```typescript
public readonly CreateAssignment: string[];
```

- *Type:* string[]

IAM actions required for the CreateAssignment API call.

---

##### `CreateProfile`<sup>Required</sup> <a name="CreateProfile" id="@cdk_utils/iam.q.QOperations.property.CreateProfile"></a>

```typescript
public readonly CreateProfile: string[];
```

- *Type:* string[]

IAM actions required for the CreateProfile API call.

---

##### `DeleteAssignment`<sup>Required</sup> <a name="DeleteAssignment" id="@cdk_utils/iam.q.QOperations.property.DeleteAssignment"></a>

```typescript
public readonly DeleteAssignment: string[];
```

- *Type:* string[]

IAM actions required for the DeleteAssignment API call.

---

##### `DeleteProfile`<sup>Required</sup> <a name="DeleteProfile" id="@cdk_utils/iam.q.QOperations.property.DeleteProfile"></a>

```typescript
public readonly DeleteProfile: string[];
```

- *Type:* string[]

IAM actions required for the DeleteProfile API call.

---

##### `ListAssignments`<sup>Required</sup> <a name="ListAssignments" id="@cdk_utils/iam.q.QOperations.property.ListAssignments"></a>

```typescript
public readonly ListAssignments: string[];
```

- *Type:* string[]

IAM actions required for the ListAssignments API call.

---

##### `ListCreditPurchases`<sup>Required</sup> <a name="ListCreditPurchases" id="@cdk_utils/iam.q.QOperations.property.ListCreditPurchases"></a>

```typescript
public readonly ListCreditPurchases: string[];
```

- *Type:* string[]

IAM actions required for the ListCreditPurchases API call.

---

##### `ListGroups`<sup>Required</sup> <a name="ListGroups" id="@cdk_utils/iam.q.QOperations.property.ListGroups"></a>

```typescript
public readonly ListGroups: string[];
```

- *Type:* string[]

IAM actions required for the ListGroups API call.

---

##### `ListProfiles`<sup>Required</sup> <a name="ListProfiles" id="@cdk_utils/iam.q.QOperations.property.ListProfiles"></a>

```typescript
public readonly ListProfiles: string[];
```

- *Type:* string[]

IAM actions required for the ListProfiles API call.

---

##### `ListUsageLimits`<sup>Required</sup> <a name="ListUsageLimits" id="@cdk_utils/iam.q.QOperations.property.ListUsageLimits"></a>

```typescript
public readonly ListUsageLimits: string[];
```

- *Type:* string[]

IAM actions required for the ListUsageLimits API call.

---

##### `ListUsers`<sup>Required</sup> <a name="ListUsers" id="@cdk_utils/iam.q.QOperations.property.ListUsers"></a>

```typescript
public readonly ListUsers: string[];
```

- *Type:* string[]

IAM actions required for the ListUsers API call.

---

##### `opGetPaymentModelEligibility`<sup>Required</sup> <a name="opGetPaymentModelEligibility" id="@cdk_utils/iam.q.QOperations.property.opGetPaymentModelEligibility"></a>

```typescript
public readonly opGetPaymentModelEligibility: string[];
```

- *Type:* string[]

IAM actions required for the GetPaymentModelEligibility API call.

---

##### `opSetUsageLimit`<sup>Required</sup> <a name="opSetUsageLimit" id="@cdk_utils/iam.q.QOperations.property.opSetUsageLimit"></a>

```typescript
public readonly opSetUsageLimit: string[];
```

- *Type:* string[]

IAM actions required for the SetUsageLimit API call.

---

##### `UpdateAssignment`<sup>Required</sup> <a name="UpdateAssignment" id="@cdk_utils/iam.q.QOperations.property.UpdateAssignment"></a>

```typescript
public readonly UpdateAssignment: string[];
```

- *Type:* string[]

IAM actions required for the UpdateAssignment API call.

---

##### `UpdateProfile`<sup>Required</sup> <a name="UpdateProfile" id="@cdk_utils/iam.q.QOperations.property.UpdateProfile"></a>

```typescript
public readonly UpdateProfile: string[];
```

- *Type:* string[]

IAM actions required for the UpdateProfile API call.

---

### QResources <a name="QResources" id="@cdk_utils/iam.q.QResources"></a>

ARN builders, validators, and parsers for q resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.q.QResources.Initializer"></a>

```typescript
import { q } from '@cdk_utils/iam'

new q.QResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.q.QResources.isValidPluginArn">isValidPluginArn</a></code> | Validates whether a string is a valid ARN for the plugin resource. |
| <code><a href="#@cdk_utils/iam.q.QResources.isValidProfileArn">isValidProfileArn</a></code> | Validates whether a string is a valid ARN for the profile resource. |
| <code><a href="#@cdk_utils/iam.q.QResources.parsePluginArn">parsePluginArn</a></code> | Parses a plugin ARN into its components. |
| <code><a href="#@cdk_utils/iam.q.QResources.parseProfileArn">parseProfileArn</a></code> | Parses a profile ARN into its components. |
| <code><a href="#@cdk_utils/iam.q.QResources.plugin">plugin</a></code> | Builds an ARN for the plugin resource. |
| <code><a href="#@cdk_utils/iam.q.QResources.profile">profile</a></code> | Builds an ARN for the profile resource. |

---

##### `isValidPluginArn` <a name="isValidPluginArn" id="@cdk_utils/iam.q.QResources.isValidPluginArn"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QResources.isValidPluginArn(arn: string)
```

Validates whether a string is a valid ARN for the plugin resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.q.QResources.isValidPluginArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidProfileArn` <a name="isValidProfileArn" id="@cdk_utils/iam.q.QResources.isValidProfileArn"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QResources.isValidProfileArn(arn: string)
```

Validates whether a string is a valid ARN for the profile resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.q.QResources.isValidProfileArn.parameter.arn"></a>

- *Type:* string

---

##### `parsePluginArn` <a name="parsePluginArn" id="@cdk_utils/iam.q.QResources.parsePluginArn"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QResources.parsePluginArn(arn: string)
```

Parses a plugin ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.q.QResources.parsePluginArn.parameter.arn"></a>

- *Type:* string

---

##### `parseProfileArn` <a name="parseProfileArn" id="@cdk_utils/iam.q.QResources.parseProfileArn"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QResources.parseProfileArn(arn: string)
```

Parses a profile ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.q.QResources.parseProfileArn.parameter.arn"></a>

- *Type:* string

---

##### `plugin` <a name="plugin" id="@cdk_utils/iam.q.QResources.plugin"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QResources.plugin(props: QPluginArnProps)
```

Builds an ARN for the plugin resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.q.QResources.plugin.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.q.QPluginArnProps">QPluginArnProps</a>

---

##### `profile` <a name="profile" id="@cdk_utils/iam.q.QResources.profile"></a>

```typescript
import { q } from '@cdk_utils/iam'

q.QResources.profile(props: QProfileArnProps)
```

Builds an ARN for the profile resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.q.QResources.profile.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.q.QProfileArnProps">QProfileArnProps</a>

---




