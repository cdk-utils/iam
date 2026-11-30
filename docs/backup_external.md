# `backup_external` Submodule <a name="`backup_external` Submodule" id="@cdk_utils/iam.backup_external"></a>


## Structs <a name="Structs" id="Structs"></a>

### BackupExternalApplianceArnComponents <a name="BackupExternalApplianceArnComponents" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents"></a>

Parsed components of a Appliance ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalApplianceArnComponents: backup_external.BackupExternalApplianceArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.applianceId">applianceId</a></code> | <code>string</code> | The ApplianceId component. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `applianceId`<sup>Required</sup> <a name="applianceId" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.applianceId"></a>

```typescript
public readonly applianceId: string;
```

- *Type:* string

The ApplianceId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### BackupExternalApplianceArnProps <a name="BackupExternalApplianceArnProps" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps"></a>

Properties for building a Appliance ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalApplianceArnProps: backup_external.BackupExternalApplianceArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.applianceId">applianceId</a></code> | <code>string</code> | The ApplianceId component of the ARN. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `applianceId`<sup>Required</sup> <a name="applianceId" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.applianceId"></a>

```typescript
public readonly applianceId: string;
```

- *Type:* string

The ApplianceId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### BackupExternalApplianceNodeArnComponents <a name="BackupExternalApplianceNodeArnComponents" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents"></a>

Parsed components of a ApplianceNode ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalApplianceNodeArnComponents: backup_external.BackupExternalApplianceNodeArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.applianceNodeId">applianceNodeId</a></code> | <code>string</code> | The ApplianceNodeId component. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `applianceNodeId`<sup>Required</sup> <a name="applianceNodeId" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.applianceNodeId"></a>

```typescript
public readonly applianceNodeId: string;
```

- *Type:* string

The ApplianceNodeId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### BackupExternalApplianceNodeArnProps <a name="BackupExternalApplianceNodeArnProps" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps"></a>

Properties for building a ApplianceNode ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalApplianceNodeArnProps: backup_external.BackupExternalApplianceNodeArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.applianceNodeId">applianceNodeId</a></code> | <code>string</code> | The ApplianceNodeId component of the ARN. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `applianceNodeId`<sup>Required</sup> <a name="applianceNodeId" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.applianceNodeId"></a>

```typescript
public readonly applianceNodeId: string;
```

- *Type:* string

The ApplianceNodeId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### BackupExternalResourceProviderArnComponents <a name="BackupExternalResourceProviderArnComponents" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents"></a>

Parsed components of a ResourceProvider ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalResourceProviderArnComponents: backup_external.BackupExternalResourceProviderArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.resourceProviderId">resourceProviderId</a></code> | <code>string</code> | The ResourceProviderId component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

##### `resourceProviderId`<sup>Required</sup> <a name="resourceProviderId" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnComponents.property.resourceProviderId"></a>

```typescript
public readonly resourceProviderId: string;
```

- *Type:* string

The ResourceProviderId component.

---

### BackupExternalResourceProviderArnProps <a name="BackupExternalResourceProviderArnProps" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps"></a>

Properties for building a ResourceProvider ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalResourceProviderArnProps: backup_external.BackupExternalResourceProviderArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.resourceProviderId">resourceProviderId</a></code> | <code>string</code> | The ResourceProviderId component of the ARN. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `resourceProviderId`<sup>Required</sup> <a name="resourceProviderId" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.resourceProviderId"></a>

```typescript
public readonly resourceProviderId: string;
```

- *Type:* string

The ResourceProviderId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### BackupExternalResourceTargetArnComponents <a name="BackupExternalResourceTargetArnComponents" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents"></a>

Parsed components of a ResourceTarget ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalResourceTargetArnComponents: backup_external.BackupExternalResourceTargetArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.resourceTargetId">resourceTargetId</a></code> | <code>string</code> | The ResourceTargetId component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

##### `resourceTargetId`<sup>Required</sup> <a name="resourceTargetId" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnComponents.property.resourceTargetId"></a>

```typescript
public readonly resourceTargetId: string;
```

- *Type:* string

The ResourceTargetId component.

---

### BackupExternalResourceTargetArnProps <a name="BackupExternalResourceTargetArnProps" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps"></a>

Properties for building a ResourceTarget ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

const backupExternalResourceTargetArnProps: backup_external.BackupExternalResourceTargetArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.resourceTargetId">resourceTargetId</a></code> | <code>string</code> | The ResourceTargetId component of the ARN. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `resourceTargetId`<sup>Required</sup> <a name="resourceTargetId" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.resourceTargetId"></a>

```typescript
public readonly resourceTargetId: string;
```

