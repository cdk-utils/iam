# `ecr_public` Submodule <a name="`ecr_public` Submodule" id="@cdk_utils/iam.ecr_public"></a>


## Structs <a name="Structs" id="Structs"></a>

### ECRPublicEntitledRepositoryArnComponents <a name="ECRPublicEntitledRepositoryArnComponents" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents"></a>

Parsed components of a entitled-repository ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicEntitledRepositoryArnComponents: ecr_public.ECRPublicEntitledRepositoryArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.registryAlias">registryAlias</a></code> | <code>string</code> | The RegistryAlias component. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.repositoryName">repositoryName</a></code> | <code>string</code> | The RepositoryName component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

##### `registryAlias`<sup>Required</sup> <a name="registryAlias" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.registryAlias"></a>

```typescript
public readonly registryAlias: string;
```

- *Type:* string

The RegistryAlias component.

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnComponents.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

The RepositoryName component.

---

### ECRPublicEntitledRepositoryArnProps <a name="ECRPublicEntitledRepositoryArnProps" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps"></a>

Properties for building a entitled-repository ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicEntitledRepositoryArnProps: ecr_public.ECRPublicEntitledRepositoryArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.registryAlias">registryAlias</a></code> | <code>string</code> | The RegistryAlias component of the ARN. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.repositoryName">repositoryName</a></code> | <code>string</code> | The RepositoryName component of the ARN. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `registryAlias`<sup>Required</sup> <a name="registryAlias" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.registryAlias"></a>

```typescript
public readonly registryAlias: string;
```

- *Type:* string

The RegistryAlias component of the ARN.

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

The RepositoryName component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ECRPublicPremiumRepositoryArnComponents <a name="ECRPublicPremiumRepositoryArnComponents" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents"></a>

Parsed components of a premium-repository ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicPremiumRepositoryArnComponents: ecr_public.ECRPublicPremiumRepositoryArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents.property.repositoryName">repositoryName</a></code> | <code>string</code> | The RepositoryName component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnComponents.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

The RepositoryName component.

---

### ECRPublicPremiumRepositoryArnProps <a name="ECRPublicPremiumRepositoryArnProps" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps"></a>

Properties for building a premium-repository ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicPremiumRepositoryArnProps: ecr_public.ECRPublicPremiumRepositoryArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps.property.repositoryName">repositoryName</a></code> | <code>string</code> | The RepositoryName component of the ARN. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

The RepositoryName component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

### ECRPublicRegistryArnComponents <a name="ECRPublicRegistryArnComponents" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents"></a>

Parsed components of a registry ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicRegistryArnComponents: ecr_public.ECRPublicRegistryArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents.property.registryId">registryId</a></code> | <code>string</code> | The RegistryId component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `registryId`<sup>Required</sup> <a name="registryId" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnComponents.property.registryId"></a>

```typescript
public readonly registryId: string;
```

- *Type:* string

The RegistryId component.

---

### ECRPublicRegistryArnProps <a name="ECRPublicRegistryArnProps" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps"></a>

Properties for building a registry ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicRegistryArnProps: ecr_public.ECRPublicRegistryArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps.property.registryId">registryId</a></code> | <code>string</code> | The RegistryId component of the ARN. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `registryId`<sup>Required</sup> <a name="registryId" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps.property.registryId"></a>

```typescript
public readonly registryId: string;
```

- *Type:* string

The RegistryId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

### ECRPublicRepositoryArnComponents <a name="ECRPublicRepositoryArnComponents" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents"></a>

Parsed components of a repository ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicRepositoryArnComponents: ecr_public.ECRPublicRepositoryArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents.property.repositoryName">repositoryName</a></code> | <code>string</code> | The RepositoryName component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnComponents.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

The RepositoryName component.

---

### ECRPublicRepositoryArnProps <a name="ECRPublicRepositoryArnProps" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps"></a>

Properties for building a repository ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

const eCRPublicRepositoryArnProps: ecr_public.ECRPublicRepositoryArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps.property.repositoryName">repositoryName</a></code> | <code>string</code> | The RepositoryName component of the ARN. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `repositoryName`<sup>Required</sup> <a name="repositoryName" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps.property.repositoryName"></a>

```typescript
public readonly repositoryName: string;
```

- *Type:* string

The RepositoryName component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

## Classes <a name="Classes" id="Classes"></a>

### ECRPublicActions <a name="ECRPublicActions" id="@cdk_utils/iam.ecr_public.ECRPublicActions"></a>

IAM action constants for the ecr-public service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.ecr_public.ECRPublicActions.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

