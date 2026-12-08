# `cloudextensions` Submodule <a name="`cloudextensions` Submodule" id="@cdk_utils/iam.cloudextensions"></a>


## Structs <a name="Structs" id="Structs"></a>

### CloudextensionsExtensionArnComponents <a name="CloudextensionsExtensionArnComponents" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents"></a>

Parsed components of a extension ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

const cloudextensionsExtensionArnComponents: cloudextensions.CloudextensionsExtensionArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.extensionId">extensionId</a></code> | <code>string</code> | The ExtensionId component. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.extensionId"></a>

```typescript
public readonly extensionId: string;
```

- *Type:* string

The ExtensionId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### CloudextensionsExtensionArnProps <a name="CloudextensionsExtensionArnProps" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps"></a>

Properties for building a extension ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

const cloudextensionsExtensionArnProps: cloudextensions.CloudextensionsExtensionArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.extensionId">extensionId</a></code> | <code>string</code> | The ExtensionId component of the ARN. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `extensionId`<sup>Required</sup> <a name="extensionId" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.extensionId"></a>

```typescript
public readonly extensionId: string;
```

- *Type:* string

The ExtensionId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### CloudextensionsProfileArnComponents <a name="CloudextensionsProfileArnComponents" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents"></a>

Parsed components of a profile ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

const cloudextensionsProfileArnComponents: cloudextensions.CloudextensionsProfileArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.profileId">profileId</a></code> | <code>string</code> | The ProfileId component. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.profileId"></a>

```typescript
public readonly profileId: string;
```

- *Type:* string

The ProfileId component.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### CloudextensionsProfileArnProps <a name="CloudextensionsProfileArnProps" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps"></a>

Properties for building a profile ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

const cloudextensionsProfileArnProps: cloudextensions.CloudextensionsProfileArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.profileId">profileId</a></code> | <code>string</code> | The ProfileId component of the ARN. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.profileId"></a>

```typescript
public readonly profileId: string;
```

- *Type:* string

The ProfileId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### CloudextensionsProfileentryArnComponents <a name="CloudextensionsProfileentryArnComponents" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents"></a>

Parsed components of a profileentry ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

const cloudextensionsProfileentryArnComponents: cloudextensions.CloudextensionsProfileentryArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.profileEntryId">profileEntryId</a></code> | <code>string</code> | The ProfileEntryId component. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.profileId">profileId</a></code> | <code>string</code> | The ProfileId component. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `profileEntryId`<sup>Required</sup> <a name="profileEntryId" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.profileEntryId"></a>

```typescript
public readonly profileEntryId: string;
```

- *Type:* string

The ProfileEntryId component.

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.profileId"></a>

```typescript
public readonly profileId: string;
```

- *Type:* string

The ProfileId component.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### CloudextensionsProfileentryArnProps <a name="CloudextensionsProfileentryArnProps" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps"></a>

Properties for building a profileentry ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

const cloudextensionsProfileentryArnProps: cloudextensions.CloudextensionsProfileentryArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.profileEntryId">profileEntryId</a></code> | <code>string</code> | The ProfileEntryId component of the ARN. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.profileId">profileId</a></code> | <code>string</code> | The ProfileId component of the ARN. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `profileEntryId`<sup>Required</sup> <a name="profileEntryId" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.profileEntryId"></a>

```typescript
public readonly profileEntryId: string;
```

- *Type:* string

The ProfileEntryId component of the ARN.

---

##### `profileId`<sup>Required</sup> <a name="profileId" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.profileId"></a>

```typescript
public readonly profileId: string;
```

- *Type:* string

The ProfileId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### CloudextensionsActions <a name="CloudextensionsActions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions"></a>

IAM action constants for the cloudextensions service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

new cloudextensions.CloudextensionsActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.actionGetExtension">actionGetExtension</a></code> | <code>string</code> | [Read] cloudextensions:GetExtension. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.actionGetProfile">actionGetProfile</a></code> | <code>string</code> | [Read] cloudextensions:GetProfile. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.actionGetProfileEntry">actionGetProfileEntry</a></code> | <code>string</code> | [Read] cloudextensions:GetProfileEntry. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.CreateProfile">CreateProfile</a></code> | <code>string</code> | [Write] cloudextensions:CreateProfile. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.CreateProfileEntry">CreateProfileEntry</a></code> | <code>string</code> | [Write] cloudextensions:CreateProfileEntry. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.DeleteProfile">DeleteProfile</a></code> | <code>string</code> | [Write] cloudextensions:DeleteProfile. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.DeleteProfileEntry">DeleteProfileEntry</a></code> | <code>string</code> | [Write] cloudextensions:DeleteProfileEntry. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListExtensions">ListExtensions</a></code> | <code>string</code> | [List] cloudextensions:ListExtensions. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListExtensionVersions">ListExtensionVersions</a></code> | <code>string</code> | [List] cloudextensions:ListExtensionVersions. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListProfileEntries">ListProfileEntries</a></code> | <code>string</code> | [List] cloudextensions:ListProfileEntries. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListProfiles">ListProfiles</a></code> | <code>string</code> | [List] cloudextensions:ListProfiles. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] cloudextensions:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.SyncState">SyncState</a></code> | <code>string</code> | [Write] cloudextensions:SyncState. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] cloudextensions:TagResource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] cloudextensions:UntagResource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.UpdateProfile">UpdateProfile</a></code> | <code>string</code> | [Write] cloudextensions:UpdateProfile. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.UpdateProfileEntry">UpdateProfileEntry</a></code> | <code>string</code> | [Write] cloudextensions:UpdateProfileEntry. |