- *Type:* string

The ResourceTargetId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### BackupExternalActions <a name="BackupExternalActions" id="@cdk_utils/iam.backup_external.BackupExternalActions"></a>

IAM action constants for the backup-external service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.backup_external.BackupExternalActions.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

new backup_external.BackupExternalActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetActivationCredentials">actionGetActivationCredentials</a></code> | <code>string</code> | [Read] backup-external:GetActivationCredentials. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetAgentDownload">actionGetAgentDownload</a></code> | <code>string</code> | [Read] backup-external:GetAgentDownload. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetAgentUpgradeSettings">actionGetAgentUpgradeSettings</a></code> | <code>string</code> | [Read] backup-external:GetAgentUpgradeSettings. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetAppliance">actionGetAppliance</a></code> | <code>string</code> | [Read] backup-external:GetAppliance. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetApplianceSizingRecommendation">actionGetApplianceSizingRecommendation</a></code> | <code>string</code> | [Read] backup-external:GetApplianceSizingRecommendation. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetNode">actionGetNode</a></code> | <code>string</code> | [Read] backup-external:GetNode. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetResourceProvider">actionGetResourceProvider</a></code> | <code>string</code> | [Read] backup-external:GetResourceProvider. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetResourceTarget">actionGetResourceTarget</a></code> | <code>string</code> | [Read] backup-external:GetResourceTarget. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.AppliancePlatform">AppliancePlatform</a></code> | <code>string</code> | [Write] backup-external:AppliancePlatform. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.AssociateDisk">AssociateDisk</a></code> | <code>string</code> | [Write] backup-external:AssociateDisk. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.CreateAppliance">CreateAppliance</a></code> | <code>string</code> | [Write] backup-external:CreateAppliance. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.CreateResourceProvider">CreateResourceProvider</a></code> | <code>string</code> | [Write] backup-external:CreateResourceProvider. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteAppliance">DeleteAppliance</a></code> | <code>string</code> | [Write] backup-external:DeleteAppliance. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteNode">DeleteNode</a></code> | <code>string</code> | [Write] backup-external:DeleteNode. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteResourceProvider">DeleteResourceProvider</a></code> | <code>string</code> | [Write] backup-external:DeleteResourceProvider. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteResourceTarget">DeleteResourceTarget</a></code> | <code>string</code> | [Write] backup-external:DeleteResourceTarget. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.ListAppliances">ListAppliances</a></code> | <code>string</code> | [Read] backup-external:ListAppliances. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.ListDisks">ListDisks</a></code> | <code>string</code> | [Read] backup-external:ListDisks. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.ListNodes">ListNodes</a></code> | <code>string</code> | [Read] backup-external:ListNodes. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.ListResourceProviders">ListResourceProviders</a></code> | <code>string</code> | [Read] backup-external:ListResourceProviders. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.ListResourceTargets">ListResourceTargets</a></code> | <code>string</code> | [Read] backup-external:ListResourceTargets. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.ListTags">ListTags</a></code> | <code>string</code> | [Read] backup-external:ListTags. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.PutAgentUpgradeSettings">PutAgentUpgradeSettings</a></code> | <code>string</code> | [Write] backup-external:PutAgentUpgradeSettings. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.StartBackupJob">StartBackupJob</a></code> | <code>string</code> | [Write] backup-external:StartBackupJob. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.StartCopyJob">StartCopyJob</a></code> | <code>string</code> | [Write] backup-external:StartCopyJob. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.StartResourceProviderAgentUpgrade">StartResourceProviderAgentUpgrade</a></code> | <code>string</code> | [Write] backup-external:StartResourceProviderAgentUpgrade. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.StartResourceProviderMigration">StartResourceProviderMigration</a></code> | <code>string</code> | [Write] backup-external:StartResourceProviderMigration. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.StartResourceProviderSync">StartResourceProviderSync</a></code> | <code>string</code> | [Write] backup-external:StartResourceProviderSync. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.StartRestoreJob">StartRestoreJob</a></code> | <code>string</code> | [Write] backup-external:StartRestoreJob. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] backup-external:TagResource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] backup-external:UntagResource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.UpdateAppliance">UpdateAppliance</a></code> | <code>string</code> | [Write] backup-external:UpdateAppliance. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.UpdateResourceProvider">UpdateResourceProvider</a></code> | <code>string</code> | [Write] backup-external:UpdateResourceProvider. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.UpdateResourceTarget">UpdateResourceTarget</a></code> | <code>string</code> | [Write] backup-external:UpdateResourceTarget. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalActions.property.VerifyNodes">VerifyNodes</a></code> | <code>string</code> | [Write] backup-external:VerifyNodes. |

