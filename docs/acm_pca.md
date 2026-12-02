# `acm_pca` Submodule <a name="`acm_pca` Submodule" id="@cdk_utils/iam.acm_pca"></a>


## Structs <a name="Structs" id="Structs"></a>

### ACMPcaCertificateAuthorityArnComponents <a name="ACMPcaCertificateAuthorityArnComponents" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents"></a>

Parsed components of a certificate-authority ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.Initializer"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

const aCMPcaCertificateAuthorityArnComponents: acm_pca.ACMPcaCertificateAuthorityArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.certificateAuthorityId">certificateAuthorityId</a></code> | <code>string</code> | The CertificateAuthorityId component. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `certificateAuthorityId`<sup>Required</sup> <a name="certificateAuthorityId" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.certificateAuthorityId"></a>

```typescript
public readonly certificateAuthorityId: string;
```

- *Type:* string

The CertificateAuthorityId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ACMPcaCertificateAuthorityArnProps <a name="ACMPcaCertificateAuthorityArnProps" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps"></a>

Properties for building a certificate-authority ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.Initializer"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

const aCMPcaCertificateAuthorityArnProps: acm_pca.ACMPcaCertificateAuthorityArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.certificateAuthorityId">certificateAuthorityId</a></code> | <code>string</code> | The CertificateAuthorityId component of the ARN. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `certificateAuthorityId`<sup>Required</sup> <a name="certificateAuthorityId" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.certificateAuthorityId"></a>

```typescript
public readonly certificateAuthorityId: string;
```

- *Type:* string

The CertificateAuthorityId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### ACMPcaActions <a name="ACMPcaActions" id="@cdk_utils/iam.acm_pca.ACMPcaActions"></a>

IAM action constants for the acm-pca service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.acm_pca.ACMPcaActions.Initializer"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

new acm_pca.ACMPcaActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetCertificate">actionGetCertificate</a></code> | <code>string</code> | [Read] acm-pca:GetCertificate. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetCertificateAuthorityCertificate">actionGetCertificateAuthorityCertificate</a></code> | <code>string</code> | [Read] acm-pca:GetCertificateAuthorityCertificate. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetCertificateAuthorityCsr">actionGetCertificateAuthorityCsr</a></code> | <code>string</code> | [Read] acm-pca:GetCertificateAuthorityCsr. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetPolicy">actionGetPolicy</a></code> | <code>string</code> | [Read] acm-pca:GetPolicy. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthority">CreateCertificateAuthority</a></code> | <code>string</code> | [Write] acm-pca:CreateCertificateAuthority. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthorityAssociation">CreateCertificateAuthorityAssociation</a></code> | <code>string</code> | [Write] acm-pca:CreateCertificateAuthorityAssociation. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthorityAuditReport">CreateCertificateAuthorityAuditReport</a></code> | <code>string</code> | [Write] acm-pca:CreateCertificateAuthorityAuditReport. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthorityReplica">CreateCertificateAuthorityReplica</a></code> | <code>string</code> | [Write] acm-pca:CreateCertificateAuthorityReplica. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreatePermission">CreatePermission</a></code> | <code>string</code> | [PermissionManagement] acm-pca:CreatePermission. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeleteCertificateAuthority">DeleteCertificateAuthority</a></code> | <code>string</code> | [Write] acm-pca:DeleteCertificateAuthority. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeleteCertificateAuthorityAssociation">DeleteCertificateAuthorityAssociation</a></code> | <code>string</code> | [Write] acm-pca:DeleteCertificateAuthorityAssociation. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeletePermission">DeletePermission</a></code> | <code>string</code> | [PermissionManagement] acm-pca:DeletePermission. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeletePolicy">DeletePolicy</a></code> | <code>string</code> | [PermissionManagement] acm-pca:DeletePolicy. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.DescribeCertificateAuthority">DescribeCertificateAuthority</a></code> | <code>string</code> | [Read] acm-pca:DescribeCertificateAuthority. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.DescribeCertificateAuthorityAuditReport">DescribeCertificateAuthorityAuditReport</a></code> | <code>string</code> | [Read] acm-pca:DescribeCertificateAuthorityAuditReport. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.ImportCertificateAuthorityCertificate">ImportCertificateAuthorityCertificate</a></code> | <code>string</code> | [Write] acm-pca:ImportCertificateAuthorityCertificate. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.IssueCertificate">IssueCertificate</a></code> | <code>string</code> | [Write] acm-pca:IssueCertificate. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListCertificateAuthorities">ListCertificateAuthorities</a></code> | <code>string</code> | [List] acm-pca:ListCertificateAuthorities. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListCertificateAuthorityAssociations">ListCertificateAuthorityAssociations</a></code> | <code>string</code> | [List] acm-pca:ListCertificateAuthorityAssociations. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListCertificateAuthorityReplicas">ListCertificateAuthorityReplicas</a></code> | <code>string</code> | [List] acm-pca:ListCertificateAuthorityReplicas. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListPermissions">ListPermissions</a></code> | <code>string</code> | [Read] acm-pca:ListPermissions. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListTags">ListTags</a></code> | <code>string</code> | [Read] acm-pca:ListTags. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.PutPolicy">PutPolicy</a></code> | <code>string</code> | [PermissionManagement] acm-pca:PutPolicy. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.RestoreCertificateAuthority">RestoreCertificateAuthority</a></code> | <code>string</code> | [Write] acm-pca:RestoreCertificateAuthority. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.RevokeCertificate">RevokeCertificate</a></code> | <code>string</code> | [Write] acm-pca:RevokeCertificate. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.TagCertificateAuthority">TagCertificateAuthority</a></code> | <code>string</code> | [Tagging] acm-pca:TagCertificateAuthority. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.UntagCertificateAuthority">UntagCertificateAuthority</a></code> | <code>string</code> | [Tagging] acm-pca:UntagCertificateAuthority. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaActions.property.UpdateCertificateAuthority">UpdateCertificateAuthority</a></code> | <code>string</code> | [Write] acm-pca:UpdateCertificateAuthority. |

---

##### `actionGetCertificate`<sup>Required</sup> <a name="actionGetCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetCertificate"></a>

```typescript
public readonly actionGetCertificate: string;
```

- *Type:* string

[Read] acm-pca:GetCertificate.

---

##### `actionGetCertificateAuthorityCertificate`<sup>Required</sup> <a name="actionGetCertificateAuthorityCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetCertificateAuthorityCertificate"></a>

```typescript
public readonly actionGetCertificateAuthorityCertificate: string;
```

- *Type:* string

[Read] acm-pca:GetCertificateAuthorityCertificate.

---

##### `actionGetCertificateAuthorityCsr`<sup>Required</sup> <a name="actionGetCertificateAuthorityCsr" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetCertificateAuthorityCsr"></a>

```typescript
public readonly actionGetCertificateAuthorityCsr: string;
```

- *Type:* string

[Read] acm-pca:GetCertificateAuthorityCsr.

---

##### `actionGetPolicy`<sup>Required</sup> <a name="actionGetPolicy" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.actionGetPolicy"></a>

```typescript
public readonly actionGetPolicy: string;
```

- *Type:* string

[Read] acm-pca:GetPolicy.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `CreateCertificateAuthority`<sup>Required</sup> <a name="CreateCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthority"></a>

```typescript
public readonly CreateCertificateAuthority: string;
```

- *Type:* string

[Write] acm-pca:CreateCertificateAuthority.

---

##### `CreateCertificateAuthorityAssociation`<sup>Required</sup> <a name="CreateCertificateAuthorityAssociation" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthorityAssociation"></a>