---

##### `actionGetExtension`<sup>Required</sup> <a name="actionGetExtension" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.actionGetExtension"></a>

```typescript
public readonly actionGetExtension: string;
```

- *Type:* string

[Read] cloudextensions:GetExtension.

---

##### `actionGetProfile`<sup>Required</sup> <a name="actionGetProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.actionGetProfile"></a>

```typescript
public readonly actionGetProfile: string;
```

- *Type:* string

[Read] cloudextensions:GetProfile.

---

##### `actionGetProfileEntry`<sup>Required</sup> <a name="actionGetProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.actionGetProfileEntry"></a>

```typescript
public readonly actionGetProfileEntry: string;
```

- *Type:* string

[Read] cloudextensions:GetProfileEntry.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `CreateProfile`<sup>Required</sup> <a name="CreateProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.CreateProfile"></a>

```typescript
public readonly CreateProfile: string;
```

- *Type:* string

[Write] cloudextensions:CreateProfile.

---

##### `CreateProfileEntry`<sup>Required</sup> <a name="CreateProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.CreateProfileEntry"></a>

```typescript
public readonly CreateProfileEntry: string;
```

- *Type:* string

[Write] cloudextensions:CreateProfileEntry.

---

##### `DeleteProfile`<sup>Required</sup> <a name="DeleteProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.DeleteProfile"></a>

```typescript
public readonly DeleteProfile: string;
```

- *Type:* string

[Write] cloudextensions:DeleteProfile.

---

##### `DeleteProfileEntry`<sup>Required</sup> <a name="DeleteProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.DeleteProfileEntry"></a>

```typescript
public readonly DeleteProfileEntry: string;
```

- *Type:* string

[Write] cloudextensions:DeleteProfileEntry.

---

##### `ListExtensions`<sup>Required</sup> <a name="ListExtensions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListExtensions"></a>

```typescript
public readonly ListExtensions: string;
```

- *Type:* string

[List] cloudextensions:ListExtensions.

---

##### `ListExtensionVersions`<sup>Required</sup> <a name="ListExtensionVersions" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListExtensionVersions"></a>

```typescript
public readonly ListExtensionVersions: string;
```

- *Type:* string

[List] cloudextensions:ListExtensionVersions.

---

##### `ListProfileEntries`<sup>Required</sup> <a name="ListProfileEntries" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListProfileEntries"></a>

```typescript
public readonly ListProfileEntries: string;
```

- *Type:* string

[List] cloudextensions:ListProfileEntries.

---

##### `ListProfiles`<sup>Required</sup> <a name="ListProfiles" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListProfiles"></a>

```typescript
public readonly ListProfiles: string;
```

- *Type:* string

[List] cloudextensions:ListProfiles.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] cloudextensions:ListTagsForResource.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `SyncState`<sup>Required</sup> <a name="SyncState" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.SyncState"></a>

```typescript
public readonly SyncState: string;
```

- *Type:* string

[Write] cloudextensions:SyncState.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] cloudextensions:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] cloudextensions:UntagResource.

---

##### `UpdateProfile`<sup>Required</sup> <a name="UpdateProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.UpdateProfile"></a>

```typescript
public readonly UpdateProfile: string;
```

- *Type:* string

[Write] cloudextensions:UpdateProfile.

---

##### `UpdateProfileEntry`<sup>Required</sup> <a name="UpdateProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsActions.property.UpdateProfileEntry"></a>

```typescript
public readonly UpdateProfileEntry: string;
```

- *Type:* string

[Write] cloudextensions:UpdateProfileEntry.

---

### CloudextensionsConditions <a name="CloudextensionsConditions" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions"></a>

Condition key constants and builders for cloudextensions.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