---

##### `actionGetActivationCredentials`<sup>Required</sup> <a name="actionGetActivationCredentials" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetActivationCredentials"></a>

```typescript
public readonly actionGetActivationCredentials: string;
```

- *Type:* string

[Read] backup-external:GetActivationCredentials.

---

##### `actionGetAgentDownload`<sup>Required</sup> <a name="actionGetAgentDownload" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetAgentDownload"></a>

```typescript
public readonly actionGetAgentDownload: string;
```

- *Type:* string

[Read] backup-external:GetAgentDownload.

---

##### `actionGetAgentUpgradeSettings`<sup>Required</sup> <a name="actionGetAgentUpgradeSettings" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetAgentUpgradeSettings"></a>

```typescript
public readonly actionGetAgentUpgradeSettings: string;
```

- *Type:* string

[Read] backup-external:GetAgentUpgradeSettings.

---

##### `actionGetAppliance`<sup>Required</sup> <a name="actionGetAppliance" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetAppliance"></a>

```typescript
public readonly actionGetAppliance: string;
```

- *Type:* string

[Read] backup-external:GetAppliance.

---

##### `actionGetApplianceSizingRecommendation`<sup>Required</sup> <a name="actionGetApplianceSizingRecommendation" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetApplianceSizingRecommendation"></a>

```typescript
public readonly actionGetApplianceSizingRecommendation: string;
```

- *Type:* string

[Read] backup-external:GetApplianceSizingRecommendation.

---

##### `actionGetNode`<sup>Required</sup> <a name="actionGetNode" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetNode"></a>

```typescript
public readonly actionGetNode: string;
```

- *Type:* string

[Read] backup-external:GetNode.

---

##### `actionGetResourceProvider`<sup>Required</sup> <a name="actionGetResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetResourceProvider"></a>

```typescript
public readonly actionGetResourceProvider: string;
```

- *Type:* string

[Read] backup-external:GetResourceProvider.

---

##### `actionGetResourceTarget`<sup>Required</sup> <a name="actionGetResourceTarget" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.actionGetResourceTarget"></a>

```typescript
public readonly actionGetResourceTarget: string;
```

- *Type:* string

