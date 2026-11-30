# `credentialbroker` Submodule <a name="`credentialbroker` Submodule" id="@cdk_utils/iam.credentialbroker"></a>


## Structs <a name="Structs" id="Structs"></a>

### CredentialbrokerCredentialproviderArnComponents <a name="CredentialbrokerCredentialproviderArnComponents" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents"></a>

Parsed components of a credentialprovider ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

const credentialbrokerCredentialproviderArnComponents: credentialbroker.CredentialbrokerCredentialproviderArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.credentialProviderId">credentialProviderId</a></code> | <code>string</code> | The CredentialProviderId component. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.credentialProviderPoolId">credentialProviderPoolId</a></code> | <code>string</code> | The CredentialProviderPoolId component. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `credentialProviderId`<sup>Required</sup> <a name="credentialProviderId" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.credentialProviderId"></a>

```typescript
public readonly credentialProviderId: string;
```

- *Type:* string

The CredentialProviderId component.

---

##### `credentialProviderPoolId`<sup>Required</sup> <a name="credentialProviderPoolId" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.credentialProviderPoolId"></a>

```typescript
public readonly credentialProviderPoolId: string;
```

- *Type:* string

The CredentialProviderPoolId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### CredentialbrokerCredentialproviderArnProps <a name="CredentialbrokerCredentialproviderArnProps" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps"></a>

Properties for building a credentialprovider ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

const credentialbrokerCredentialproviderArnProps: credentialbroker.CredentialbrokerCredentialproviderArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.credentialProviderId">credentialProviderId</a></code> | <code>string</code> | The CredentialProviderId component of the ARN. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.credentialProviderPoolId">credentialProviderPoolId</a></code> | <code>string</code> | The CredentialProviderPoolId component of the ARN. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `credentialProviderId`<sup>Required</sup> <a name="credentialProviderId" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.credentialProviderId"></a>

```typescript
public readonly credentialProviderId: string;
```

- *Type:* string

The CredentialProviderId component of the ARN.

---

##### `credentialProviderPoolId`<sup>Required</sup> <a name="credentialProviderPoolId" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.credentialProviderPoolId"></a>

```typescript
public readonly credentialProviderPoolId: string;
```

- *Type:* string

The CredentialProviderPoolId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### CredentialbrokerCredentialproviderpoolArnComponents <a name="CredentialbrokerCredentialproviderpoolArnComponents" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents"></a>

Parsed components of a credentialproviderpool ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

const credentialbrokerCredentialproviderpoolArnComponents: credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.credentialProviderPoolId">credentialProviderPoolId</a></code> | <code>string</code> | The CredentialProviderPoolId component. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `credentialProviderPoolId`<sup>Required</sup> <a name="credentialProviderPoolId" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.credentialProviderPoolId"></a>

```typescript
public readonly credentialProviderPoolId: string;
```

- *Type:* string

The CredentialProviderPoolId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### CredentialbrokerCredentialproviderpoolArnProps <a name="CredentialbrokerCredentialproviderpoolArnProps" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps"></a>

Properties for building a credentialproviderpool ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

const credentialbrokerCredentialproviderpoolArnProps: credentialbroker.CredentialbrokerCredentialproviderpoolArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.credentialProviderPoolId">credentialProviderPoolId</a></code> | <code>string</code> | The CredentialProviderPoolId component of the ARN. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `credentialProviderPoolId`<sup>Required</sup> <a name="credentialProviderPoolId" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.credentialProviderPoolId"></a>

```typescript
public readonly credentialProviderPoolId: string;
```

- *Type:* string

The CredentialProviderPoolId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### CredentialbrokerActions <a name="CredentialbrokerActions" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions"></a>

IAM action constants for the credentialbroker service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