new ecr_public.ECRPublicActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetAuthorizationToken">actionGetAuthorizationToken</a></code> | <code>string</code> | [Read] ecr-public:GetAuthorizationToken. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetDownloadUrlForPublisherReport">actionGetDownloadUrlForPublisherReport</a></code> | <code>string</code> | [Read] ecr-public:GetDownloadUrlForPublisherReport. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetPremiumImage">actionGetPremiumImage</a></code> | <code>string</code> | [Read] ecr-public:GetPremiumImage. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetPremiumRepositoryCatalogData">actionGetPremiumRepositoryCatalogData</a></code> | <code>string</code> | [Read] ecr-public:GetPremiumRepositoryCatalogData. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetPremiumRepositoryPolicy">actionGetPremiumRepositoryPolicy</a></code> | <code>string</code> | [Read] ecr-public:GetPremiumRepositoryPolicy. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetRegistryCatalogData">actionGetRegistryCatalogData</a></code> | <code>string</code> | [Read] ecr-public:GetRegistryCatalogData. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetRepositoryCatalogData">actionGetRepositoryCatalogData</a></code> | <code>string</code> | [Read] ecr-public:GetRepositoryCatalogData. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetRepositoryPolicy">actionGetRepositoryPolicy</a></code> | <code>string</code> | [Read] ecr-public:GetRepositoryPolicy. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetImageStatus">actionSetImageStatus</a></code> | <code>string</code> | [Write] ecr-public:SetImageStatus. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetPremiumRepositoryPolicy">actionSetPremiumRepositoryPolicy</a></code> | <code>string</code> | [PermissionManagement] ecr-public:SetPremiumRepositoryPolicy. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetRepositoryPolicy">actionSetRepositoryPolicy</a></code> | <code>string</code> | [PermissionManagement] ecr-public:SetRepositoryPolicy. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetRepositoryState">actionSetRepositoryState</a></code> | <code>string</code> | [Write] ecr-public:SetRepositoryState. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.AssociateRepositories">AssociateRepositories</a></code> | <code>string</code> | [Write] ecr-public:AssociateRepositories. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.BatchCheckLayerAvailability">BatchCheckLayerAvailability</a></code> | <code>string</code> | [Read] ecr-public:BatchCheckLayerAvailability. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.BatchDeleteImage">BatchDeleteImage</a></code> | <code>string</code> | [Write] ecr-public:BatchDeleteImage. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.CompleteLayerUpload">CompleteLayerUpload</a></code> | <code>string</code> | [Write] ecr-public:CompleteLayerUpload. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.CreatePremiumRepository">CreatePremiumRepository</a></code> | <code>string</code> | [Write] ecr-public:CreatePremiumRepository. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.CreateRepository">CreateRepository</a></code> | <code>string</code> | [Write] ecr-public:CreateRepository. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeletePremiumRepository">DeletePremiumRepository</a></code> | <code>string</code> | [Write] ecr-public:DeletePremiumRepository. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeletePremiumRepositoryPolicy">DeletePremiumRepositoryPolicy</a></code> | <code>string</code> | [Write] ecr-public:DeletePremiumRepositoryPolicy. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeleteRepository">DeleteRepository</a></code> | <code>string</code> | [Write] ecr-public:DeleteRepository. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeleteRepositoryPolicy">DeleteRepositoryPolicy</a></code> | <code>string</code> | [Write] ecr-public:DeleteRepositoryPolicy. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeEntitledImages">DescribeEntitledImages</a></code> | <code>string</code> | [Read] ecr-public:DescribeEntitledImages. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeEntitledImageTags">DescribeEntitledImageTags</a></code> | <code>string</code> | [List] ecr-public:DescribeEntitledImageTags. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeEntitledRepositories">DescribeEntitledRepositories</a></code> | <code>string</code> | [List] ecr-public:DescribeEntitledRepositories. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeImages">DescribeImages</a></code> | <code>string</code> | [Read] ecr-public:DescribeImages. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeImageScanFindings">DescribeImageScanFindings</a></code> | <code>string</code> | [Read] ecr-public:DescribeImageScanFindings. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeImageTags">DescribeImageTags</a></code> | <code>string</code> | [List] ecr-public:DescribeImageTags. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribePremiumRepositories">DescribePremiumRepositories</a></code> | <code>string</code> | [List] ecr-public:DescribePremiumRepositories. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeRegistries">DescribeRegistries</a></code> | <code>string</code> | [List] ecr-public:DescribeRegistries. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeRepositories">DescribeRepositories</a></code> | <code>string</code> | [List] ecr-public:DescribeRepositories. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.DisassociateRepositories">DisassociateRepositories</a></code> | <code>string</code> | [Write] ecr-public:DisassociateRepositories. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.InitiateLayerUpload">InitiateLayerUpload</a></code> | <code>string</code> | [Write] ecr-public:InitiateLayerUpload. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.ListPublisherReports">ListPublisherReports</a></code> | <code>string</code> | [List] ecr-public:ListPublisherReports. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] ecr-public:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutImage">PutImage</a></code> | <code>string</code> | [Write] ecr-public:PutImage. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutPremiumRepositoryCatalogData">PutPremiumRepositoryCatalogData</a></code> | <code>string</code> | [Write] ecr-public:PutPremiumRepositoryCatalogData. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutPremiumRepositoryProducts">PutPremiumRepositoryProducts</a></code> | <code>string</code> | [Write] ecr-public:PutPremiumRepositoryProducts. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutRegistryCatalogData">PutRegistryCatalogData</a></code> | <code>string</code> | [Write] ecr-public:PutRegistryCatalogData. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutRepositoryCatalogData">PutRepositoryCatalogData</a></code> | <code>string</code> | [Write] ecr-public:PutRepositoryCatalogData. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] ecr-public:TagResource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] ecr-public:UntagResource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicActions.property.UploadLayerPart">UploadLayerPart</a></code> | <code>string</code> | [Write] ecr-public:UploadLayerPart. |

---

##### `actionGetAuthorizationToken`<sup>Required</sup> <a name="actionGetAuthorizationToken" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetAuthorizationToken"></a>

```typescript
public readonly actionGetAuthorizationToken: string;
```

- *Type:* string

[Read] ecr-public:GetAuthorizationToken.

---

##### `actionGetDownloadUrlForPublisherReport`<sup>Required</sup> <a name="actionGetDownloadUrlForPublisherReport" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetDownloadUrlForPublisherReport"></a>

```typescript
public readonly actionGetDownloadUrlForPublisherReport: string;
```

- *Type:* string

[Read] ecr-public:GetDownloadUrlForPublisherReport.

---

##### `actionGetPremiumImage`<sup>Required</sup> <a name="actionGetPremiumImage" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetPremiumImage"></a>

```typescript
public readonly actionGetPremiumImage: string;
```