[Read] backup-external:GetResourceTarget.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AppliancePlatform`<sup>Required</sup> <a name="AppliancePlatform" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.AppliancePlatform"></a>

```typescript
public readonly AppliancePlatform: string;
```

- *Type:* string

[Write] backup-external:AppliancePlatform.

---

##### `AssociateDisk`<sup>Required</sup> <a name="AssociateDisk" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.AssociateDisk"></a>

```typescript
public readonly AssociateDisk: string;
```

- *Type:* string

[Write] backup-external:AssociateDisk.

---

##### `CreateAppliance`<sup>Required</sup> <a name="CreateAppliance" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.CreateAppliance"></a>

```typescript
public readonly CreateAppliance: string;
```

- *Type:* string

[Write] backup-external:CreateAppliance.

---

##### `CreateResourceProvider`<sup>Required</sup> <a name="CreateResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.CreateResourceProvider"></a>

```typescript
public readonly CreateResourceProvider: string;
```

- *Type:* string

[Write] backup-external:CreateResourceProvider.

---

##### `DeleteAppliance`<sup>Required</sup> <a name="DeleteAppliance" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteAppliance"></a>

```typescript
public readonly DeleteAppliance: string;
```

- *Type:* string

[Write] backup-external:DeleteAppliance.

---

##### `DeleteNode`<sup>Required</sup> <a name="DeleteNode" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteNode"></a>

```typescript
public readonly DeleteNode: string;
```

- *Type:* string

[Write] backup-external:DeleteNode.

---

##### `DeleteResourceProvider`<sup>Required</sup> <a name="DeleteResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteResourceProvider"></a>

```typescript
public readonly DeleteResourceProvider: string;
```

- *Type:* string

[Write] backup-external:DeleteResourceProvider.

---

##### `DeleteResourceTarget`<sup>Required</sup> <a name="DeleteResourceTarget" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.DeleteResourceTarget"></a>

```typescript
public readonly DeleteResourceTarget: string;
```

- *Type:* string

[Write] backup-external:DeleteResourceTarget.

---

##### `ListAppliances`<sup>Required</sup> <a name="ListAppliances" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.ListAppliances"></a>

```typescript
public readonly ListAppliances: string;
```

- *Type:* string

[Read] backup-external:ListAppliances.

---

##### `ListDisks`<sup>Required</sup> <a name="ListDisks" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.ListDisks"></a>

```typescript
public readonly ListDisks: string;
```

- *Type:* string

[Read] backup-external:ListDisks.

---

##### `ListNodes`<sup>Required</sup> <a name="ListNodes" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.ListNodes"></a>

```typescript
public readonly ListNodes: string;
```

- *Type:* string

[Read] backup-external:ListNodes.

---

##### `ListResourceProviders`<sup>Required</sup> <a name="ListResourceProviders" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.ListResourceProviders"></a>

```typescript
public readonly ListResourceProviders: string;
```

- *Type:* string

[Read] backup-external:ListResourceProviders.

---

##### `ListResourceTargets`<sup>Required</sup> <a name="ListResourceTargets" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.ListResourceTargets"></a>

```typescript
public readonly ListResourceTargets: string;
```

- *Type:* string

[Read] backup-external:ListResourceTargets.

---

##### `ListTags`<sup>Required</sup> <a name="ListTags" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.ListTags"></a>

```typescript
public readonly ListTags: string;
```

- *Type:* string

[Read] backup-external:ListTags.

---

##### `PutAgentUpgradeSettings`<sup>Required</sup> <a name="PutAgentUpgradeSettings" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.PutAgentUpgradeSettings"></a>

```typescript
public readonly PutAgentUpgradeSettings: string;
```

- *Type:* string

[Write] backup-external:PutAgentUpgradeSettings.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `StartBackupJob`<sup>Required</sup> <a name="StartBackupJob" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.StartBackupJob"></a>

```typescript
public readonly StartBackupJob: string;
```

- *Type:* string

[Write] backup-external:StartBackupJob.

---

##### `StartCopyJob`<sup>Required</sup> <a name="StartCopyJob" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.StartCopyJob"></a>

```typescript
public readonly StartCopyJob: string;
```

- *Type:* string

[Write] backup-external:StartCopyJob.

---

##### `StartResourceProviderAgentUpgrade`<sup>Required</sup> <a name="StartResourceProviderAgentUpgrade" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.StartResourceProviderAgentUpgrade"></a>

```typescript
public readonly StartResourceProviderAgentUpgrade: string;
```

- *Type:* string

[Write] backup-external:StartResourceProviderAgentUpgrade.

---

##### `StartResourceProviderMigration`<sup>Required</sup> <a name="StartResourceProviderMigration" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.StartResourceProviderMigration"></a>

```typescript
public readonly StartResourceProviderMigration: string;
```

- *Type:* string

[Write] backup-external:StartResourceProviderMigration.

---

##### `StartResourceProviderSync`<sup>Required</sup> <a name="StartResourceProviderSync" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.StartResourceProviderSync"></a>

```typescript
public readonly StartResourceProviderSync: string;
```

- *Type:* string

[Write] backup-external:StartResourceProviderSync.

---

##### `StartRestoreJob`<sup>Required</sup> <a name="StartRestoreJob" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.StartRestoreJob"></a>

```typescript
public readonly StartRestoreJob: string;
```

- *Type:* string

[Write] backup-external:StartRestoreJob.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] backup-external:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] backup-external:UntagResource.

---

##### `UpdateAppliance`<sup>Required</sup> <a name="UpdateAppliance" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.UpdateAppliance"></a>

```typescript
public readonly UpdateAppliance: string;
```

- *Type:* string

[Write] backup-external:UpdateAppliance.

---

##### `UpdateResourceProvider`<sup>Required</sup> <a name="UpdateResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.UpdateResourceProvider"></a>

```typescript
public readonly UpdateResourceProvider: string;
```

- *Type:* string

[Write] backup-external:UpdateResourceProvider.

---

##### `UpdateResourceTarget`<sup>Required</sup> <a name="UpdateResourceTarget" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.UpdateResourceTarget"></a>

```typescript
public readonly UpdateResourceTarget: string;
```

- *Type:* string

[Write] backup-external:UpdateResourceTarget.

---

##### `VerifyNodes`<sup>Required</sup> <a name="VerifyNodes" id="@cdk_utils/iam.backup_external.BackupExternalActions.property.VerifyNodes"></a>

```typescript
public readonly VerifyNodes: string;
```

- *Type:* string

[Write] backup-external:VerifyNodes.

---

### BackupExternalConditions <a name="BackupExternalConditions" id="@cdk_utils/iam.backup_external.BackupExternalConditions"></a>

Condition key constants and builders for backup-external.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.backup_external.BackupExternalConditions.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

new backup_external.BackupExternalConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.backup_external.BackupExternalConditions.requestTag"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.backup_external.BackupExternalConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.backup_external.BackupExternalConditions.resourceTag"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.backup_external.BackupExternalConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.backup_external.BackupExternalConditions.tagKeys"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.backup_external.BackupExternalConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.property.CreateApplianceConditionKeys">CreateApplianceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateAppliance action. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.property.CreateResourceProviderConditionKeys">CreateResourceProviderConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateResourceProvider action. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.backup_external.BackupExternalConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.backup_external.BackupExternalConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.backup_external.BackupExternalConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateApplianceConditionKeys`<sup>Required</sup> <a name="CreateApplianceConditionKeys" id="@cdk_utils/iam.backup_external.BackupExternalConditions.property.CreateApplianceConditionKeys"></a>