```typescript
public readonly CreateCertificateAuthorityAssociation: string;
```

- *Type:* string

[Write] acm-pca:CreateCertificateAuthorityAssociation.

---

##### `CreateCertificateAuthorityAuditReport`<sup>Required</sup> <a name="CreateCertificateAuthorityAuditReport" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthorityAuditReport"></a>

```typescript
public readonly CreateCertificateAuthorityAuditReport: string;
```

- *Type:* string

[Write] acm-pca:CreateCertificateAuthorityAuditReport.

---

##### `CreateCertificateAuthorityReplica`<sup>Required</sup> <a name="CreateCertificateAuthorityReplica" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreateCertificateAuthorityReplica"></a>

```typescript
public readonly CreateCertificateAuthorityReplica: string;
```

- *Type:* string

[Write] acm-pca:CreateCertificateAuthorityReplica.

---

##### `CreatePermission`<sup>Required</sup> <a name="CreatePermission" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.CreatePermission"></a>

```typescript
public readonly CreatePermission: string;
```

- *Type:* string

[PermissionManagement] acm-pca:CreatePermission.

---

##### `DeleteCertificateAuthority`<sup>Required</sup> <a name="DeleteCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeleteCertificateAuthority"></a>

```typescript
public readonly DeleteCertificateAuthority: string;
```

- *Type:* string

[Write] acm-pca:DeleteCertificateAuthority.

---

##### `DeleteCertificateAuthorityAssociation`<sup>Required</sup> <a name="DeleteCertificateAuthorityAssociation" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeleteCertificateAuthorityAssociation"></a>

```typescript
public readonly DeleteCertificateAuthorityAssociation: string;
```

- *Type:* string

[Write] acm-pca:DeleteCertificateAuthorityAssociation.

---

##### `DeletePermission`<sup>Required</sup> <a name="DeletePermission" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeletePermission"></a>

```typescript
public readonly DeletePermission: string;
```

- *Type:* string

[PermissionManagement] acm-pca:DeletePermission.

---

##### `DeletePolicy`<sup>Required</sup> <a name="DeletePolicy" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.DeletePolicy"></a>

```typescript
public readonly DeletePolicy: string;
```

- *Type:* string

[PermissionManagement] acm-pca:DeletePolicy.

---

##### `DescribeCertificateAuthority`<sup>Required</sup> <a name="DescribeCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.DescribeCertificateAuthority"></a>

```typescript
public readonly DescribeCertificateAuthority: string;
```

- *Type:* string

[Read] acm-pca:DescribeCertificateAuthority.

---

##### `DescribeCertificateAuthorityAuditReport`<sup>Required</sup> <a name="DescribeCertificateAuthorityAuditReport" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.DescribeCertificateAuthorityAuditReport"></a>

```typescript
public readonly DescribeCertificateAuthorityAuditReport: string;
```

- *Type:* string

[Read] acm-pca:DescribeCertificateAuthorityAuditReport.

---

##### `ImportCertificateAuthorityCertificate`<sup>Required</sup> <a name="ImportCertificateAuthorityCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.ImportCertificateAuthorityCertificate"></a>

```typescript
public readonly ImportCertificateAuthorityCertificate: string;
```

- *Type:* string

[Write] acm-pca:ImportCertificateAuthorityCertificate.

---

##### `IssueCertificate`<sup>Required</sup> <a name="IssueCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.IssueCertificate"></a>

```typescript
public readonly IssueCertificate: string;
```

- *Type:* string

[Write] acm-pca:IssueCertificate.

---

##### `ListCertificateAuthorities`<sup>Required</sup> <a name="ListCertificateAuthorities" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListCertificateAuthorities"></a>

```typescript
public readonly ListCertificateAuthorities: string;
```

- *Type:* string

[List] acm-pca:ListCertificateAuthorities.

---

##### `ListCertificateAuthorityAssociations`<sup>Required</sup> <a name="ListCertificateAuthorityAssociations" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListCertificateAuthorityAssociations"></a>

```typescript
public readonly ListCertificateAuthorityAssociations: string;
```

- *Type:* string

[List] acm-pca:ListCertificateAuthorityAssociations.

---

##### `ListCertificateAuthorityReplicas`<sup>Required</sup> <a name="ListCertificateAuthorityReplicas" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListCertificateAuthorityReplicas"></a>

```typescript
public readonly ListCertificateAuthorityReplicas: string;
```

- *Type:* string

[List] acm-pca:ListCertificateAuthorityReplicas.

---

##### `ListPermissions`<sup>Required</sup> <a name="ListPermissions" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListPermissions"></a>

```typescript
public readonly ListPermissions: string;
```

- *Type:* string

[Read] acm-pca:ListPermissions.

---

##### `ListTags`<sup>Required</sup> <a name="ListTags" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.ListTags"></a>

```typescript
public readonly ListTags: string;
```

- *Type:* string

[Read] acm-pca:ListTags.

---

##### `PutPolicy`<sup>Required</sup> <a name="PutPolicy" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.PutPolicy"></a>

```typescript
public readonly PutPolicy: string;
```

- *Type:* string

[PermissionManagement] acm-pca:PutPolicy.

---

##### `RestoreCertificateAuthority`<sup>Required</sup> <a name="RestoreCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.RestoreCertificateAuthority"></a>

```typescript
public readonly RestoreCertificateAuthority: string;
```

- *Type:* string

[Write] acm-pca:RestoreCertificateAuthority.

---

##### `RevokeCertificate`<sup>Required</sup> <a name="RevokeCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.RevokeCertificate"></a>

```typescript
public readonly RevokeCertificate: string;
```

- *Type:* string

[Write] acm-pca:RevokeCertificate.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `TagCertificateAuthority`<sup>Required</sup> <a name="TagCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.TagCertificateAuthority"></a>

```typescript
public readonly TagCertificateAuthority: string;
```

- *Type:* string

[Tagging] acm-pca:TagCertificateAuthority.

---

##### `UntagCertificateAuthority`<sup>Required</sup> <a name="UntagCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.UntagCertificateAuthority"></a>

```typescript
public readonly UntagCertificateAuthority: string;
```

- *Type:* string

[Tagging] acm-pca:UntagCertificateAuthority.

---

##### `UpdateCertificateAuthority`<sup>Required</sup> <a name="UpdateCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaActions.property.UpdateCertificateAuthority"></a>

```typescript
public readonly UpdateCertificateAuthority: string;
```

- *Type:* string

[Write] acm-pca:UpdateCertificateAuthority.

---

### ACMPcaConditions <a name="ACMPcaConditions" id="@cdk_utils/iam.acm_pca.ACMPcaConditions"></a>

Condition key constants and builders for acm-pca.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.Initializer"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