- *Type:* string

[Read] ecr-public:GetPremiumImage.

---

##### `actionGetPremiumRepositoryCatalogData`<sup>Required</sup> <a name="actionGetPremiumRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetPremiumRepositoryCatalogData"></a>

```typescript
public readonly actionGetPremiumRepositoryCatalogData: string;
```

- *Type:* string

[Read] ecr-public:GetPremiumRepositoryCatalogData.

---

##### `actionGetPremiumRepositoryPolicy`<sup>Required</sup> <a name="actionGetPremiumRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetPremiumRepositoryPolicy"></a>

```typescript
public readonly actionGetPremiumRepositoryPolicy: string;
```

- *Type:* string

[Read] ecr-public:GetPremiumRepositoryPolicy.

---

##### `actionGetRegistryCatalogData`<sup>Required</sup> <a name="actionGetRegistryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetRegistryCatalogData"></a>

```typescript
public readonly actionGetRegistryCatalogData: string;
```

- *Type:* string

[Read] ecr-public:GetRegistryCatalogData.

---

##### `actionGetRepositoryCatalogData`<sup>Required</sup> <a name="actionGetRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetRepositoryCatalogData"></a>

```typescript
public readonly actionGetRepositoryCatalogData: string;
```

- *Type:* string

[Read] ecr-public:GetRepositoryCatalogData.

---

##### `actionGetRepositoryPolicy`<sup>Required</sup> <a name="actionGetRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionGetRepositoryPolicy"></a>

```typescript
public readonly actionGetRepositoryPolicy: string;
```

- *Type:* string

[Read] ecr-public:GetRepositoryPolicy.

---

##### `actionSetImageStatus`<sup>Required</sup> <a name="actionSetImageStatus" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetImageStatus"></a>

```typescript
public readonly actionSetImageStatus: string;
```

- *Type:* string

[Write] ecr-public:SetImageStatus.

---

##### `actionSetPremiumRepositoryPolicy`<sup>Required</sup> <a name="actionSetPremiumRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetPremiumRepositoryPolicy"></a>

```typescript
public readonly actionSetPremiumRepositoryPolicy: string;
```

- *Type:* string

[PermissionManagement] ecr-public:SetPremiumRepositoryPolicy.

---

##### `actionSetRepositoryPolicy`<sup>Required</sup> <a name="actionSetRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetRepositoryPolicy"></a>

```typescript
public readonly actionSetRepositoryPolicy: string;
```

- *Type:* string

[PermissionManagement] ecr-public:SetRepositoryPolicy.

---

##### `actionSetRepositoryState`<sup>Required</sup> <a name="actionSetRepositoryState" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.actionSetRepositoryState"></a>

```typescript
public readonly actionSetRepositoryState: string;
```

- *Type:* string