```typescript
public readonly CreateApplianceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateAppliance action.

---

##### `CreateResourceProviderConditionKeys`<sup>Required</sup> <a name="CreateResourceProviderConditionKeys" id="@cdk_utils/iam.backup_external.BackupExternalConditions.property.CreateResourceProviderConditionKeys"></a>

```typescript
public readonly CreateResourceProviderConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateResourceProvider action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.backup_external.BackupExternalConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.backup_external.BackupExternalConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### BackupExternalOperations <a name="BackupExternalOperations" id="@cdk_utils/iam.backup_external.BackupExternalOperations"></a>

API operation to required IAM actions mapping for backup-external.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.backup_external.BackupExternalOperations.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

new backup_external.BackupExternalOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.AssociateDisk">AssociateDisk</a></code> | <code>string[]</code> | IAM actions required for the AssociateDisk API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.CreateAppliance">CreateAppliance</a></code> | <code>string[]</code> | IAM actions required for the CreateAppliance API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.CreateResourceProvider">CreateResourceProvider</a></code> | <code>string[]</code> | IAM actions required for the CreateResourceProvider API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteAppliance">DeleteAppliance</a></code> | <code>string[]</code> | IAM actions required for the DeleteAppliance API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteNode">DeleteNode</a></code> | <code>string[]</code> | IAM actions required for the DeleteNode API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteResourceProvider">DeleteResourceProvider</a></code> | <code>string[]</code> | IAM actions required for the DeleteResourceProvider API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteResourceTarget">DeleteResourceTarget</a></code> | <code>string[]</code> | IAM actions required for the DeleteResourceTarget API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListAppliances">ListAppliances</a></code> | <code>string[]</code> | IAM actions required for the ListAppliances API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListDisks">ListDisks</a></code> | <code>string[]</code> | IAM actions required for the ListDisks API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListNodes">ListNodes</a></code> | <code>string[]</code> | IAM actions required for the ListNodes API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListResourceProviders">ListResourceProviders</a></code> | <code>string[]</code> | IAM actions required for the ListResourceProviders API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListResourceTargets">ListResourceTargets</a></code> | <code>string[]</code> | IAM actions required for the ListResourceTargets API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListTags">ListTags</a></code> | <code>string[]</code> | IAM actions required for the ListTags API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetActivationCredentials">opGetActivationCredentials</a></code> | <code>string[]</code> | IAM actions required for the GetActivationCredentials API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetAgentDownload">opGetAgentDownload</a></code> | <code>string[]</code> | IAM actions required for the GetAgentDownload API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetAgentUpgradeSettings">opGetAgentUpgradeSettings</a></code> | <code>string[]</code> | IAM actions required for the GetAgentUpgradeSettings API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetAppliance">opGetAppliance</a></code> | <code>string[]</code> | IAM actions required for the GetAppliance API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetApplianceSizingRecommendation">opGetApplianceSizingRecommendation</a></code> | <code>string[]</code> | IAM actions required for the GetApplianceSizingRecommendation API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetNode">opGetNode</a></code> | <code>string[]</code> | IAM actions required for the GetNode API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetResourceProvider">opGetResourceProvider</a></code> | <code>string[]</code> | IAM actions required for the GetResourceProvider API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetResourceTarget">opGetResourceTarget</a></code> | <code>string[]</code> | IAM actions required for the GetResourceTarget API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.PutAgentUpgradeSettings">PutAgentUpgradeSettings</a></code> | <code>string[]</code> | IAM actions required for the PutAgentUpgradeSettings API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.StartResourceProviderAgentUpgrade">StartResourceProviderAgentUpgrade</a></code> | <code>string[]</code> | IAM actions required for the StartResourceProviderAgentUpgrade API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.StartResourceProviderMigration">StartResourceProviderMigration</a></code> | <code>string[]</code> | IAM actions required for the StartResourceProviderMigration API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.StartResourceProviderSync">StartResourceProviderSync</a></code> | <code>string[]</code> | IAM actions required for the StartResourceProviderSync API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.UpdateAppliance">UpdateAppliance</a></code> | <code>string[]</code> | IAM actions required for the UpdateAppliance API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.UpdateResourceProvider">UpdateResourceProvider</a></code> | <code>string[]</code> | IAM actions required for the UpdateResourceProvider API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.UpdateResourceTarget">UpdateResourceTarget</a></code> | <code>string[]</code> | IAM actions required for the UpdateResourceTarget API call. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalOperations.property.VerifyNodes">VerifyNodes</a></code> | <code>string[]</code> | IAM actions required for the VerifyNodes API call. |