new acm_pca.ACMPcaConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.replicaRegion">replicaRegion</a></code> | Generates a condition block for `acm-pca:ReplicaRegion`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.templateARN">templateARN</a></code> | Generates a condition block for `acm-pca:TemplateArn`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCa">x509ExtBasicConstraintsCa</a></code> | Generates a condition block for `acm-pca:x509Ext/BasicConstraints/CA`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCritical">x509ExtBasicConstraintsCritical</a></code> | Generates a condition block for `acm-pca:x509Ext/BasicConstraints/critical`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPathLen">x509ExtBasicConstraintsPathLen</a></code> | Generates a condition block for `acm-pca:x509Ext/BasicConstraints/pathLen`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPresent">x509ExtBasicConstraintsPresent</a></code> | Generates a condition block for `acm-pca:x509Ext/BasicConstraints/present`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsage">x509ExtExtendedKeyUsage</a></code> | Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCount">x509ExtExtendedKeyUsageCount</a></code> | Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/count`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCritical">x509ExtExtendedKeyUsageCritical</a></code> | Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/critical`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsagePresent">x509ExtExtendedKeyUsagePresent</a></code> | Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/present`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsage">x509ExtKeyUsage</a></code> | Generates a condition block for `acm-pca:x509Ext/KeyUsage`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsageCritical">x509ExtKeyUsageCritical</a></code> | Generates a condition block for `acm-pca:x509Ext/KeyUsage/critical`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsagePresent">x509ExtKeyUsagePresent</a></code> | Generates a condition block for `acm-pca:x509Ext/KeyUsage/present`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyAlgorithm">x509KeyAlgorithm</a></code> | Generates a condition block for `acm-pca:x509Key/algorithm`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyCurve">x509KeyCurve</a></code> | Generates a condition block for `acm-pca:x509Key/curve`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyNamedCurve">x509KeyNamedCurve</a></code> | Generates a condition block for `acm-pca:x509Key/namedCurve`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeySize">x509KeySize</a></code> | Generates a condition block for `acm-pca:x509Key/size`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanCount">x509SanCount</a></code> | Generates a condition block for `acm-pca:x509SAN/count`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanCritical">x509SanCritical</a></code> | Generates a condition block for `acm-pca:x509SAN/critical`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanDNS">x509SanDNS</a></code> | Generates a condition block for `acm-pca:x509SAN/DNS`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanIP">x509SanIP</a></code> | Generates a condition block for `acm-pca:x509SAN/IP`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanNameCn">x509SanNameCn</a></code> | Generates a condition block for `acm-pca:x509SAN/Name/CN`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanOtherName">x509SanOtherName</a></code> | Generates a condition block for `acm-pca:x509SAN/OtherName/${OID}`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanPresent">x509SanPresent</a></code> | Generates a condition block for `acm-pca:x509SAN/present`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanRfc822">x509SanRfc822</a></code> | Generates a condition block for `acm-pca:x509SAN/RFC822`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanURI">x509SanURI</a></code> | Generates a condition block for `acm-pca:x509SAN/URI`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SignatureAlgorithm">x509SignatureAlgorithm</a></code> | Generates a condition block for `acm-pca:x509Signature/algorithm`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectC">x509SubjectC</a></code> | Generates a condition block for `acm-pca:x509Subject/C`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectCn">x509SubjectCn</a></code> | Generates a condition block for `acm-pca:x509Subject/CN`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectEmpty">x509SubjectEmpty</a></code> | Generates a condition block for `acm-pca:x509Subject/empty`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectO">x509SubjectO</a></code> | Generates a condition block for `acm-pca:x509Subject/O`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectOu">x509SubjectOu</a></code> | Generates a condition block for `acm-pca:x509Subject/OU`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityDurationDays">x509ValidityDurationDays</a></code> | Generates a condition block for `acm-pca:x509Validity/durationDays`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityDurationHours">x509ValidityDurationHours</a></code> | Generates a condition block for `acm-pca:x509Validity/durationHours`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityNotAfter">x509ValidityNotAfter</a></code> | Generates a condition block for `acm-pca:x509Validity/notAfter`. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityNotBefore">x509ValidityNotBefore</a></code> | Generates a condition block for `acm-pca:x509Validity/notBefore`. |

---

##### `replicaRegion` <a name="replicaRegion" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.replicaRegion"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.replicaRegion(value: string)
```

Generates a condition block for `acm-pca:ReplicaRegion`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.replicaRegion.parameter.value"></a>

- *Type:* string

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.requestTag"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.resourceTag"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.tagKeys"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---

##### `templateARN` <a name="templateARN" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.templateARN"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.templateARN(value: string)
```

Generates a condition block for `acm-pca:TemplateArn`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.templateARN.parameter.value"></a>

- *Type:* string

---

##### `x509ExtBasicConstraintsCa` <a name="x509ExtBasicConstraintsCa" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCa"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCa(value: boolean)
```

Generates a condition block for `acm-pca:x509Ext/BasicConstraints/CA`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCa.parameter.value"></a>

- *Type:* boolean

---

##### `x509ExtBasicConstraintsCritical` <a name="x509ExtBasicConstraintsCritical" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCritical"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCritical(value: boolean)
```

Generates a condition block for `acm-pca:x509Ext/BasicConstraints/critical`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsCritical.parameter.value"></a>

- *Type:* boolean

---

##### `x509ExtBasicConstraintsPathLen` <a name="x509ExtBasicConstraintsPathLen" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPathLen"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPathLen(value: number)
```

Generates a condition block for `acm-pca:x509Ext/BasicConstraints/pathLen`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPathLen.parameter.value"></a>

- *Type:* number

---

##### `x509ExtBasicConstraintsPresent` <a name="x509ExtBasicConstraintsPresent" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPresent"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPresent(value: boolean)
```

Generates a condition block for `acm-pca:x509Ext/BasicConstraints/present`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtBasicConstraintsPresent.parameter.value"></a>

- *Type:* boolean

---

##### `x509ExtExtendedKeyUsage` <a name="x509ExtExtendedKeyUsage" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsage"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsage(values: string[])
```

Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsage.parameter.values"></a>

- *Type:* string[]

---

##### `x509ExtExtendedKeyUsageCount` <a name="x509ExtExtendedKeyUsageCount" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCount"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCount(value: number)
```

Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/count`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCount.parameter.value"></a>

- *Type:* number

---

##### `x509ExtExtendedKeyUsageCritical` <a name="x509ExtExtendedKeyUsageCritical" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCritical"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCritical(value: boolean)
```

Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/critical`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsageCritical.parameter.value"></a>

- *Type:* boolean

---

##### `x509ExtExtendedKeyUsagePresent` <a name="x509ExtExtendedKeyUsagePresent" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsagePresent"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsagePresent(value: boolean)
```

Generates a condition block for `acm-pca:x509Ext/ExtendedKeyUsage/present`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtExtendedKeyUsagePresent.parameter.value"></a>

- *Type:* boolean

---

##### `x509ExtKeyUsage` <a name="x509ExtKeyUsage" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsage"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtKeyUsage(values: string[])
```

Generates a condition block for `acm-pca:x509Ext/KeyUsage`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsage.parameter.values"></a>

- *Type:* string[]

---

##### `x509ExtKeyUsageCritical` <a name="x509ExtKeyUsageCritical" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsageCritical"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtKeyUsageCritical(value: boolean)
```

Generates a condition block for `acm-pca:x509Ext/KeyUsage/critical`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsageCritical.parameter.value"></a>

- *Type:* boolean

---

##### `x509ExtKeyUsagePresent` <a name="x509ExtKeyUsagePresent" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsagePresent"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ExtKeyUsagePresent(value: boolean)
```

Generates a condition block for `acm-pca:x509Ext/KeyUsage/present`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ExtKeyUsagePresent.parameter.value"></a>

- *Type:* boolean

---

##### `x509KeyAlgorithm` <a name="x509KeyAlgorithm" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyAlgorithm"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509KeyAlgorithm(value: string)
```

Generates a condition block for `acm-pca:x509Key/algorithm`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyAlgorithm.parameter.value"></a>

- *Type:* string

---

##### `x509KeyCurve` <a name="x509KeyCurve" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyCurve"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509KeyCurve(value: string)
```

Generates a condition block for `acm-pca:x509Key/curve`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyCurve.parameter.value"></a>

- *Type:* string

---

##### `x509KeyNamedCurve` <a name="x509KeyNamedCurve" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyNamedCurve"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509KeyNamedCurve(value: boolean)
```

Generates a condition block for `acm-pca:x509Key/namedCurve`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeyNamedCurve.parameter.value"></a>