new credentialbroker.CredentialbrokerActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetApiKey">actionGetApiKey</a></code> | <code>string</code> | [Read] credentialbroker:GetApiKey. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetCredentialProvider">actionGetCredentialProvider</a></code> | <code>string</code> | [Read] credentialbroker:GetCredentialProvider. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetCredentialProviderPool">actionGetCredentialProviderPool</a></code> | <code>string</code> | [Read] credentialbroker:GetCredentialProviderPool. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetOAuthToken">actionGetOAuthToken</a></code> | <code>string</code> | [Write] credentialbroker:GetOAuthToken. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.Authorize">Authorize</a></code> | <code>string</code> | [Write] credentialbroker:Authorize. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.Callback">Callback</a></code> | <code>string</code> | [Write] credentialbroker:Callback. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.CompleteOAuthSessionBinding">CompleteOAuthSessionBinding</a></code> | <code>string</code> | [Write] credentialbroker:CompleteOAuthSessionBinding. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.CreateCredentialProvider">CreateCredentialProvider</a></code> | <code>string</code> | [Write] credentialbroker:CreateCredentialProvider. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.CreateCredentialProviderPool">CreateCredentialProviderPool</a></code> | <code>string</code> | [Write] credentialbroker:CreateCredentialProviderPool. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.DeleteCredentialProvider">DeleteCredentialProvider</a></code> | <code>string</code> | [Write] credentialbroker:DeleteCredentialProvider. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.DeleteCredentialProviderPool">DeleteCredentialProviderPool</a></code> | <code>string</code> | [Write] credentialbroker:DeleteCredentialProviderPool. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.ListCredentialProviderPools">ListCredentialProviderPools</a></code> | <code>string</code> | [List] credentialbroker:ListCredentialProviderPools. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.ListCredentialProviders">ListCredentialProviders</a></code> | <code>string</code> | [List] credentialbroker:ListCredentialProviders. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] credentialbroker:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.StartOAuthSession">StartOAuthSession</a></code> | <code>string</code> | [Write] credentialbroker:StartOAuthSession. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] credentialbroker:TagResource. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] credentialbroker:UntagResource. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.UpdateCredentialProvider">UpdateCredentialProvider</a></code> | <code>string</code> | [Write] credentialbroker:UpdateCredentialProvider. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.UpdateCredentialProviderPool">UpdateCredentialProviderPool</a></code> | <code>string</code> | [Write] credentialbroker:UpdateCredentialProviderPool. |

---

##### `actionGetApiKey`<sup>Required</sup> <a name="actionGetApiKey" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetApiKey"></a>

```typescript
public readonly actionGetApiKey: string;
```

- *Type:* string

[Read] credentialbroker:GetApiKey.

---

##### `actionGetCredentialProvider`<sup>Required</sup> <a name="actionGetCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetCredentialProvider"></a>

```typescript
public readonly actionGetCredentialProvider: string;
```

- *Type:* string

[Read] credentialbroker:GetCredentialProvider.

---

##### `actionGetCredentialProviderPool`<sup>Required</sup> <a name="actionGetCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetCredentialProviderPool"></a>

```typescript
public readonly actionGetCredentialProviderPool: string;
```

- *Type:* string

[Read] credentialbroker:GetCredentialProviderPool.

---

##### `actionGetOAuthToken`<sup>Required</sup> <a name="actionGetOAuthToken" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.actionGetOAuthToken"></a>

```typescript
public readonly actionGetOAuthToken: string;
```

- *Type:* string

[Write] credentialbroker:GetOAuthToken.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `Authorize`<sup>Required</sup> <a name="Authorize" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.Authorize"></a>

```typescript
public readonly Authorize: string;
```

- *Type:* string

[Write] credentialbroker:Authorize.

---

##### `Callback`<sup>Required</sup> <a name="Callback" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.Callback"></a>

```typescript
public readonly Callback: string;
```

- *Type:* string

[Write] credentialbroker:Callback.

---

##### `CompleteOAuthSessionBinding`<sup>Required</sup> <a name="CompleteOAuthSessionBinding" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.CompleteOAuthSessionBinding"></a>

```typescript
public readonly CompleteOAuthSessionBinding: string;
```

- *Type:* string

[Write] credentialbroker:CompleteOAuthSessionBinding.

---

##### `CreateCredentialProvider`<sup>Required</sup> <a name="CreateCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.CreateCredentialProvider"></a>

```typescript
public readonly CreateCredentialProvider: string;
```

- *Type:* string

[Write] credentialbroker:CreateCredentialProvider.

---

##### `CreateCredentialProviderPool`<sup>Required</sup> <a name="CreateCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.CreateCredentialProviderPool"></a>

```typescript
public readonly CreateCredentialProviderPool: string;
```