---

##### `AssociateDisk`<sup>Required</sup> <a name="AssociateDisk" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.AssociateDisk"></a>

```typescript
public readonly AssociateDisk: string[];
```

- *Type:* string[]

IAM actions required for the AssociateDisk API call.

---

##### `CreateAppliance`<sup>Required</sup> <a name="CreateAppliance" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.CreateAppliance"></a>

```typescript
public readonly CreateAppliance: string[];
```

- *Type:* string[]

IAM actions required for the CreateAppliance API call.

---

##### `CreateResourceProvider`<sup>Required</sup> <a name="CreateResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.CreateResourceProvider"></a>

```typescript
public readonly CreateResourceProvider: string[];
```

- *Type:* string[]

IAM actions required for the CreateResourceProvider API call.

---

##### `DeleteAppliance`<sup>Required</sup> <a name="DeleteAppliance" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteAppliance"></a>

```typescript
public readonly DeleteAppliance: string[];
```

- *Type:* string[]

IAM actions required for the DeleteAppliance API call.

---

##### `DeleteNode`<sup>Required</sup> <a name="DeleteNode" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteNode"></a>

```typescript
public readonly DeleteNode: string[];
```

- *Type:* string[]

IAM actions required for the DeleteNode API call.

---

##### `DeleteResourceProvider`<sup>Required</sup> <a name="DeleteResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteResourceProvider"></a>

```typescript
public readonly DeleteResourceProvider: string[];
```

- *Type:* string[]

IAM actions required for the DeleteResourceProvider API call.

---

##### `DeleteResourceTarget`<sup>Required</sup> <a name="DeleteResourceTarget" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.DeleteResourceTarget"></a>

```typescript
public readonly DeleteResourceTarget: string[];
```

- *Type:* string[]

IAM actions required for the DeleteResourceTarget API call.

---

##### `ListAppliances`<sup>Required</sup> <a name="ListAppliances" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListAppliances"></a>

```typescript
public readonly ListAppliances: string[];
```

- *Type:* string[]

IAM actions required for the ListAppliances API call.

---

##### `ListDisks`<sup>Required</sup> <a name="ListDisks" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListDisks"></a>

```typescript
public readonly ListDisks: string[];
```

- *Type:* string[]

IAM actions required for the ListDisks API call.

---

##### `ListNodes`<sup>Required</sup> <a name="ListNodes" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListNodes"></a>

```typescript
public readonly ListNodes: string[];
```

- *Type:* string[]

IAM actions required for the ListNodes API call.

---

##### `ListResourceProviders`<sup>Required</sup> <a name="ListResourceProviders" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListResourceProviders"></a>

```typescript
public readonly ListResourceProviders: string[];
```

- *Type:* string[]

IAM actions required for the ListResourceProviders API call.

---

##### `ListResourceTargets`<sup>Required</sup> <a name="ListResourceTargets" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListResourceTargets"></a>

```typescript
public readonly ListResourceTargets: string[];
```

- *Type:* string[]

IAM actions required for the ListResourceTargets API call.

---

##### `ListTags`<sup>Required</sup> <a name="ListTags" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.ListTags"></a>

```typescript
public readonly ListTags: string[];
```

- *Type:* string[]

IAM actions required for the ListTags API call.

---

##### `opGetActivationCredentials`<sup>Required</sup> <a name="opGetActivationCredentials" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetActivationCredentials"></a>

```typescript
public readonly opGetActivationCredentials: string[];
```

- *Type:* string[]

IAM actions required for the GetActivationCredentials API call.

---

##### `opGetAgentDownload`<sup>Required</sup> <a name="opGetAgentDownload" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetAgentDownload"></a>

```typescript
public readonly opGetAgentDownload: string[];
```

- *Type:* string[]

IAM actions required for the GetAgentDownload API call.

---

##### `opGetAgentUpgradeSettings`<sup>Required</sup> <a name="opGetAgentUpgradeSettings" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetAgentUpgradeSettings"></a>

```typescript
public readonly opGetAgentUpgradeSettings: string[];
```

- *Type:* string[]

IAM actions required for the GetAgentUpgradeSettings API call.