new cloudextensions.CloudextensionsConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.requestTag"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.resourceTag"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.tagKeys"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.CreateProfileConditionKeys">CreateProfileConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateProfile action. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.CreateProfileEntryConditionKeys">CreateProfileEntryConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateProfileEntry action. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateProfileConditionKeys`<sup>Required</sup> <a name="CreateProfileConditionKeys" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.CreateProfileConditionKeys"></a>

```typescript
public readonly CreateProfileConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateProfile action.

---

##### `CreateProfileEntryConditionKeys`<sup>Required</sup> <a name="CreateProfileEntryConditionKeys" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.CreateProfileEntryConditionKeys"></a>

```typescript
public readonly CreateProfileEntryConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateProfileEntry action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.cloudextensions.CloudextensionsConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### CloudextensionsOperations <a name="CloudextensionsOperations" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations"></a>

API operation to required IAM actions mapping for cloudextensions.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

new cloudextensions.CloudextensionsOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.CreateProfile">CreateProfile</a></code> | <code>string[]</code> | IAM actions required for the CreateProfile API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.CreateProfileEntry">CreateProfileEntry</a></code> | <code>string[]</code> | IAM actions required for the CreateProfileEntry API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.DeleteProfile">DeleteProfile</a></code> | <code>string[]</code> | IAM actions required for the DeleteProfile API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.DeleteProfileEntry">DeleteProfileEntry</a></code> | <code>string[]</code> | IAM actions required for the DeleteProfileEntry API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListExtensions">ListExtensions</a></code> | <code>string[]</code> | IAM actions required for the ListExtensions API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListExtensionVersions">ListExtensionVersions</a></code> | <code>string[]</code> | IAM actions required for the ListExtensionVersions API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListProfileEntries">ListProfileEntries</a></code> | <code>string[]</code> | IAM actions required for the ListProfileEntries API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListProfiles">ListProfiles</a></code> | <code>string[]</code> | IAM actions required for the ListProfiles API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.opGetExtension">opGetExtension</a></code> | <code>string[]</code> | IAM actions required for the GetExtension API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.opGetProfile">opGetProfile</a></code> | <code>string[]</code> | IAM actions required for the GetProfile API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.opGetProfileEntry">opGetProfileEntry</a></code> | <code>string[]</code> | IAM actions required for the GetProfileEntry API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.UpdateProfile">UpdateProfile</a></code> | <code>string[]</code> | IAM actions required for the UpdateProfile API call. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.UpdateProfileEntry">UpdateProfileEntry</a></code> | <code>string[]</code> | IAM actions required for the UpdateProfileEntry API call. |

---

##### `CreateProfile`<sup>Required</sup> <a name="CreateProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.CreateProfile"></a>

```typescript
public readonly CreateProfile: string[];
```

- *Type:* string[]

IAM actions required for the CreateProfile API call.

---

##### `CreateProfileEntry`<sup>Required</sup> <a name="CreateProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.CreateProfileEntry"></a>

```typescript
public readonly CreateProfileEntry: string[];
```

- *Type:* string[]

IAM actions required for the CreateProfileEntry API call.

---

##### `DeleteProfile`<sup>Required</sup> <a name="DeleteProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.DeleteProfile"></a>

```typescript
public readonly DeleteProfile: string[];
```

- *Type:* string[]

IAM actions required for the DeleteProfile API call.

---

##### `DeleteProfileEntry`<sup>Required</sup> <a name="DeleteProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.DeleteProfileEntry"></a>

```typescript
public readonly DeleteProfileEntry: string[];
```

- *Type:* string[]

IAM actions required for the DeleteProfileEntry API call.

---

##### `ListExtensions`<sup>Required</sup> <a name="ListExtensions" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListExtensions"></a>

```typescript
public readonly ListExtensions: string[];
```

- *Type:* string[]

IAM actions required for the ListExtensions API call.

---

##### `ListExtensionVersions`<sup>Required</sup> <a name="ListExtensionVersions" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListExtensionVersions"></a>

```typescript
public readonly ListExtensionVersions: string[];
```

- *Type:* string[]

IAM actions required for the ListExtensionVersions API call.

---

##### `ListProfileEntries`<sup>Required</sup> <a name="ListProfileEntries" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListProfileEntries"></a>

```typescript
public readonly ListProfileEntries: string[];
```

- *Type:* string[]

IAM actions required for the ListProfileEntries API call.

---

##### `ListProfiles`<sup>Required</sup> <a name="ListProfiles" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListProfiles"></a>

```typescript
public readonly ListProfiles: string[];
```

- *Type:* string[]

IAM actions required for the ListProfiles API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `opGetExtension`<sup>Required</sup> <a name="opGetExtension" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.opGetExtension"></a>