- *Type:* string

[Write] credentialbroker:CreateCredentialProviderPool.

---

##### `DeleteCredentialProvider`<sup>Required</sup> <a name="DeleteCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.DeleteCredentialProvider"></a>

```typescript
public readonly DeleteCredentialProvider: string;
```

- *Type:* string

[Write] credentialbroker:DeleteCredentialProvider.

---

##### `DeleteCredentialProviderPool`<sup>Required</sup> <a name="DeleteCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.DeleteCredentialProviderPool"></a>

```typescript
public readonly DeleteCredentialProviderPool: string;
```

- *Type:* string

[Write] credentialbroker:DeleteCredentialProviderPool.

---

##### `ListCredentialProviderPools`<sup>Required</sup> <a name="ListCredentialProviderPools" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.ListCredentialProviderPools"></a>

```typescript
public readonly ListCredentialProviderPools: string;
```

- *Type:* string

[List] credentialbroker:ListCredentialProviderPools.

---

##### `ListCredentialProviders`<sup>Required</sup> <a name="ListCredentialProviders" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.ListCredentialProviders"></a>

```typescript
public readonly ListCredentialProviders: string;
```

- *Type:* string

[List] credentialbroker:ListCredentialProviders.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] credentialbroker:ListTagsForResource.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `StartOAuthSession`<sup>Required</sup> <a name="StartOAuthSession" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.StartOAuthSession"></a>

```typescript
public readonly StartOAuthSession: string;
```

- *Type:* string

[Write] credentialbroker:StartOAuthSession.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] credentialbroker:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] credentialbroker:UntagResource.

---

##### `UpdateCredentialProvider`<sup>Required</sup> <a name="UpdateCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.UpdateCredentialProvider"></a>

```typescript
public readonly UpdateCredentialProvider: string;
```

- *Type:* string

[Write] credentialbroker:UpdateCredentialProvider.

---

##### `UpdateCredentialProviderPool`<sup>Required</sup> <a name="UpdateCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerActions.property.UpdateCredentialProviderPool"></a>

```typescript
public readonly UpdateCredentialProviderPool: string;
```

- *Type:* string

[Write] credentialbroker:UpdateCredentialProviderPool.

---

### CredentialbrokerConditions <a name="CredentialbrokerConditions" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions"></a>

Condition key constants and builders for credentialbroker.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

new credentialbroker.CredentialbrokerConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.requestTag"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.resourceTag"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.tagKeys"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.CreateCredentialProviderConditionKeys">CreateCredentialProviderConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateCredentialProvider action. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.CreateCredentialProviderPoolConditionKeys">CreateCredentialProviderPoolConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateCredentialProviderPool action. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateCredentialProviderConditionKeys`<sup>Required</sup> <a name="CreateCredentialProviderConditionKeys" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.CreateCredentialProviderConditionKeys"></a>

```typescript
public readonly CreateCredentialProviderConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateCredentialProvider action.

---

##### `CreateCredentialProviderPoolConditionKeys`<sup>Required</sup> <a name="CreateCredentialProviderPoolConditionKeys" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.CreateCredentialProviderPoolConditionKeys"></a>

```typescript
public readonly CreateCredentialProviderPoolConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateCredentialProviderPool action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.credentialbroker.CredentialbrokerConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### CredentialbrokerOperations <a name="CredentialbrokerOperations" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations"></a>

API operation to required IAM actions mapping for credentialbroker.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