[Write] ecr-public:SetRepositoryState.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AssociateRepositories`<sup>Required</sup> <a name="AssociateRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.AssociateRepositories"></a>

```typescript
public readonly AssociateRepositories: string;
```

- *Type:* string

[Write] ecr-public:AssociateRepositories.

---

##### `BatchCheckLayerAvailability`<sup>Required</sup> <a name="BatchCheckLayerAvailability" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.BatchCheckLayerAvailability"></a>

```typescript
public readonly BatchCheckLayerAvailability: string;
```

- *Type:* string

[Read] ecr-public:BatchCheckLayerAvailability.

---

##### `BatchDeleteImage`<sup>Required</sup> <a name="BatchDeleteImage" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.BatchDeleteImage"></a>

```typescript
public readonly BatchDeleteImage: string;
```

- *Type:* string

[Write] ecr-public:BatchDeleteImage.

---

##### `CompleteLayerUpload`<sup>Required</sup> <a name="CompleteLayerUpload" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.CompleteLayerUpload"></a>

```typescript
public readonly CompleteLayerUpload: string;
```

- *Type:* string

[Write] ecr-public:CompleteLayerUpload.

---

##### `CreatePremiumRepository`<sup>Required</sup> <a name="CreatePremiumRepository" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.CreatePremiumRepository"></a>

```typescript
public readonly CreatePremiumRepository: string;
```

- *Type:* string

[Write] ecr-public:CreatePremiumRepository.

---

##### `CreateRepository`<sup>Required</sup> <a name="CreateRepository" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.CreateRepository"></a>

```typescript
public readonly CreateRepository: string;
```

- *Type:* string

[Write] ecr-public:CreateRepository.

---

##### `DeletePremiumRepository`<sup>Required</sup> <a name="DeletePremiumRepository" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeletePremiumRepository"></a>

```typescript
public readonly DeletePremiumRepository: string;
```

- *Type:* string

[Write] ecr-public:DeletePremiumRepository.

---

##### `DeletePremiumRepositoryPolicy`<sup>Required</sup> <a name="DeletePremiumRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeletePremiumRepositoryPolicy"></a>

```typescript
public readonly DeletePremiumRepositoryPolicy: string;
```

- *Type:* string

[Write] ecr-public:DeletePremiumRepositoryPolicy.

---

##### `DeleteRepository`<sup>Required</sup> <a name="DeleteRepository" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeleteRepository"></a>

```typescript
public readonly DeleteRepository: string;
```

- *Type:* string

[Write] ecr-public:DeleteRepository.

---

##### `DeleteRepositoryPolicy`<sup>Required</sup> <a name="DeleteRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DeleteRepositoryPolicy"></a>

```typescript
public readonly DeleteRepositoryPolicy: string;
```

- *Type:* string

[Write] ecr-public:DeleteRepositoryPolicy.

---

##### `DescribeEntitledImages`<sup>Required</sup> <a name="DescribeEntitledImages" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeEntitledImages"></a>

```typescript
public readonly DescribeEntitledImages: string;
```

- *Type:* string

[Read] ecr-public:DescribeEntitledImages.

---

##### `DescribeEntitledImageTags`<sup>Required</sup> <a name="DescribeEntitledImageTags" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeEntitledImageTags"></a>

```typescript
public readonly DescribeEntitledImageTags: string;
```

- *Type:* string

[List] ecr-public:DescribeEntitledImageTags.

---

##### `DescribeEntitledRepositories`<sup>Required</sup> <a name="DescribeEntitledRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeEntitledRepositories"></a>

```typescript
public readonly DescribeEntitledRepositories: string;
```

- *Type:* string

[List] ecr-public:DescribeEntitledRepositories.

---

##### `DescribeImages`<sup>Required</sup> <a name="DescribeImages" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeImages"></a>

```typescript
public readonly DescribeImages: string;
```

- *Type:* string

[Read] ecr-public:DescribeImages.

---

##### `DescribeImageScanFindings`<sup>Required</sup> <a name="DescribeImageScanFindings" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeImageScanFindings"></a>

```typescript
public readonly DescribeImageScanFindings: string;
```

- *Type:* string

[Read] ecr-public:DescribeImageScanFindings.

---

##### `DescribeImageTags`<sup>Required</sup> <a name="DescribeImageTags" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeImageTags"></a>

```typescript
public readonly DescribeImageTags: string;
```

- *Type:* string

[List] ecr-public:DescribeImageTags.

---

##### `DescribePremiumRepositories`<sup>Required</sup> <a name="DescribePremiumRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribePremiumRepositories"></a>

```typescript
public readonly DescribePremiumRepositories: string;
```

- *Type:* string

[List] ecr-public:DescribePremiumRepositories.

---

##### `DescribeRegistries`<sup>Required</sup> <a name="DescribeRegistries" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeRegistries"></a>

```typescript
public readonly DescribeRegistries: string;
```

- *Type:* string

[List] ecr-public:DescribeRegistries.

---

##### `DescribeRepositories`<sup>Required</sup> <a name="DescribeRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DescribeRepositories"></a>

```typescript
public readonly DescribeRepositories: string;
```

- *Type:* string

[List] ecr-public:DescribeRepositories.

---

##### `DisassociateRepositories`<sup>Required</sup> <a name="DisassociateRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.DisassociateRepositories"></a>

```typescript
public readonly DisassociateRepositories: string;
```

- *Type:* string

[Write] ecr-public:DisassociateRepositories.

---

##### `InitiateLayerUpload`<sup>Required</sup> <a name="InitiateLayerUpload" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.InitiateLayerUpload"></a>

```typescript
public readonly InitiateLayerUpload: string;
```

- *Type:* string

[Write] ecr-public:InitiateLayerUpload.

---

##### `ListPublisherReports`<sup>Required</sup> <a name="ListPublisherReports" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.ListPublisherReports"></a>

```typescript
public readonly ListPublisherReports: string;
```

- *Type:* string

[List] ecr-public:ListPublisherReports.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] ecr-public:ListTagsForResource.

---

##### `PutImage`<sup>Required</sup> <a name="PutImage" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutImage"></a>

```typescript
public readonly PutImage: string;
```

- *Type:* string

[Write] ecr-public:PutImage.

---

##### `PutPremiumRepositoryCatalogData`<sup>Required</sup> <a name="PutPremiumRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutPremiumRepositoryCatalogData"></a>

```typescript
public readonly PutPremiumRepositoryCatalogData: string;
```

- *Type:* string

[Write] ecr-public:PutPremiumRepositoryCatalogData.

---

##### `PutPremiumRepositoryProducts`<sup>Required</sup> <a name="PutPremiumRepositoryProducts" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutPremiumRepositoryProducts"></a>

```typescript
public readonly PutPremiumRepositoryProducts: string;
```

- *Type:* string

[Write] ecr-public:PutPremiumRepositoryProducts.

---

##### `PutRegistryCatalogData`<sup>Required</sup> <a name="PutRegistryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutRegistryCatalogData"></a>

```typescript
public readonly PutRegistryCatalogData: string;
```

- *Type:* string

[Write] ecr-public:PutRegistryCatalogData.

---

##### `PutRepositoryCatalogData`<sup>Required</sup> <a name="PutRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.PutRepositoryCatalogData"></a>

```typescript
public readonly PutRepositoryCatalogData: string;
```

- *Type:* string

[Write] ecr-public:PutRepositoryCatalogData.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] ecr-public:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] ecr-public:UntagResource.

---

##### `UploadLayerPart`<sup>Required</sup> <a name="UploadLayerPart" id="@cdk_utils/iam.ecr_public.ECRPublicActions.property.UploadLayerPart"></a>

```typescript
public readonly UploadLayerPart: string;
```

- *Type:* string

[Write] ecr-public:UploadLayerPart.

---

### ECRPublicConditions <a name="ECRPublicConditions" id="@cdk_utils/iam.ecr_public.ECRPublicConditions"></a>

Condition key constants and builders for ecr-public.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

new ecr_public.ECRPublicConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.requestTag"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.resourceTag"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.tagKeys"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.CreatePremiumRepositoryConditionKeys">CreatePremiumRepositoryConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreatePremiumRepository action. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.CreateRepositoryConditionKeys">CreateRepositoryConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateRepository action. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.RESOURCE_TAG">RESOURCE_TAG</a></code> | <code>string</code> | Condition key: ecr-public:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreatePremiumRepositoryConditionKeys`<sup>Required</sup> <a name="CreatePremiumRepositoryConditionKeys" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.CreatePremiumRepositoryConditionKeys"></a>