- *Type:* boolean

---

##### `x509KeySize` <a name="x509KeySize" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeySize"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509KeySize(value: number)
```

Generates a condition block for `acm-pca:x509Key/size`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509KeySize.parameter.value"></a>

- *Type:* number

---

##### `x509SanCount` <a name="x509SanCount" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanCount"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanCount(value: number)
```

Generates a condition block for `acm-pca:x509SAN/count`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanCount.parameter.value"></a>

- *Type:* number

---

##### `x509SanCritical` <a name="x509SanCritical" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanCritical"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanCritical(value: boolean)
```

Generates a condition block for `acm-pca:x509SAN/critical`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanCritical.parameter.value"></a>

- *Type:* boolean

---

##### `x509SanDNS` <a name="x509SanDNS" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanDNS"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanDNS(values: string[])
```

Generates a condition block for `acm-pca:x509SAN/DNS`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanDNS.parameter.values"></a>

- *Type:* string[]

---

##### `x509SanIP` <a name="x509SanIP" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanIP"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanIP(value: string)
```

Generates a condition block for `acm-pca:x509SAN/IP`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanIP.parameter.value"></a>

- *Type:* string

---

##### `x509SanNameCn` <a name="x509SanNameCn" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanNameCn"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanNameCn(values: string[])
```

Generates a condition block for `acm-pca:x509SAN/Name/CN`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanNameCn.parameter.values"></a>

- *Type:* string[]

---

##### `x509SanOtherName` <a name="x509SanOtherName" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanOtherName"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanOtherName(values: string[])
```

Generates a condition block for `acm-pca:x509SAN/OtherName/${OID}`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanOtherName.parameter.values"></a>

- *Type:* string[]

---

##### `x509SanPresent` <a name="x509SanPresent" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanPresent"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanPresent(value: boolean)
```

Generates a condition block for `acm-pca:x509SAN/present`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanPresent.parameter.value"></a>

- *Type:* boolean

---

##### `x509SanRfc822` <a name="x509SanRfc822" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanRfc822"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanRfc822(values: string[])
```

Generates a condition block for `acm-pca:x509SAN/RFC822`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanRfc822.parameter.values"></a>

- *Type:* string[]

---

##### `x509SanURI` <a name="x509SanURI" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanURI"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SanURI(values: string[])
```

Generates a condition block for `acm-pca:x509SAN/URI`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SanURI.parameter.values"></a>

- *Type:* string[]

---

##### `x509SignatureAlgorithm` <a name="x509SignatureAlgorithm" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SignatureAlgorithm"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SignatureAlgorithm(value: string)
```

Generates a condition block for `acm-pca:x509Signature/algorithm`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SignatureAlgorithm.parameter.value"></a>

- *Type:* string

---

##### `x509SubjectC` <a name="x509SubjectC" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectC"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SubjectC(values: string[])
```

Generates a condition block for `acm-pca:x509Subject/C`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectC.parameter.values"></a>

- *Type:* string[]

---

##### `x509SubjectCn` <a name="x509SubjectCn" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectCn"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SubjectCn(values: string[])
```

Generates a condition block for `acm-pca:x509Subject/CN`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectCn.parameter.values"></a>

- *Type:* string[]

---

##### `x509SubjectEmpty` <a name="x509SubjectEmpty" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectEmpty"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SubjectEmpty(value: boolean)
```

Generates a condition block for `acm-pca:x509Subject/empty`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectEmpty.parameter.value"></a>

- *Type:* boolean

---

##### `x509SubjectO` <a name="x509SubjectO" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectO"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SubjectO(values: string[])
```

Generates a condition block for `acm-pca:x509Subject/O`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectO.parameter.values"></a>

- *Type:* string[]

---

##### `x509SubjectOu` <a name="x509SubjectOu" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectOu"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509SubjectOu(values: string[])
```

Generates a condition block for `acm-pca:x509Subject/OU`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509SubjectOu.parameter.values"></a>

- *Type:* string[]

---

##### `x509ValidityDurationDays` <a name="x509ValidityDurationDays" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityDurationDays"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ValidityDurationDays(value: number)
```

Generates a condition block for `acm-pca:x509Validity/durationDays`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityDurationDays.parameter.value"></a>

- *Type:* number

---

##### `x509ValidityDurationHours` <a name="x509ValidityDurationHours" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityDurationHours"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ValidityDurationHours(value: number)
```

Generates a condition block for `acm-pca:x509Validity/durationHours`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityDurationHours.parameter.value"></a>

- *Type:* number

---

##### `x509ValidityNotAfter` <a name="x509ValidityNotAfter" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityNotAfter"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ValidityNotAfter(value: string)
```

Generates a condition block for `acm-pca:x509Validity/notAfter`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityNotAfter.parameter.value"></a>

- *Type:* string

---

##### `x509ValidityNotBefore` <a name="x509ValidityNotBefore" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityNotBefore"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaConditions.x509ValidityNotBefore(value: string)
```

Generates a condition block for `acm-pca:x509Validity/notBefore`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.x509ValidityNotBefore.parameter.value"></a>