---

##### `opGetAppliance`<sup>Required</sup> <a name="opGetAppliance" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetAppliance"></a>

```typescript
public readonly opGetAppliance: string[];
```

- *Type:* string[]

IAM actions required for the GetAppliance API call.

---

##### `opGetApplianceSizingRecommendation`<sup>Required</sup> <a name="opGetApplianceSizingRecommendation" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetApplianceSizingRecommendation"></a>

```typescript
public readonly opGetApplianceSizingRecommendation: string[];
```

- *Type:* string[]

IAM actions required for the GetApplianceSizingRecommendation API call.

---

##### `opGetNode`<sup>Required</sup> <a name="opGetNode" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetNode"></a>

```typescript
public readonly opGetNode: string[];
```

- *Type:* string[]

IAM actions required for the GetNode API call.

---

##### `opGetResourceProvider`<sup>Required</sup> <a name="opGetResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetResourceProvider"></a>

```typescript
public readonly opGetResourceProvider: string[];
```

- *Type:* string[]

IAM actions required for the GetResourceProvider API call.

---

##### `opGetResourceTarget`<sup>Required</sup> <a name="opGetResourceTarget" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.opGetResourceTarget"></a>

```typescript
public readonly opGetResourceTarget: string[];
```

- *Type:* string[]

IAM actions required for the GetResourceTarget API call.

---

##### `PutAgentUpgradeSettings`<sup>Required</sup> <a name="PutAgentUpgradeSettings" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.PutAgentUpgradeSettings"></a>

```typescript
public readonly PutAgentUpgradeSettings: string[];
```

- *Type:* string[]

IAM actions required for the PutAgentUpgradeSettings API call.

---

##### `StartResourceProviderAgentUpgrade`<sup>Required</sup> <a name="StartResourceProviderAgentUpgrade" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.StartResourceProviderAgentUpgrade"></a>

```typescript
public readonly StartResourceProviderAgentUpgrade: string[];
```

- *Type:* string[]

IAM actions required for the StartResourceProviderAgentUpgrade API call.

---

##### `StartResourceProviderMigration`<sup>Required</sup> <a name="StartResourceProviderMigration" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.StartResourceProviderMigration"></a>

```typescript
public readonly StartResourceProviderMigration: string[];
```

- *Type:* string[]

IAM actions required for the StartResourceProviderMigration API call.

---

##### `StartResourceProviderSync`<sup>Required</sup> <a name="StartResourceProviderSync" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.StartResourceProviderSync"></a>

```typescript
public readonly StartResourceProviderSync: string[];
```

- *Type:* string[]

IAM actions required for the StartResourceProviderSync API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateAppliance`<sup>Required</sup> <a name="UpdateAppliance" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.UpdateAppliance"></a>

```typescript
public readonly UpdateAppliance: string[];
```

- *Type:* string[]

IAM actions required for the UpdateAppliance API call.

---

##### `UpdateResourceProvider`<sup>Required</sup> <a name="UpdateResourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.UpdateResourceProvider"></a>

```typescript
public readonly UpdateResourceProvider: string[];
```

- *Type:* string[]

IAM actions required for the UpdateResourceProvider API call.

---

##### `UpdateResourceTarget`<sup>Required</sup> <a name="UpdateResourceTarget" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.UpdateResourceTarget"></a>

```typescript
public readonly UpdateResourceTarget: string[];
```

- *Type:* string[]

IAM actions required for the UpdateResourceTarget API call.

---

##### `VerifyNodes`<sup>Required</sup> <a name="VerifyNodes" id="@cdk_utils/iam.backup_external.BackupExternalOperations.property.VerifyNodes"></a>

```typescript
public readonly VerifyNodes: string[];
```

- *Type:* string[]

IAM actions required for the VerifyNodes API call.

---

### BackupExternalResources <a name="BackupExternalResources" id="@cdk_utils/iam.backup_external.BackupExternalResources"></a>

ARN builders, validators, and parsers for backup-external resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.backup_external.BackupExternalResources.Initializer"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

new backup_external.BackupExternalResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.appliance">appliance</a></code> | Builds an ARN for the Appliance resource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.applianceNode">applianceNode</a></code> | Builds an ARN for the ApplianceNode resource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.isValidApplianceArn">isValidApplianceArn</a></code> | Validates whether a string is a valid ARN for the Appliance resource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.isValidApplianceNodeArn">isValidApplianceNodeArn</a></code> | Validates whether a string is a valid ARN for the ApplianceNode resource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.isValidResourceProviderArn">isValidResourceProviderArn</a></code> | Validates whether a string is a valid ARN for the ResourceProvider resource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.isValidResourceTargetArn">isValidResourceTargetArn</a></code> | Validates whether a string is a valid ARN for the ResourceTarget resource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.parseApplianceArn">parseApplianceArn</a></code> | Parses a Appliance ARN into its components. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.parseApplianceNodeArn">parseApplianceNodeArn</a></code> | Parses a ApplianceNode ARN into its components. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.parseResourceProviderArn">parseResourceProviderArn</a></code> | Parses a ResourceProvider ARN into its components. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.parseResourceTargetArn">parseResourceTargetArn</a></code> | Parses a ResourceTarget ARN into its components. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.resourceProvider">resourceProvider</a></code> | Builds an ARN for the ResourceProvider resource. |
| <code><a href="#@cdk_utils/iam.backup_external.BackupExternalResources.resourceTarget">resourceTarget</a></code> | Builds an ARN for the ResourceTarget resource. |

---

##### `appliance` <a name="appliance" id="@cdk_utils/iam.backup_external.BackupExternalResources.appliance"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.appliance(props: BackupExternalApplianceArnProps)
```