```typescript
public readonly opGetExtension: string[];
```

- *Type:* string[]

IAM actions required for the GetExtension API call.

---

##### `opGetProfile`<sup>Required</sup> <a name="opGetProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.opGetProfile"></a>

```typescript
public readonly opGetProfile: string[];
```

- *Type:* string[]

IAM actions required for the GetProfile API call.

---

##### `opGetProfileEntry`<sup>Required</sup> <a name="opGetProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.opGetProfileEntry"></a>

```typescript
public readonly opGetProfileEntry: string[];
```

- *Type:* string[]

IAM actions required for the GetProfileEntry API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateProfile`<sup>Required</sup> <a name="UpdateProfile" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.UpdateProfile"></a>

```typescript
public readonly UpdateProfile: string[];
```

- *Type:* string[]

IAM actions required for the UpdateProfile API call.

---

##### `UpdateProfileEntry`<sup>Required</sup> <a name="UpdateProfileEntry" id="@cdk_utils/iam.cloudextensions.CloudextensionsOperations.property.UpdateProfileEntry"></a>

```typescript
public readonly UpdateProfileEntry: string[];
```

- *Type:* string[]

IAM actions required for the UpdateProfileEntry API call.

---

### CloudextensionsResources <a name="CloudextensionsResources" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources"></a>

ARN builders, validators, and parsers for cloudextensions resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.Initializer"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

new cloudextensions.CloudextensionsResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.extension">extension</a></code> | Builds an ARN for the extension resource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidExtensionArn">isValidExtensionArn</a></code> | Validates whether a string is a valid ARN for the extension resource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidProfileArn">isValidProfileArn</a></code> | Validates whether a string is a valid ARN for the profile resource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidProfileentryArn">isValidProfileentryArn</a></code> | Validates whether a string is a valid ARN for the profileentry resource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseExtensionArn">parseExtensionArn</a></code> | Parses a extension ARN into its components. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseProfileArn">parseProfileArn</a></code> | Parses a profile ARN into its components. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseProfileentryArn">parseProfileentryArn</a></code> | Parses a profileentry ARN into its components. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.profile">profile</a></code> | Builds an ARN for the profile resource. |
| <code><a href="#@cdk_utils/iam.cloudextensions.CloudextensionsResources.profileentry">profileentry</a></code> | Builds an ARN for the profileentry resource. |

---

##### `extension` <a name="extension" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.extension"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.extension(props: CloudextensionsExtensionArnProps)
```

Builds an ARN for the extension resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.extension.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.cloudextensions.CloudextensionsExtensionArnProps">CloudextensionsExtensionArnProps</a>

---

##### `isValidExtensionArn` <a name="isValidExtensionArn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidExtensionArn"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.isValidExtensionArn(arn: string)
```

Validates whether a string is a valid ARN for the extension resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidExtensionArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidProfileArn` <a name="isValidProfileArn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidProfileArn"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.isValidProfileArn(arn: string)
```

Validates whether a string is a valid ARN for the profile resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidProfileArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidProfileentryArn` <a name="isValidProfileentryArn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidProfileentryArn"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.isValidProfileentryArn(arn: string)
```

Validates whether a string is a valid ARN for the profileentry resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.isValidProfileentryArn.parameter.arn"></a>

- *Type:* string

---

##### `parseExtensionArn` <a name="parseExtensionArn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseExtensionArn"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.parseExtensionArn(arn: string)
```

Parses a extension ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseExtensionArn.parameter.arn"></a>

- *Type:* string

---

##### `parseProfileArn` <a name="parseProfileArn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseProfileArn"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.parseProfileArn(arn: string)
```

Parses a profile ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseProfileArn.parameter.arn"></a>

- *Type:* string

---

##### `parseProfileentryArn` <a name="parseProfileentryArn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseProfileentryArn"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.parseProfileentryArn(arn: string)
```

Parses a profileentry ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.parseProfileentryArn.parameter.arn"></a>

- *Type:* string

---

##### `profile` <a name="profile" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.profile"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.profile(props: CloudextensionsProfileArnProps)
```

Builds an ARN for the profile resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.profile.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileArnProps">CloudextensionsProfileArnProps</a>

---

##### `profileentry` <a name="profileentry" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.profileentry"></a>

```typescript
import { cloudextensions } from '@cdk_utils/iam'

cloudextensions.CloudextensionsResources.profileentry(props: CloudextensionsProfileentryArnProps)
```

Builds an ARN for the profileentry resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.cloudextensions.CloudextensionsResources.profileentry.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.cloudextensions.CloudextensionsProfileentryArnProps">CloudextensionsProfileentryArnProps</a>

---