- *Type:* string

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.CreateCertificateAuthorityConditionKeys">CreateCertificateAuthorityConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateCertificateAuthority action. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.CreateCertificateAuthorityReplicaConditionKeys">CreateCertificateAuthorityReplicaConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateCertificateAuthorityReplica action. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.IssueCertificateConditionKeys">IssueCertificateConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the IssueCertificate action. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.REPLICA_REGION">REPLICA_REGION</a></code> | <code>string</code> | Condition key: acm-pca:ReplicaRegion (String). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.TagCertificateAuthorityConditionKeys">TagCertificateAuthorityConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagCertificateAuthority action. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.TEMPLATE_ARN">TEMPLATE_ARN</a></code> | <code>string</code> | Condition key: acm-pca:TemplateArn (ARN). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.UntagCertificateAuthorityConditionKeys">UntagCertificateAuthorityConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagCertificateAuthority action. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_CA">X509_EXT_BASIC_CONSTRAINTS_CA</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/BasicConstraints/CA (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_CRITICAL">X509_EXT_BASIC_CONSTRAINTS_CRITICAL</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/BasicConstraints/critical (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_PATH_LEN">X509_EXT_BASIC_CONSTRAINTS_PATH_LEN</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/BasicConstraints/pathLen (Numeric). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_PRESENT">X509_EXT_BASIC_CONSTRAINTS_PRESENT</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/BasicConstraints/present (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE">X509_EXT_EXTENDED_KEY_USAGE</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/ExtendedKeyUsage (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE_COUNT">X509_EXT_EXTENDED_KEY_USAGE_COUNT</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/ExtendedKeyUsage/count (Numeric). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE_CRITICAL">X509_EXT_EXTENDED_KEY_USAGE_CRITICAL</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/ExtendedKeyUsage/critical (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE_PRESENT">X509_EXT_EXTENDED_KEY_USAGE_PRESENT</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/ExtendedKeyUsage/present (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_KEY_USAGE">X509_EXT_KEY_USAGE</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/KeyUsage (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_KEY_USAGE_CRITICAL">X509_EXT_KEY_USAGE_CRITICAL</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/KeyUsage/critical (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_KEY_USAGE_PRESENT">X509_EXT_KEY_USAGE_PRESENT</a></code> | <code>string</code> | Condition key: acm-pca:x509Ext/KeyUsage/present (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_ALGORITHM">X509_KEY_ALGORITHM</a></code> | <code>string</code> | Condition key: acm-pca:x509Key/algorithm (String). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_CURVE">X509_KEY_CURVE</a></code> | <code>string</code> | Condition key: acm-pca:x509Key/curve (String). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_NAMED_CURVE">X509_KEY_NAMED_CURVE</a></code> | <code>string</code> | Condition key: acm-pca:x509Key/namedCurve (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_SIZE">X509_KEY_SIZE</a></code> | <code>string</code> | Condition key: acm-pca:x509Key/size (Numeric). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_COUNT">X509_SAN_COUNT</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/count (Numeric). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_CRITICAL">X509_SAN_CRITICAL</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/critical (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_DNS">X509_SAN_DNS</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/DNS (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_IP">X509_SAN_IP</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/IP (ArrayOfIPAddress). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_NAME_CN">X509_SAN_NAME_CN</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/Name/CN (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_OTHER_NAME">X509_SAN_OTHER_NAME</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/OtherName/${OID} (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_PRESENT">X509_SAN_PRESENT</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/present (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_RFC822">X509_SAN_RFC822</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/RFC822 (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_URI">X509_SAN_URI</a></code> | <code>string</code> | Condition key: acm-pca:x509SAN/URI (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SIGNATURE_ALGORITHM">X509_SIGNATURE_ALGORITHM</a></code> | <code>string</code> | Condition key: acm-pca:x509Signature/algorithm (String). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_C">X509_SUBJECT_C</a></code> | <code>string</code> | Condition key: acm-pca:x509Subject/C (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_CN">X509_SUBJECT_CN</a></code> | <code>string</code> | Condition key: acm-pca:x509Subject/CN (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_EMPTY">X509_SUBJECT_EMPTY</a></code> | <code>string</code> | Condition key: acm-pca:x509Subject/empty (Bool). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_O">X509_SUBJECT_O</a></code> | <code>string</code> | Condition key: acm-pca:x509Subject/O (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_OU">X509_SUBJECT_OU</a></code> | <code>string</code> | Condition key: acm-pca:x509Subject/OU (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_DURATION_DAYS">X509_VALIDITY_DURATION_DAYS</a></code> | <code>string</code> | Condition key: acm-pca:x509Validity/durationDays (Numeric). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_DURATION_HOURS">X509_VALIDITY_DURATION_HOURS</a></code> | <code>string</code> | Condition key: acm-pca:x509Validity/durationHours (Numeric). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_NOT_AFTER">X509_VALIDITY_NOT_AFTER</a></code> | <code>string</code> | Condition key: acm-pca:x509Validity/notAfter (Date). |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_NOT_BEFORE">X509_VALIDITY_NOT_BEFORE</a></code> | <code>string</code> | Condition key: acm-pca:x509Validity/notBefore (Date). |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateCertificateAuthorityConditionKeys`<sup>Required</sup> <a name="CreateCertificateAuthorityConditionKeys" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.CreateCertificateAuthorityConditionKeys"></a>

```typescript
public readonly CreateCertificateAuthorityConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateCertificateAuthority action.

---

##### `CreateCertificateAuthorityReplicaConditionKeys`<sup>Required</sup> <a name="CreateCertificateAuthorityReplicaConditionKeys" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.CreateCertificateAuthorityReplicaConditionKeys"></a>

```typescript
public readonly CreateCertificateAuthorityReplicaConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateCertificateAuthorityReplica action.

---

##### `IssueCertificateConditionKeys`<sup>Required</sup> <a name="IssueCertificateConditionKeys" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.IssueCertificateConditionKeys"></a>

```typescript
public readonly IssueCertificateConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the IssueCertificate action.

---

##### `REPLICA_REGION`<sup>Required</sup> <a name="REPLICA_REGION" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.REPLICA_REGION"></a>

```typescript
public readonly REPLICA_REGION: string;
```

- *Type:* string

Condition key: acm-pca:ReplicaRegion (String).

---

##### `TagCertificateAuthorityConditionKeys`<sup>Required</sup> <a name="TagCertificateAuthorityConditionKeys" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.TagCertificateAuthorityConditionKeys"></a>

```typescript
public readonly TagCertificateAuthorityConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagCertificateAuthority action.

---

##### `TEMPLATE_ARN`<sup>Required</sup> <a name="TEMPLATE_ARN" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.TEMPLATE_ARN"></a>

```typescript
public readonly TEMPLATE_ARN: string;
```

- *Type:* string

Condition key: acm-pca:TemplateArn (ARN).

---

##### `UntagCertificateAuthorityConditionKeys`<sup>Required</sup> <a name="UntagCertificateAuthorityConditionKeys" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.UntagCertificateAuthorityConditionKeys"></a>

```typescript
public readonly UntagCertificateAuthorityConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagCertificateAuthority action.

---

##### `X509_EXT_BASIC_CONSTRAINTS_CA`<sup>Required</sup> <a name="X509_EXT_BASIC_CONSTRAINTS_CA" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_CA"></a>

```typescript
public readonly X509_EXT_BASIC_CONSTRAINTS_CA: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/BasicConstraints/CA (Bool).

---

##### `X509_EXT_BASIC_CONSTRAINTS_CRITICAL`<sup>Required</sup> <a name="X509_EXT_BASIC_CONSTRAINTS_CRITICAL" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_CRITICAL"></a>

```typescript
public readonly X509_EXT_BASIC_CONSTRAINTS_CRITICAL: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/BasicConstraints/critical (Bool).

---

##### `X509_EXT_BASIC_CONSTRAINTS_PATH_LEN`<sup>Required</sup> <a name="X509_EXT_BASIC_CONSTRAINTS_PATH_LEN" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_PATH_LEN"></a>

```typescript
public readonly X509_EXT_BASIC_CONSTRAINTS_PATH_LEN: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/BasicConstraints/pathLen (Numeric).

---

##### `X509_EXT_BASIC_CONSTRAINTS_PRESENT`<sup>Required</sup> <a name="X509_EXT_BASIC_CONSTRAINTS_PRESENT" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_BASIC_CONSTRAINTS_PRESENT"></a>

```typescript
public readonly X509_EXT_BASIC_CONSTRAINTS_PRESENT: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/BasicConstraints/present (Bool).

---

##### `X509_EXT_EXTENDED_KEY_USAGE`<sup>Required</sup> <a name="X509_EXT_EXTENDED_KEY_USAGE" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE"></a>

```typescript
public readonly X509_EXT_EXTENDED_KEY_USAGE: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/ExtendedKeyUsage (ArrayOfString).

---

##### `X509_EXT_EXTENDED_KEY_USAGE_COUNT`<sup>Required</sup> <a name="X509_EXT_EXTENDED_KEY_USAGE_COUNT" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE_COUNT"></a>

```typescript
public readonly X509_EXT_EXTENDED_KEY_USAGE_COUNT: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/ExtendedKeyUsage/count (Numeric).

---

##### `X509_EXT_EXTENDED_KEY_USAGE_CRITICAL`<sup>Required</sup> <a name="X509_EXT_EXTENDED_KEY_USAGE_CRITICAL" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE_CRITICAL"></a>

```typescript
public readonly X509_EXT_EXTENDED_KEY_USAGE_CRITICAL: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/ExtendedKeyUsage/critical (Bool).

---

##### `X509_EXT_EXTENDED_KEY_USAGE_PRESENT`<sup>Required</sup> <a name="X509_EXT_EXTENDED_KEY_USAGE_PRESENT" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_EXTENDED_KEY_USAGE_PRESENT"></a>

```typescript
public readonly X509_EXT_EXTENDED_KEY_USAGE_PRESENT: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/ExtendedKeyUsage/present (Bool).

---

##### `X509_EXT_KEY_USAGE`<sup>Required</sup> <a name="X509_EXT_KEY_USAGE" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_KEY_USAGE"></a>

```typescript
public readonly X509_EXT_KEY_USAGE: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/KeyUsage (ArrayOfString).

---

##### `X509_EXT_KEY_USAGE_CRITICAL`<sup>Required</sup> <a name="X509_EXT_KEY_USAGE_CRITICAL" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_KEY_USAGE_CRITICAL"></a>

```typescript
public readonly X509_EXT_KEY_USAGE_CRITICAL: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/KeyUsage/critical (Bool).

---

##### `X509_EXT_KEY_USAGE_PRESENT`<sup>Required</sup> <a name="X509_EXT_KEY_USAGE_PRESENT" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_EXT_KEY_USAGE_PRESENT"></a>

```typescript
public readonly X509_EXT_KEY_USAGE_PRESENT: string;
```

- *Type:* string

Condition key: acm-pca:x509Ext/KeyUsage/present (Bool).

---

##### `X509_KEY_ALGORITHM`<sup>Required</sup> <a name="X509_KEY_ALGORITHM" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_ALGORITHM"></a>

```typescript
public readonly X509_KEY_ALGORITHM: string;
```

- *Type:* string

Condition key: acm-pca:x509Key/algorithm (String).

---

##### `X509_KEY_CURVE`<sup>Required</sup> <a name="X509_KEY_CURVE" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_CURVE"></a>

```typescript
public readonly X509_KEY_CURVE: string;
```

- *Type:* string

Condition key: acm-pca:x509Key/curve (String).

---

##### `X509_KEY_NAMED_CURVE`<sup>Required</sup> <a name="X509_KEY_NAMED_CURVE" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_NAMED_CURVE"></a>

```typescript
public readonly X509_KEY_NAMED_CURVE: string;
```

- *Type:* string

Condition key: acm-pca:x509Key/namedCurve (Bool).

---

##### `X509_KEY_SIZE`<sup>Required</sup> <a name="X509_KEY_SIZE" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_KEY_SIZE"></a>

```typescript
public readonly X509_KEY_SIZE: string;
```

- *Type:* string

Condition key: acm-pca:x509Key/size (Numeric).

---

##### `X509_SAN_COUNT`<sup>Required</sup> <a name="X509_SAN_COUNT" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_COUNT"></a>

```typescript
public readonly X509_SAN_COUNT: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/count (Numeric).

---

##### `X509_SAN_CRITICAL`<sup>Required</sup> <a name="X509_SAN_CRITICAL" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_CRITICAL"></a>

```typescript
public readonly X509_SAN_CRITICAL: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/critical (Bool).

---

##### `X509_SAN_DNS`<sup>Required</sup> <a name="X509_SAN_DNS" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_DNS"></a>

```typescript
public readonly X509_SAN_DNS: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/DNS (ArrayOfString).

---

##### `X509_SAN_IP`<sup>Required</sup> <a name="X509_SAN_IP" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_IP"></a>

```typescript
public readonly X509_SAN_IP: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/IP (ArrayOfIPAddress).

---

##### `X509_SAN_NAME_CN`<sup>Required</sup> <a name="X509_SAN_NAME_CN" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_NAME_CN"></a>

```typescript
public readonly X509_SAN_NAME_CN: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/Name/CN (ArrayOfString).

---

##### `X509_SAN_OTHER_NAME`<sup>Required</sup> <a name="X509_SAN_OTHER_NAME" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_OTHER_NAME"></a>

```typescript
public readonly X509_SAN_OTHER_NAME: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/OtherName/${OID} (ArrayOfString).

---

##### `X509_SAN_PRESENT`<sup>Required</sup> <a name="X509_SAN_PRESENT" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_PRESENT"></a>

```typescript
public readonly X509_SAN_PRESENT: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/present (Bool).

---

##### `X509_SAN_RFC822`<sup>Required</sup> <a name="X509_SAN_RFC822" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_RFC822"></a>

```typescript
public readonly X509_SAN_RFC822: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/RFC822 (ArrayOfString).

---

##### `X509_SAN_URI`<sup>Required</sup> <a name="X509_SAN_URI" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SAN_URI"></a>

```typescript
public readonly X509_SAN_URI: string;
```

- *Type:* string

Condition key: acm-pca:x509SAN/URI (ArrayOfString).

---

##### `X509_SIGNATURE_ALGORITHM`<sup>Required</sup> <a name="X509_SIGNATURE_ALGORITHM" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SIGNATURE_ALGORITHM"></a>

```typescript
public readonly X509_SIGNATURE_ALGORITHM: string;
```

- *Type:* string

Condition key: acm-pca:x509Signature/algorithm (String).

---

##### `X509_SUBJECT_C`<sup>Required</sup> <a name="X509_SUBJECT_C" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_C"></a>

```typescript
public readonly X509_SUBJECT_C: string;
```

- *Type:* string

Condition key: acm-pca:x509Subject/C (ArrayOfString).

---

##### `X509_SUBJECT_CN`<sup>Required</sup> <a name="X509_SUBJECT_CN" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_CN"></a>

```typescript
public readonly X509_SUBJECT_CN: string;
```

- *Type:* string

Condition key: acm-pca:x509Subject/CN (ArrayOfString).

---

##### `X509_SUBJECT_EMPTY`<sup>Required</sup> <a name="X509_SUBJECT_EMPTY" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_EMPTY"></a>

```typescript
public readonly X509_SUBJECT_EMPTY: string;
```

- *Type:* string

Condition key: acm-pca:x509Subject/empty (Bool).

---

##### `X509_SUBJECT_O`<sup>Required</sup> <a name="X509_SUBJECT_O" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_O"></a>

```typescript
public readonly X509_SUBJECT_O: string;
```

- *Type:* string

Condition key: acm-pca:x509Subject/O (ArrayOfString).

---

##### `X509_SUBJECT_OU`<sup>Required</sup> <a name="X509_SUBJECT_OU" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_SUBJECT_OU"></a>

```typescript
public readonly X509_SUBJECT_OU: string;
```

- *Type:* string

Condition key: acm-pca:x509Subject/OU (ArrayOfString).

---

##### `X509_VALIDITY_DURATION_DAYS`<sup>Required</sup> <a name="X509_VALIDITY_DURATION_DAYS" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_DURATION_DAYS"></a>

```typescript
public readonly X509_VALIDITY_DURATION_DAYS: string;
```

- *Type:* string

Condition key: acm-pca:x509Validity/durationDays (Numeric).

---

##### `X509_VALIDITY_DURATION_HOURS`<sup>Required</sup> <a name="X509_VALIDITY_DURATION_HOURS" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_DURATION_HOURS"></a>

```typescript
public readonly X509_VALIDITY_DURATION_HOURS: string;
```

- *Type:* string

Condition key: acm-pca:x509Validity/durationHours (Numeric).

---

##### `X509_VALIDITY_NOT_AFTER`<sup>Required</sup> <a name="X509_VALIDITY_NOT_AFTER" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_NOT_AFTER"></a>

```typescript
public readonly X509_VALIDITY_NOT_AFTER: string;
```

- *Type:* string

Condition key: acm-pca:x509Validity/notAfter (Date).

---

##### `X509_VALIDITY_NOT_BEFORE`<sup>Required</sup> <a name="X509_VALIDITY_NOT_BEFORE" id="@cdk_utils/iam.acm_pca.ACMPcaConditions.property.X509_VALIDITY_NOT_BEFORE"></a>

```typescript
public readonly X509_VALIDITY_NOT_BEFORE: string;
```

- *Type:* string

Condition key: acm-pca:x509Validity/notBefore (Date).

---

### ACMPcaOperations <a name="ACMPcaOperations" id="@cdk_utils/iam.acm_pca.ACMPcaOperations"></a>

API operation to required IAM actions mapping for acm-pca.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.Initializer"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

new acm_pca.ACMPcaOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.BatchCreateCertificateAuthorityReplica">BatchCreateCertificateAuthorityReplica</a></code> | <code>string[]</code> | IAM actions required for the BatchCreateCertificateAuthorityReplica API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthority">CreateCertificateAuthority</a></code> | <code>string[]</code> | IAM actions required for the CreateCertificateAuthority API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthorityAssociation">CreateCertificateAuthorityAssociation</a></code> | <code>string[]</code> | IAM actions required for the CreateCertificateAuthorityAssociation API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthorityAuditReport">CreateCertificateAuthorityAuditReport</a></code> | <code>string[]</code> | IAM actions required for the CreateCertificateAuthorityAuditReport API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthorityReplica">CreateCertificateAuthorityReplica</a></code> | <code>string[]</code> | IAM actions required for the CreateCertificateAuthorityReplica API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreatePermission">CreatePermission</a></code> | <code>string[]</code> | IAM actions required for the CreatePermission API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeleteCertificateAuthority">DeleteCertificateAuthority</a></code> | <code>string[]</code> | IAM actions required for the DeleteCertificateAuthority API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeleteCertificateAuthorityAssociation">DeleteCertificateAuthorityAssociation</a></code> | <code>string[]</code> | IAM actions required for the DeleteCertificateAuthorityAssociation API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeletePermission">DeletePermission</a></code> | <code>string[]</code> | IAM actions required for the DeletePermission API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeletePolicy">DeletePolicy</a></code> | <code>string[]</code> | IAM actions required for the DeletePolicy API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DescribeCertificateAuthority">DescribeCertificateAuthority</a></code> | <code>string[]</code> | IAM actions required for the DescribeCertificateAuthority API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DescribeCertificateAuthorityAuditReport">DescribeCertificateAuthorityAuditReport</a></code> | <code>string[]</code> | IAM actions required for the DescribeCertificateAuthorityAuditReport API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ImportCertificateAuthorityCertificate">ImportCertificateAuthorityCertificate</a></code> | <code>string[]</code> | IAM actions required for the ImportCertificateAuthorityCertificate API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.IssueCertificate">IssueCertificate</a></code> | <code>string[]</code> | IAM actions required for the IssueCertificate API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListCertificateAuthorities">ListCertificateAuthorities</a></code> | <code>string[]</code> | IAM actions required for the ListCertificateAuthorities API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListCertificateAuthorityAssociations">ListCertificateAuthorityAssociations</a></code> | <code>string[]</code> | IAM actions required for the ListCertificateAuthorityAssociations API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListCertificateAuthorityReplicas">ListCertificateAuthorityReplicas</a></code> | <code>string[]</code> | IAM actions required for the ListCertificateAuthorityReplicas API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListPermissions">ListPermissions</a></code> | <code>string[]</code> | IAM actions required for the ListPermissions API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListTags">ListTags</a></code> | <code>string[]</code> | IAM actions required for the ListTags API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetCertificate">opGetCertificate</a></code> | <code>string[]</code> | IAM actions required for the GetCertificate API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetCertificateAuthorityCertificate">opGetCertificateAuthorityCertificate</a></code> | <code>string[]</code> | IAM actions required for the GetCertificateAuthorityCertificate API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetCertificateAuthorityCsr">opGetCertificateAuthorityCsr</a></code> | <code>string[]</code> | IAM actions required for the GetCertificateAuthorityCsr API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetPolicy">opGetPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetPolicy API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.PutPolicy">PutPolicy</a></code> | <code>string[]</code> | IAM actions required for the PutPolicy API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.RestoreCertificateAuthority">RestoreCertificateAuthority</a></code> | <code>string[]</code> | IAM actions required for the RestoreCertificateAuthority API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.RevokeCertificate">RevokeCertificate</a></code> | <code>string[]</code> | IAM actions required for the RevokeCertificate API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.TagCertificateAuthority">TagCertificateAuthority</a></code> | <code>string[]</code> | IAM actions required for the TagCertificateAuthority API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.UntagCertificateAuthority">UntagCertificateAuthority</a></code> | <code>string[]</code> | IAM actions required for the UntagCertificateAuthority API call. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaOperations.property.UpdateCertificateAuthority">UpdateCertificateAuthority</a></code> | <code>string[]</code> | IAM actions required for the UpdateCertificateAuthority API call. |

---

##### `BatchCreateCertificateAuthorityReplica`<sup>Required</sup> <a name="BatchCreateCertificateAuthorityReplica" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.BatchCreateCertificateAuthorityReplica"></a>

```typescript
public readonly BatchCreateCertificateAuthorityReplica: string[];
```

- *Type:* string[]

IAM actions required for the BatchCreateCertificateAuthorityReplica API call.

---

##### `CreateCertificateAuthority`<sup>Required</sup> <a name="CreateCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthority"></a>

```typescript
public readonly CreateCertificateAuthority: string[];
```

- *Type:* string[]

IAM actions required for the CreateCertificateAuthority API call.

---

##### `CreateCertificateAuthorityAssociation`<sup>Required</sup> <a name="CreateCertificateAuthorityAssociation" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthorityAssociation"></a>

```typescript
public readonly CreateCertificateAuthorityAssociation: string[];
```

- *Type:* string[]

IAM actions required for the CreateCertificateAuthorityAssociation API call.

---

##### `CreateCertificateAuthorityAuditReport`<sup>Required</sup> <a name="CreateCertificateAuthorityAuditReport" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthorityAuditReport"></a>

```typescript
public readonly CreateCertificateAuthorityAuditReport: string[];
```

- *Type:* string[]

IAM actions required for the CreateCertificateAuthorityAuditReport API call.

---

##### `CreateCertificateAuthorityReplica`<sup>Required</sup> <a name="CreateCertificateAuthorityReplica" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreateCertificateAuthorityReplica"></a>

```typescript
public readonly CreateCertificateAuthorityReplica: string[];
```

- *Type:* string[]

IAM actions required for the CreateCertificateAuthorityReplica API call.

---

##### `CreatePermission`<sup>Required</sup> <a name="CreatePermission" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.CreatePermission"></a>

```typescript
public readonly CreatePermission: string[];
```

- *Type:* string[]

IAM actions required for the CreatePermission API call.

---

##### `DeleteCertificateAuthority`<sup>Required</sup> <a name="DeleteCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeleteCertificateAuthority"></a>

```typescript
public readonly DeleteCertificateAuthority: string[];
```

- *Type:* string[]

IAM actions required for the DeleteCertificateAuthority API call.

---

##### `DeleteCertificateAuthorityAssociation`<sup>Required</sup> <a name="DeleteCertificateAuthorityAssociation" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeleteCertificateAuthorityAssociation"></a>

```typescript
public readonly DeleteCertificateAuthorityAssociation: string[];
```

- *Type:* string[]

IAM actions required for the DeleteCertificateAuthorityAssociation API call.

---

##### `DeletePermission`<sup>Required</sup> <a name="DeletePermission" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeletePermission"></a>

```typescript
public readonly DeletePermission: string[];
```

- *Type:* string[]

IAM actions required for the DeletePermission API call.

---

##### `DeletePolicy`<sup>Required</sup> <a name="DeletePolicy" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DeletePolicy"></a>

```typescript
public readonly DeletePolicy: string[];
```

- *Type:* string[]

IAM actions required for the DeletePolicy API call.

---

##### `DescribeCertificateAuthority`<sup>Required</sup> <a name="DescribeCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DescribeCertificateAuthority"></a>

```typescript
public readonly DescribeCertificateAuthority: string[];
```

- *Type:* string[]

IAM actions required for the DescribeCertificateAuthority API call.

---

##### `DescribeCertificateAuthorityAuditReport`<sup>Required</sup> <a name="DescribeCertificateAuthorityAuditReport" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.DescribeCertificateAuthorityAuditReport"></a>

```typescript
public readonly DescribeCertificateAuthorityAuditReport: string[];
```

- *Type:* string[]

IAM actions required for the DescribeCertificateAuthorityAuditReport API call.

---

##### `ImportCertificateAuthorityCertificate`<sup>Required</sup> <a name="ImportCertificateAuthorityCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ImportCertificateAuthorityCertificate"></a>

```typescript
public readonly ImportCertificateAuthorityCertificate: string[];
```

- *Type:* string[]

IAM actions required for the ImportCertificateAuthorityCertificate API call.

---

##### `IssueCertificate`<sup>Required</sup> <a name="IssueCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.IssueCertificate"></a>

```typescript
public readonly IssueCertificate: string[];
```

- *Type:* string[]

IAM actions required for the IssueCertificate API call.

---

##### `ListCertificateAuthorities`<sup>Required</sup> <a name="ListCertificateAuthorities" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListCertificateAuthorities"></a>

```typescript
public readonly ListCertificateAuthorities: string[];
```

- *Type:* string[]

IAM actions required for the ListCertificateAuthorities API call.

---

##### `ListCertificateAuthorityAssociations`<sup>Required</sup> <a name="ListCertificateAuthorityAssociations" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListCertificateAuthorityAssociations"></a>

```typescript
public readonly ListCertificateAuthorityAssociations: string[];
```

- *Type:* string[]

IAM actions required for the ListCertificateAuthorityAssociations API call.

---

##### `ListCertificateAuthorityReplicas`<sup>Required</sup> <a name="ListCertificateAuthorityReplicas" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListCertificateAuthorityReplicas"></a>

```typescript
public readonly ListCertificateAuthorityReplicas: string[];
```

- *Type:* string[]

IAM actions required for the ListCertificateAuthorityReplicas API call.

---

##### `ListPermissions`<sup>Required</sup> <a name="ListPermissions" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListPermissions"></a>

```typescript
public readonly ListPermissions: string[];
```

- *Type:* string[]

IAM actions required for the ListPermissions API call.

---

##### `ListTags`<sup>Required</sup> <a name="ListTags" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.ListTags"></a>

```typescript
public readonly ListTags: string[];
```

- *Type:* string[]

IAM actions required for the ListTags API call.

---

##### `opGetCertificate`<sup>Required</sup> <a name="opGetCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetCertificate"></a>

```typescript
public readonly opGetCertificate: string[];
```

- *Type:* string[]

IAM actions required for the GetCertificate API call.

---

##### `opGetCertificateAuthorityCertificate`<sup>Required</sup> <a name="opGetCertificateAuthorityCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetCertificateAuthorityCertificate"></a>

```typescript
public readonly opGetCertificateAuthorityCertificate: string[];
```

- *Type:* string[]

IAM actions required for the GetCertificateAuthorityCertificate API call.

---

##### `opGetCertificateAuthorityCsr`<sup>Required</sup> <a name="opGetCertificateAuthorityCsr" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetCertificateAuthorityCsr"></a>

```typescript
public readonly opGetCertificateAuthorityCsr: string[];
```

- *Type:* string[]

IAM actions required for the GetCertificateAuthorityCsr API call.

---

##### `opGetPolicy`<sup>Required</sup> <a name="opGetPolicy" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.opGetPolicy"></a>

```typescript
public readonly opGetPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetPolicy API call.

---

##### `PutPolicy`<sup>Required</sup> <a name="PutPolicy" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.PutPolicy"></a>

```typescript
public readonly PutPolicy: string[];
```

- *Type:* string[]

IAM actions required for the PutPolicy API call.

---

##### `RestoreCertificateAuthority`<sup>Required</sup> <a name="RestoreCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.RestoreCertificateAuthority"></a>

```typescript
public readonly RestoreCertificateAuthority: string[];
```

- *Type:* string[]

IAM actions required for the RestoreCertificateAuthority API call.

---

##### `RevokeCertificate`<sup>Required</sup> <a name="RevokeCertificate" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.RevokeCertificate"></a>

```typescript
public readonly RevokeCertificate: string[];
```

- *Type:* string[]

IAM actions required for the RevokeCertificate API call.

---

##### `TagCertificateAuthority`<sup>Required</sup> <a name="TagCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.TagCertificateAuthority"></a>

```typescript
public readonly TagCertificateAuthority: string[];
```

- *Type:* string[]

IAM actions required for the TagCertificateAuthority API call.

---

##### `UntagCertificateAuthority`<sup>Required</sup> <a name="UntagCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.UntagCertificateAuthority"></a>

```typescript
public readonly UntagCertificateAuthority: string[];
```

- *Type:* string[]

IAM actions required for the UntagCertificateAuthority API call.

---

##### `UpdateCertificateAuthority`<sup>Required</sup> <a name="UpdateCertificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaOperations.property.UpdateCertificateAuthority"></a>

```typescript
public readonly UpdateCertificateAuthority: string[];
```

- *Type:* string[]

IAM actions required for the UpdateCertificateAuthority API call.

---

### ACMPcaResources <a name="ACMPcaResources" id="@cdk_utils/iam.acm_pca.ACMPcaResources"></a>

ARN builders, validators, and parsers for acm-pca resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.acm_pca.ACMPcaResources.Initializer"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

new acm_pca.ACMPcaResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaResources.certificateAuthority">certificateAuthority</a></code> | Builds an ARN for the certificate-authority resource. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaResources.isValidCertificateAuthorityArn">isValidCertificateAuthorityArn</a></code> | Validates whether a string is a valid ARN for the certificate-authority resource. |
| <code><a href="#@cdk_utils/iam.acm_pca.ACMPcaResources.parseCertificateAuthorityArn">parseCertificateAuthorityArn</a></code> | Parses a certificate-authority ARN into its components. |

---

##### `certificateAuthority` <a name="certificateAuthority" id="@cdk_utils/iam.acm_pca.ACMPcaResources.certificateAuthority"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaResources.certificateAuthority(props: ACMPcaCertificateAuthorityArnProps)
```

Builds an ARN for the certificate-authority resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.acm_pca.ACMPcaResources.certificateAuthority.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.acm_pca.ACMPcaCertificateAuthorityArnProps">ACMPcaCertificateAuthorityArnProps</a>

---

##### `isValidCertificateAuthorityArn` <a name="isValidCertificateAuthorityArn" id="@cdk_utils/iam.acm_pca.ACMPcaResources.isValidCertificateAuthorityArn"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaResources.isValidCertificateAuthorityArn(arn: string)
```

Validates whether a string is a valid ARN for the certificate-authority resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.acm_pca.ACMPcaResources.isValidCertificateAuthorityArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCertificateAuthorityArn` <a name="parseCertificateAuthorityArn" id="@cdk_utils/iam.acm_pca.ACMPcaResources.parseCertificateAuthorityArn"></a>

```typescript
import { acm_pca } from '@cdk_utils/iam'

acm_pca.ACMPcaResources.parseCertificateAuthorityArn(arn: string)
```

Parses a certificate-authority ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.acm_pca.ACMPcaResources.parseCertificateAuthorityArn.parameter.arn"></a>

- *Type:* string

---