new credentialbroker.CredentialbrokerOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.CompleteOAuthSessionBinding">CompleteOAuthSessionBinding</a></code> | <code>string[]</code> | IAM actions required for the CompleteOAuthSessionBinding API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.CreateCredentialProvider">CreateCredentialProvider</a></code> | <code>string[]</code> | IAM actions required for the CreateCredentialProvider API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.CreateCredentialProviderPool">CreateCredentialProviderPool</a></code> | <code>string[]</code> | IAM actions required for the CreateCredentialProviderPool API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.DeleteCredentialProvider">DeleteCredentialProvider</a></code> | <code>string[]</code> | IAM actions required for the DeleteCredentialProvider API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.DeleteCredentialProviderPool">DeleteCredentialProviderPool</a></code> | <code>string[]</code> | IAM actions required for the DeleteCredentialProviderPool API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.ListCredentialProviderPools">ListCredentialProviderPools</a></code> | <code>string[]</code> | IAM actions required for the ListCredentialProviderPools API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.ListCredentialProviders">ListCredentialProviders</a></code> | <code>string[]</code> | IAM actions required for the ListCredentialProviders API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetApiKey">opGetApiKey</a></code> | <code>string[]</code> | IAM actions required for the GetApiKey API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetCredentialProvider">opGetCredentialProvider</a></code> | <code>string[]</code> | IAM actions required for the GetCredentialProvider API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetCredentialProviderPool">opGetCredentialProviderPool</a></code> | <code>string[]</code> | IAM actions required for the GetCredentialProviderPool API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetOAuthToken">opGetOAuthToken</a></code> | <code>string[]</code> | IAM actions required for the GetOAuthToken API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.StartOAuthSession">StartOAuthSession</a></code> | <code>string[]</code> | IAM actions required for the StartOAuthSession API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.UpdateCredentialProvider">UpdateCredentialProvider</a></code> | <code>string[]</code> | IAM actions required for the UpdateCredentialProvider API call. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.UpdateCredentialProviderPool">UpdateCredentialProviderPool</a></code> | <code>string[]</code> | IAM actions required for the UpdateCredentialProviderPool API call. |

---

##### `CompleteOAuthSessionBinding`<sup>Required</sup> <a name="CompleteOAuthSessionBinding" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.CompleteOAuthSessionBinding"></a>

```typescript
public readonly CompleteOAuthSessionBinding: string[];
```

- *Type:* string[]

IAM actions required for the CompleteOAuthSessionBinding API call.

---

##### `CreateCredentialProvider`<sup>Required</sup> <a name="CreateCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.CreateCredentialProvider"></a>

```typescript
public readonly CreateCredentialProvider: string[];
```

- *Type:* string[]

IAM actions required for the CreateCredentialProvider API call.

---

##### `CreateCredentialProviderPool`<sup>Required</sup> <a name="CreateCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.CreateCredentialProviderPool"></a>

```typescript
public readonly CreateCredentialProviderPool: string[];
```

- *Type:* string[]

IAM actions required for the CreateCredentialProviderPool API call.

---

##### `DeleteCredentialProvider`<sup>Required</sup> <a name="DeleteCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.DeleteCredentialProvider"></a>

```typescript
public readonly DeleteCredentialProvider: string[];
```

- *Type:* string[]

IAM actions required for the DeleteCredentialProvider API call.

---

##### `DeleteCredentialProviderPool`<sup>Required</sup> <a name="DeleteCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.DeleteCredentialProviderPool"></a>

```typescript
public readonly DeleteCredentialProviderPool: string[];
```

- *Type:* string[]

IAM actions required for the DeleteCredentialProviderPool API call.

---

##### `ListCredentialProviderPools`<sup>Required</sup> <a name="ListCredentialProviderPools" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.ListCredentialProviderPools"></a>

```typescript
public readonly ListCredentialProviderPools: string[];
```

- *Type:* string[]

IAM actions required for the ListCredentialProviderPools API call.

---

##### `ListCredentialProviders`<sup>Required</sup> <a name="ListCredentialProviders" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.ListCredentialProviders"></a>

```typescript
public readonly ListCredentialProviders: string[];
```

- *Type:* string[]

IAM actions required for the ListCredentialProviders API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `opGetApiKey`<sup>Required</sup> <a name="opGetApiKey" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetApiKey"></a>

```typescript
public readonly opGetApiKey: string[];
```

- *Type:* string[]

IAM actions required for the GetApiKey API call.

---

##### `opGetCredentialProvider`<sup>Required</sup> <a name="opGetCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetCredentialProvider"></a>

```typescript
public readonly opGetCredentialProvider: string[];
```

- *Type:* string[]

IAM actions required for the GetCredentialProvider API call.

---

##### `opGetCredentialProviderPool`<sup>Required</sup> <a name="opGetCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetCredentialProviderPool"></a>

```typescript
public readonly opGetCredentialProviderPool: string[];
```

- *Type:* string[]

IAM actions required for the GetCredentialProviderPool API call.

---