Builds an ARN for the Appliance resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.backup_external.BackupExternalResources.appliance.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceArnProps">BackupExternalApplianceArnProps</a>

---

##### `applianceNode` <a name="applianceNode" id="@cdk_utils/iam.backup_external.BackupExternalResources.applianceNode"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.applianceNode(props: BackupExternalApplianceNodeArnProps)
```

Builds an ARN for the ApplianceNode resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.backup_external.BackupExternalResources.applianceNode.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.backup_external.BackupExternalApplianceNodeArnProps">BackupExternalApplianceNodeArnProps</a>

---

##### `isValidApplianceArn` <a name="isValidApplianceArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidApplianceArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.isValidApplianceArn(arn: string)
```

Validates whether a string is a valid ARN for the Appliance resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidApplianceArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidApplianceNodeArn` <a name="isValidApplianceNodeArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidApplianceNodeArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.isValidApplianceNodeArn(arn: string)
```

Validates whether a string is a valid ARN for the ApplianceNode resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidApplianceNodeArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidResourceProviderArn` <a name="isValidResourceProviderArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidResourceProviderArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.isValidResourceProviderArn(arn: string)
```

Validates whether a string is a valid ARN for the ResourceProvider resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidResourceProviderArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidResourceTargetArn` <a name="isValidResourceTargetArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidResourceTargetArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.isValidResourceTargetArn(arn: string)
```

Validates whether a string is a valid ARN for the ResourceTarget resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.isValidResourceTargetArn.parameter.arn"></a>

- *Type:* string

---

##### `parseApplianceArn` <a name="parseApplianceArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseApplianceArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.parseApplianceArn(arn: string)
```

Parses a Appliance ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseApplianceArn.parameter.arn"></a>

- *Type:* string

---

##### `parseApplianceNodeArn` <a name="parseApplianceNodeArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseApplianceNodeArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.parseApplianceNodeArn(arn: string)
```

Parses a ApplianceNode ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseApplianceNodeArn.parameter.arn"></a>

- *Type:* string

---

##### `parseResourceProviderArn` <a name="parseResourceProviderArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseResourceProviderArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.parseResourceProviderArn(arn: string)
```

Parses a ResourceProvider ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseResourceProviderArn.parameter.arn"></a>

- *Type:* string

---

##### `parseResourceTargetArn` <a name="parseResourceTargetArn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseResourceTargetArn"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.parseResourceTargetArn(arn: string)
```

Parses a ResourceTarget ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.backup_external.BackupExternalResources.parseResourceTargetArn.parameter.arn"></a>

- *Type:* string

---

##### `resourceProvider` <a name="resourceProvider" id="@cdk_utils/iam.backup_external.BackupExternalResources.resourceProvider"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.resourceProvider(props: BackupExternalResourceProviderArnProps)
```

Builds an ARN for the ResourceProvider resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.backup_external.BackupExternalResources.resourceProvider.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.backup_external.BackupExternalResourceProviderArnProps">BackupExternalResourceProviderArnProps</a>

---

##### `resourceTarget` <a name="resourceTarget" id="@cdk_utils/iam.backup_external.BackupExternalResources.resourceTarget"></a>

```typescript
import { backup_external } from '@cdk_utils/iam'

backup_external.BackupExternalResources.resourceTarget(props: BackupExternalResourceTargetArnProps)
```

Builds an ARN for the ResourceTarget resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.backup_external.BackupExternalResources.resourceTarget.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.backup_external.BackupExternalResourceTargetArnProps">BackupExternalResourceTargetArnProps</a>

---