```typescript
public readonly CreatePremiumRepositoryConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreatePremiumRepository action.

---

##### `CreateRepositoryConditionKeys`<sup>Required</sup> <a name="CreateRepositoryConditionKeys" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.CreateRepositoryConditionKeys"></a>

```typescript
public readonly CreateRepositoryConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateRepository action.

---

##### `RESOURCE_TAG`<sup>Required</sup> <a name="RESOURCE_TAG" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.RESOURCE_TAG"></a>

```typescript
public readonly RESOURCE_TAG: string;
```

- *Type:* string

Condition key: ecr-public:ResourceTag/${TagKey} (String).

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.ecr_public.ECRPublicConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### ECRPublicOperations <a name="ECRPublicOperations" id="@cdk_utils/iam.ecr_public.ECRPublicOperations"></a>

API operation to required IAM actions mapping for ecr-public.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

new ecr_public.ECRPublicOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.AssociateRepositories">AssociateRepositories</a></code> | <code>string[]</code> | IAM actions required for the AssociateRepositories API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.BatchCheckLayerAvailability">BatchCheckLayerAvailability</a></code> | <code>string[]</code> | IAM actions required for the BatchCheckLayerAvailability API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.BatchDeleteImage">BatchDeleteImage</a></code> | <code>string[]</code> | IAM actions required for the BatchDeleteImage API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.CompleteLayerUpload">CompleteLayerUpload</a></code> | <code>string[]</code> | IAM actions required for the CompleteLayerUpload API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.CreatePremiumRepository">CreatePremiumRepository</a></code> | <code>string[]</code> | IAM actions required for the CreatePremiumRepository API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.CreateRepository">CreateRepository</a></code> | <code>string[]</code> | IAM actions required for the CreateRepository API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeletePremiumRepository">DeletePremiumRepository</a></code> | <code>string[]</code> | IAM actions required for the DeletePremiumRepository API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeletePremiumRepositoryPolicy">DeletePremiumRepositoryPolicy</a></code> | <code>string[]</code> | IAM actions required for the DeletePremiumRepositoryPolicy API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeleteRepository">DeleteRepository</a></code> | <code>string[]</code> | IAM actions required for the DeleteRepository API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeleteRepositoryPolicy">DeleteRepositoryPolicy</a></code> | <code>string[]</code> | IAM actions required for the DeleteRepositoryPolicy API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeEntitledImages">DescribeEntitledImages</a></code> | <code>string[]</code> | IAM actions required for the DescribeEntitledImages API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeEntitledImageTags">DescribeEntitledImageTags</a></code> | <code>string[]</code> | IAM actions required for the DescribeEntitledImageTags API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeEntitledRepositories">DescribeEntitledRepositories</a></code> | <code>string[]</code> | IAM actions required for the DescribeEntitledRepositories API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeImages">DescribeImages</a></code> | <code>string[]</code> | IAM actions required for the DescribeImages API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeImageScanFindings">DescribeImageScanFindings</a></code> | <code>string[]</code> | IAM actions required for the DescribeImageScanFindings API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeImageTags">DescribeImageTags</a></code> | <code>string[]</code> | IAM actions required for the DescribeImageTags API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribePremiumRepositories">DescribePremiumRepositories</a></code> | <code>string[]</code> | IAM actions required for the DescribePremiumRepositories API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeRegistries">DescribeRegistries</a></code> | <code>string[]</code> | IAM actions required for the DescribeRegistries API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeRepositories">DescribeRepositories</a></code> | <code>string[]</code> | IAM actions required for the DescribeRepositories API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DisassociateRepositories">DisassociateRepositories</a></code> | <code>string[]</code> | IAM actions required for the DisassociateRepositories API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.InitiateLayerUpload">InitiateLayerUpload</a></code> | <code>string[]</code> | IAM actions required for the InitiateLayerUpload API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.ListPublisherReports">ListPublisherReports</a></code> | <code>string[]</code> | IAM actions required for the ListPublisherReports API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetAuthorizationToken">opGetAuthorizationToken</a></code> | <code>string[]</code> | IAM actions required for the GetAuthorizationToken API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetDownloadUrlForPublisherReport">opGetDownloadUrlForPublisherReport</a></code> | <code>string[]</code> | IAM actions required for the GetDownloadUrlForPublisherReport API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetPremiumRepositoryCatalogData">opGetPremiumRepositoryCatalogData</a></code> | <code>string[]</code> | IAM actions required for the GetPremiumRepositoryCatalogData API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetPremiumRepositoryPolicy">opGetPremiumRepositoryPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetPremiumRepositoryPolicy API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetRegistryCatalogData">opGetRegistryCatalogData</a></code> | <code>string[]</code> | IAM actions required for the GetRegistryCatalogData API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetRepositoryCatalogData">opGetRepositoryCatalogData</a></code> | <code>string[]</code> | IAM actions required for the GetRepositoryCatalogData API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetRepositoryPolicy">opGetRepositoryPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetRepositoryPolicy API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetImageStatus">opSetImageStatus</a></code> | <code>string[]</code> | IAM actions required for the SetImageStatus API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetPremiumRepositoryPolicy">opSetPremiumRepositoryPolicy</a></code> | <code>string[]</code> | IAM actions required for the SetPremiumRepositoryPolicy API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetRepositoryPolicy">opSetRepositoryPolicy</a></code> | <code>string[]</code> | IAM actions required for the SetRepositoryPolicy API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetRepositoryState">opSetRepositoryState</a></code> | <code>string[]</code> | IAM actions required for the SetRepositoryState API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutImage">PutImage</a></code> | <code>string[]</code> | IAM actions required for the PutImage API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutPremiumRepositoryCatalogData">PutPremiumRepositoryCatalogData</a></code> | <code>string[]</code> | IAM actions required for the PutPremiumRepositoryCatalogData API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutPremiumRepositoryProducts">PutPremiumRepositoryProducts</a></code> | <code>string[]</code> | IAM actions required for the PutPremiumRepositoryProducts API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutRegistryCatalogData">PutRegistryCatalogData</a></code> | <code>string[]</code> | IAM actions required for the PutRegistryCatalogData API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutRepositoryCatalogData">PutRepositoryCatalogData</a></code> | <code>string[]</code> | IAM actions required for the PutRepositoryCatalogData API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicOperations.property.UploadLayerPart">UploadLayerPart</a></code> | <code>string[]</code> | IAM actions required for the UploadLayerPart API call. |