##### `opGetOAuthToken`<sup>Required</sup> <a name="opGetOAuthToken" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.opGetOAuthToken"></a>

```typescript
public readonly opGetOAuthToken: string[];
```

- *Type:* string[]

IAM actions required for the GetOAuthToken API call.

---

##### `StartOAuthSession`<sup>Required</sup> <a name="StartOAuthSession" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.StartOAuthSession"></a>

```typescript
public readonly StartOAuthSession: string[];
```

- *Type:* string[]

IAM actions required for the StartOAuthSession API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateCredentialProvider`<sup>Required</sup> <a name="UpdateCredentialProvider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.UpdateCredentialProvider"></a>

```typescript
public readonly UpdateCredentialProvider: string[];
```

- *Type:* string[]

IAM actions required for the UpdateCredentialProvider API call.

---

##### `UpdateCredentialProviderPool`<sup>Required</sup> <a name="UpdateCredentialProviderPool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerOperations.property.UpdateCredentialProviderPool"></a>

```typescript
public readonly UpdateCredentialProviderPool: string[];
```

- *Type:* string[]

IAM actions required for the UpdateCredentialProviderPool API call.

---

### CredentialbrokerResources <a name="CredentialbrokerResources" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources"></a>

ARN builders, validators, and parsers for credentialbroker resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.Initializer"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

new credentialbroker.CredentialbrokerResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerResources.credentialprovider">credentialprovider</a></code> | Builds an ARN for the credentialprovider resource. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerResources.credentialproviderpool">credentialproviderpool</a></code> | Builds an ARN for the credentialproviderpool resource. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerResources.isValidCredentialproviderArn">isValidCredentialproviderArn</a></code> | Validates whether a string is a valid ARN for the credentialprovider resource. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerResources.isValidCredentialproviderpoolArn">isValidCredentialproviderpoolArn</a></code> | Validates whether a string is a valid ARN for the credentialproviderpool resource. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerResources.parseCredentialproviderArn">parseCredentialproviderArn</a></code> | Parses a credentialprovider ARN into its components. |
| <code><a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerResources.parseCredentialproviderpoolArn">parseCredentialproviderpoolArn</a></code> | Parses a credentialproviderpool ARN into its components. |

---

##### `credentialprovider` <a name="credentialprovider" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.credentialprovider"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerResources.credentialprovider(props: CredentialbrokerCredentialproviderArnProps)
```

Builds an ARN for the credentialprovider resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.credentialprovider.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderArnProps">CredentialbrokerCredentialproviderArnProps</a>

---

##### `credentialproviderpool` <a name="credentialproviderpool" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.credentialproviderpool"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerResources.credentialproviderpool(props: CredentialbrokerCredentialproviderpoolArnProps)
```

Builds an ARN for the credentialproviderpool resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.credentialproviderpool.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.credentialbroker.CredentialbrokerCredentialproviderpoolArnProps">CredentialbrokerCredentialproviderpoolArnProps</a>

---

##### `isValidCredentialproviderArn` <a name="isValidCredentialproviderArn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.isValidCredentialproviderArn"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerResources.isValidCredentialproviderArn(arn: string)
```

Validates whether a string is a valid ARN for the credentialprovider resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.isValidCredentialproviderArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidCredentialproviderpoolArn` <a name="isValidCredentialproviderpoolArn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.isValidCredentialproviderpoolArn"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerResources.isValidCredentialproviderpoolArn(arn: string)
```

Validates whether a string is a valid ARN for the credentialproviderpool resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.isValidCredentialproviderpoolArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCredentialproviderArn` <a name="parseCredentialproviderArn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.parseCredentialproviderArn"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerResources.parseCredentialproviderArn(arn: string)
```

Parses a credentialprovider ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.parseCredentialproviderArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCredentialproviderpoolArn` <a name="parseCredentialproviderpoolArn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.parseCredentialproviderpoolArn"></a>

```typescript
import { credentialbroker } from '@cdk_utils/iam'

credentialbroker.CredentialbrokerResources.parseCredentialproviderpoolArn(arn: string)
```

Parses a credentialproviderpool ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.credentialbroker.CredentialbrokerResources.parseCredentialproviderpoolArn.parameter.arn"></a>

- *Type:* string

---