---

##### `AssociateRepositories`<sup>Required</sup> <a name="AssociateRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.AssociateRepositories"></a>

```typescript
public readonly AssociateRepositories: string[];
```

- *Type:* string[]

IAM actions required for the AssociateRepositories API call.

---

##### `BatchCheckLayerAvailability`<sup>Required</sup> <a name="BatchCheckLayerAvailability" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.BatchCheckLayerAvailability"></a>

```typescript
public readonly BatchCheckLayerAvailability: string[];
```

- *Type:* string[]

IAM actions required for the BatchCheckLayerAvailability API call.

---

##### `BatchDeleteImage`<sup>Required</sup> <a name="BatchDeleteImage" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.BatchDeleteImage"></a>

```typescript
public readonly BatchDeleteImage: string[];
```

- *Type:* string[]

IAM actions required for the BatchDeleteImage API call.

---

##### `CompleteLayerUpload`<sup>Required</sup> <a name="CompleteLayerUpload" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.CompleteLayerUpload"></a>

```typescript
public readonly CompleteLayerUpload: string[];
```

- *Type:* string[]

IAM actions required for the CompleteLayerUpload API call.

---

##### `CreatePremiumRepository`<sup>Required</sup> <a name="CreatePremiumRepository" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.CreatePremiumRepository"></a>

```typescript
public readonly CreatePremiumRepository: string[];
```

- *Type:* string[]

IAM actions required for the CreatePremiumRepository API call.

---

##### `CreateRepository`<sup>Required</sup> <a name="CreateRepository" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.CreateRepository"></a>

```typescript
public readonly CreateRepository: string[];
```

- *Type:* string[]

IAM actions required for the CreateRepository API call.

---

##### `DeletePremiumRepository`<sup>Required</sup> <a name="DeletePremiumRepository" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeletePremiumRepository"></a>

```typescript
public readonly DeletePremiumRepository: string[];
```

- *Type:* string[]

IAM actions required for the DeletePremiumRepository API call.

---

##### `DeletePremiumRepositoryPolicy`<sup>Required</sup> <a name="DeletePremiumRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeletePremiumRepositoryPolicy"></a>

```typescript
public readonly DeletePremiumRepositoryPolicy: string[];
```

- *Type:* string[]

IAM actions required for the DeletePremiumRepositoryPolicy API call.

---

##### `DeleteRepository`<sup>Required</sup> <a name="DeleteRepository" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeleteRepository"></a>

```typescript
public readonly DeleteRepository: string[];
```

- *Type:* string[]

IAM actions required for the DeleteRepository API call.

---

##### `DeleteRepositoryPolicy`<sup>Required</sup> <a name="DeleteRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DeleteRepositoryPolicy"></a>

```typescript
public readonly DeleteRepositoryPolicy: string[];
```

- *Type:* string[]

IAM actions required for the DeleteRepositoryPolicy API call.

---

##### `DescribeEntitledImages`<sup>Required</sup> <a name="DescribeEntitledImages" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeEntitledImages"></a>

```typescript
public readonly DescribeEntitledImages: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEntitledImages API call.

---

##### `DescribeEntitledImageTags`<sup>Required</sup> <a name="DescribeEntitledImageTags" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeEntitledImageTags"></a>

```typescript
public readonly DescribeEntitledImageTags: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEntitledImageTags API call.

---

##### `DescribeEntitledRepositories`<sup>Required</sup> <a name="DescribeEntitledRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeEntitledRepositories"></a>

```typescript
public readonly DescribeEntitledRepositories: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEntitledRepositories API call.

---

##### `DescribeImages`<sup>Required</sup> <a name="DescribeImages" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeImages"></a>

```typescript
public readonly DescribeImages: string[];
```

- *Type:* string[]

IAM actions required for the DescribeImages API call.

---

##### `DescribeImageScanFindings`<sup>Required</sup> <a name="DescribeImageScanFindings" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeImageScanFindings"></a>

```typescript
public readonly DescribeImageScanFindings: string[];
```

- *Type:* string[]

IAM actions required for the DescribeImageScanFindings API call.

---

##### `DescribeImageTags`<sup>Required</sup> <a name="DescribeImageTags" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeImageTags"></a>

```typescript
public readonly DescribeImageTags: string[];
```

- *Type:* string[]

IAM actions required for the DescribeImageTags API call.

---

##### `DescribePremiumRepositories`<sup>Required</sup> <a name="DescribePremiumRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribePremiumRepositories"></a>

```typescript
public readonly DescribePremiumRepositories: string[];
```

- *Type:* string[]

IAM actions required for the DescribePremiumRepositories API call.

---

##### `DescribeRegistries`<sup>Required</sup> <a name="DescribeRegistries" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeRegistries"></a>

```typescript
public readonly DescribeRegistries: string[];
```

- *Type:* string[]

IAM actions required for the DescribeRegistries API call.

---

##### `DescribeRepositories`<sup>Required</sup> <a name="DescribeRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DescribeRepositories"></a>

```typescript
public readonly DescribeRepositories: string[];
```

- *Type:* string[]

IAM actions required for the DescribeRepositories API call.

---

##### `DisassociateRepositories`<sup>Required</sup> <a name="DisassociateRepositories" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.DisassociateRepositories"></a>

```typescript
public readonly DisassociateRepositories: string[];
```

- *Type:* string[]

IAM actions required for the DisassociateRepositories API call.

---

##### `InitiateLayerUpload`<sup>Required</sup> <a name="InitiateLayerUpload" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.InitiateLayerUpload"></a>

```typescript
public readonly InitiateLayerUpload: string[];
```

- *Type:* string[]

IAM actions required for the InitiateLayerUpload API call.

---

##### `ListPublisherReports`<sup>Required</sup> <a name="ListPublisherReports" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.ListPublisherReports"></a>

```typescript
public readonly ListPublisherReports: string[];
```

- *Type:* string[]

IAM actions required for the ListPublisherReports API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `opGetAuthorizationToken`<sup>Required</sup> <a name="opGetAuthorizationToken" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetAuthorizationToken"></a>

```typescript
public readonly opGetAuthorizationToken: string[];
```

- *Type:* string[]

IAM actions required for the GetAuthorizationToken API call.

---

##### `opGetDownloadUrlForPublisherReport`<sup>Required</sup> <a name="opGetDownloadUrlForPublisherReport" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetDownloadUrlForPublisherReport"></a>

```typescript
public readonly opGetDownloadUrlForPublisherReport: string[];
```

- *Type:* string[]

IAM actions required for the GetDownloadUrlForPublisherReport API call.

---

##### `opGetPremiumRepositoryCatalogData`<sup>Required</sup> <a name="opGetPremiumRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetPremiumRepositoryCatalogData"></a>

```typescript
public readonly opGetPremiumRepositoryCatalogData: string[];
```

- *Type:* string[]

IAM actions required for the GetPremiumRepositoryCatalogData API call.

---

##### `opGetPremiumRepositoryPolicy`<sup>Required</sup> <a name="opGetPremiumRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetPremiumRepositoryPolicy"></a>

```typescript
public readonly opGetPremiumRepositoryPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetPremiumRepositoryPolicy API call.

---

##### `opGetRegistryCatalogData`<sup>Required</sup> <a name="opGetRegistryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetRegistryCatalogData"></a>

```typescript
public readonly opGetRegistryCatalogData: string[];
```

- *Type:* string[]

IAM actions required for the GetRegistryCatalogData API call.

---

##### `opGetRepositoryCatalogData`<sup>Required</sup> <a name="opGetRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetRepositoryCatalogData"></a>

```typescript
public readonly opGetRepositoryCatalogData: string[];
```

- *Type:* string[]

IAM actions required for the GetRepositoryCatalogData API call.

---

##### `opGetRepositoryPolicy`<sup>Required</sup> <a name="opGetRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opGetRepositoryPolicy"></a>

```typescript
public readonly opGetRepositoryPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetRepositoryPolicy API call.

---

##### `opSetImageStatus`<sup>Required</sup> <a name="opSetImageStatus" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetImageStatus"></a>

```typescript
public readonly opSetImageStatus: string[];
```

- *Type:* string[]

IAM actions required for the SetImageStatus API call.

---

##### `opSetPremiumRepositoryPolicy`<sup>Required</sup> <a name="opSetPremiumRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetPremiumRepositoryPolicy"></a>

```typescript
public readonly opSetPremiumRepositoryPolicy: string[];
```

- *Type:* string[]

IAM actions required for the SetPremiumRepositoryPolicy API call.

---

##### `opSetRepositoryPolicy`<sup>Required</sup> <a name="opSetRepositoryPolicy" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetRepositoryPolicy"></a>

```typescript
public readonly opSetRepositoryPolicy: string[];
```

- *Type:* string[]

IAM actions required for the SetRepositoryPolicy API call.

---

##### `opSetRepositoryState`<sup>Required</sup> <a name="opSetRepositoryState" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.opSetRepositoryState"></a>

```typescript
public readonly opSetRepositoryState: string[];
```

- *Type:* string[]

IAM actions required for the SetRepositoryState API call.

---

##### `PutImage`<sup>Required</sup> <a name="PutImage" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutImage"></a>

```typescript
public readonly PutImage: string[];
```

- *Type:* string[]

IAM actions required for the PutImage API call.

---

##### `PutPremiumRepositoryCatalogData`<sup>Required</sup> <a name="PutPremiumRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutPremiumRepositoryCatalogData"></a>

```typescript
public readonly PutPremiumRepositoryCatalogData: string[];
```

- *Type:* string[]

IAM actions required for the PutPremiumRepositoryCatalogData API call.

---

##### `PutPremiumRepositoryProducts`<sup>Required</sup> <a name="PutPremiumRepositoryProducts" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutPremiumRepositoryProducts"></a>

```typescript
public readonly PutPremiumRepositoryProducts: string[];
```

- *Type:* string[]

IAM actions required for the PutPremiumRepositoryProducts API call.

---

##### `PutRegistryCatalogData`<sup>Required</sup> <a name="PutRegistryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutRegistryCatalogData"></a>

```typescript
public readonly PutRegistryCatalogData: string[];
```

- *Type:* string[]

IAM actions required for the PutRegistryCatalogData API call.

---

##### `PutRepositoryCatalogData`<sup>Required</sup> <a name="PutRepositoryCatalogData" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.PutRepositoryCatalogData"></a>

```typescript
public readonly PutRepositoryCatalogData: string[];
```

- *Type:* string[]

IAM actions required for the PutRepositoryCatalogData API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UploadLayerPart`<sup>Required</sup> <a name="UploadLayerPart" id="@cdk_utils/iam.ecr_public.ECRPublicOperations.property.UploadLayerPart"></a>

```typescript
public readonly UploadLayerPart: string[];
```

- *Type:* string[]

IAM actions required for the UploadLayerPart API call.

---

### ECRPublicResources <a name="ECRPublicResources" id="@cdk_utils/iam.ecr_public.ECRPublicResources"></a>

ARN builders, validators, and parsers for ecr-public resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.ecr_public.ECRPublicResources.Initializer"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

new ecr_public.ECRPublicResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.entitledRepository">entitledRepository</a></code> | Builds an ARN for the entitled-repository resource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.isValidEntitledRepositoryArn">isValidEntitledRepositoryArn</a></code> | Validates whether a string is a valid ARN for the entitled-repository resource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.isValidPremiumRepositoryArn">isValidPremiumRepositoryArn</a></code> | Validates whether a string is a valid ARN for the premium-repository resource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.isValidRegistryArn">isValidRegistryArn</a></code> | Validates whether a string is a valid ARN for the registry resource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.isValidRepositoryArn">isValidRepositoryArn</a></code> | Validates whether a string is a valid ARN for the repository resource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.parseEntitledRepositoryArn">parseEntitledRepositoryArn</a></code> | Parses a entitled-repository ARN into its components. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.parsePremiumRepositoryArn">parsePremiumRepositoryArn</a></code> | Parses a premium-repository ARN into its components. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.parseRegistryArn">parseRegistryArn</a></code> | Parses a registry ARN into its components. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.parseRepositoryArn">parseRepositoryArn</a></code> | Parses a repository ARN into its components. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.premiumRepository">premiumRepository</a></code> | Builds an ARN for the premium-repository resource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.registry">registry</a></code> | Builds an ARN for the registry resource. |
| <code><a href="#@cdk_utils/iam.ecr_public.ECRPublicResources.repository">repository</a></code> | Builds an ARN for the repository resource. |

---

##### `entitledRepository` <a name="entitledRepository" id="@cdk_utils/iam.ecr_public.ECRPublicResources.entitledRepository"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.entitledRepository(props: ECRPublicEntitledRepositoryArnProps)
```

Builds an ARN for the entitled-repository resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.ecr_public.ECRPublicResources.entitledRepository.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.ecr_public.ECRPublicEntitledRepositoryArnProps">ECRPublicEntitledRepositoryArnProps</a>

---

##### `isValidEntitledRepositoryArn` <a name="isValidEntitledRepositoryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidEntitledRepositoryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.isValidEntitledRepositoryArn(arn: string)
```

Validates whether a string is a valid ARN for the entitled-repository resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidEntitledRepositoryArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidPremiumRepositoryArn` <a name="isValidPremiumRepositoryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidPremiumRepositoryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.isValidPremiumRepositoryArn(arn: string)
```

Validates whether a string is a valid ARN for the premium-repository resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidPremiumRepositoryArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidRegistryArn` <a name="isValidRegistryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidRegistryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.isValidRegistryArn(arn: string)
```

Validates whether a string is a valid ARN for the registry resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidRegistryArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidRepositoryArn` <a name="isValidRepositoryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidRepositoryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.isValidRepositoryArn(arn: string)
```

Validates whether a string is a valid ARN for the repository resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.isValidRepositoryArn.parameter.arn"></a>

- *Type:* string

---

##### `parseEntitledRepositoryArn` <a name="parseEntitledRepositoryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parseEntitledRepositoryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.parseEntitledRepositoryArn(arn: string)
```

Parses a entitled-repository ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parseEntitledRepositoryArn.parameter.arn"></a>

- *Type:* string

---

##### `parsePremiumRepositoryArn` <a name="parsePremiumRepositoryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parsePremiumRepositoryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.parsePremiumRepositoryArn(arn: string)
```

Parses a premium-repository ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parsePremiumRepositoryArn.parameter.arn"></a>

- *Type:* string

---

##### `parseRegistryArn` <a name="parseRegistryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parseRegistryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.parseRegistryArn(arn: string)
```

Parses a registry ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parseRegistryArn.parameter.arn"></a>

- *Type:* string

---

##### `parseRepositoryArn` <a name="parseRepositoryArn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parseRepositoryArn"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.parseRepositoryArn(arn: string)
```

Parses a repository ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.ecr_public.ECRPublicResources.parseRepositoryArn.parameter.arn"></a>

- *Type:* string

---

##### `premiumRepository` <a name="premiumRepository" id="@cdk_utils/iam.ecr_public.ECRPublicResources.premiumRepository"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.premiumRepository(props: ECRPublicPremiumRepositoryArnProps)
```

Builds an ARN for the premium-repository resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.ecr_public.ECRPublicResources.premiumRepository.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.ecr_public.ECRPublicPremiumRepositoryArnProps">ECRPublicPremiumRepositoryArnProps</a>

---

##### `registry` <a name="registry" id="@cdk_utils/iam.ecr_public.ECRPublicResources.registry"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.registry(props: ECRPublicRegistryArnProps)
```

Builds an ARN for the registry resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.ecr_public.ECRPublicResources.registry.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.ecr_public.ECRPublicRegistryArnProps">ECRPublicRegistryArnProps</a>

---

##### `repository` <a name="repository" id="@cdk_utils/iam.ecr_public.ECRPublicResources.repository"></a>

```typescript
import { ecr_public } from '@cdk_utils/iam'

ecr_public.ECRPublicResources.repository(props: ECRPublicRepositoryArnProps)
```

Builds an ARN for the repository resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.ecr_public.ECRPublicResources.repository.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.ecr_public.ECRPublicRepositoryArnProps">ECRPublicRepositoryArnProps</a>

---




