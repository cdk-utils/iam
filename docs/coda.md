# `coda` Submodule <a name="`coda` Submodule" id="@cdk_utils/iam.coda"></a>


## Structs <a name="Structs" id="Structs"></a>

### CodaAccessGroupArnComponents <a name="CodaAccessGroupArnComponents" id="@cdk_utils/iam.coda.CodaAccessGroupArnComponents"></a>

Parsed components of a access-group ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaAccessGroupArnComponents.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaAccessGroupArnComponents: coda.CodaAccessGroupArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaAccessGroupArnComponents.property.accessGroupId">accessGroupId</a></code> | <code>string</code> | The AccessGroupId component. |
| <code><a href="#@cdk_utils/iam.coda.CodaAccessGroupArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaAccessGroupArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `accessGroupId`<sup>Required</sup> <a name="accessGroupId" id="@cdk_utils/iam.coda.CodaAccessGroupArnComponents.property.accessGroupId"></a>

```typescript
public readonly accessGroupId: string;
```

- *Type:* string

The AccessGroupId component.

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.coda.CodaAccessGroupArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaAccessGroupArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

### CodaAccessGroupArnProps <a name="CodaAccessGroupArnProps" id="@cdk_utils/iam.coda.CodaAccessGroupArnProps"></a>

Properties for building a access-group ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaAccessGroupArnProps.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaAccessGroupArnProps: coda.CodaAccessGroupArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaAccessGroupArnProps.property.accessGroupId">accessGroupId</a></code> | <code>string</code> | The AccessGroupId component of the ARN. |
| <code><a href="#@cdk_utils/iam.coda.CodaAccessGroupArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaAccessGroupArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `accessGroupId`<sup>Required</sup> <a name="accessGroupId" id="@cdk_utils/iam.coda.CodaAccessGroupArnProps.property.accessGroupId"></a>

```typescript
public readonly accessGroupId: string;
```

- *Type:* string

The AccessGroupId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.coda.CodaAccessGroupArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaAccessGroupArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

### CodaCapabilityArnComponents <a name="CodaCapabilityArnComponents" id="@cdk_utils/iam.coda.CodaCapabilityArnComponents"></a>

Parsed components of a capability ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaCapabilityArnComponents.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaCapabilityArnComponents: coda.CodaCapabilityArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityArnComponents.property.capabilityId">capabilityId</a></code> | <code>string</code> | The CapabilityId component. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.coda.CodaCapabilityArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `capabilityId`<sup>Required</sup> <a name="capabilityId" id="@cdk_utils/iam.coda.CodaCapabilityArnComponents.property.capabilityId"></a>

```typescript
public readonly capabilityId: string;
```

- *Type:* string

The CapabilityId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaCapabilityArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

### CodaCapabilityArnProps <a name="CodaCapabilityArnProps" id="@cdk_utils/iam.coda.CodaCapabilityArnProps"></a>

Properties for building a capability ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaCapabilityArnProps.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaCapabilityArnProps: coda.CodaCapabilityArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityArnProps.property.capabilityId">capabilityId</a></code> | <code>string</code> | The CapabilityId component of the ARN. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `capabilityId`<sup>Required</sup> <a name="capabilityId" id="@cdk_utils/iam.coda.CodaCapabilityArnProps.property.capabilityId"></a>

```typescript
public readonly capabilityId: string;
```

- *Type:* string

The CapabilityId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.coda.CodaCapabilityArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaCapabilityArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

### CodaCapabilityGrantArnComponents <a name="CodaCapabilityGrantArnComponents" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents"></a>

Parsed components of a capability-grant ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaCapabilityGrantArnComponents: coda.CodaCapabilityGrantArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents.property.capabilityGrantId">capabilityGrantId</a></code> | <code>string</code> | The CapabilityGrantId component. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `capabilityGrantId`<sup>Required</sup> <a name="capabilityGrantId" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents.property.capabilityGrantId"></a>

```typescript
public readonly capabilityGrantId: string;
```

- *Type:* string

The CapabilityGrantId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

### CodaCapabilityGrantArnProps <a name="CodaCapabilityGrantArnProps" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnProps"></a>

Properties for building a capability-grant ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnProps.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaCapabilityGrantArnProps: coda.CodaCapabilityGrantArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityGrantArnProps.property.capabilityGrantId">capabilityGrantId</a></code> | <code>string</code> | The CapabilityGrantId component of the ARN. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityGrantArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaCapabilityGrantArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `capabilityGrantId`<sup>Required</sup> <a name="capabilityGrantId" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnProps.property.capabilityGrantId"></a>

```typescript
public readonly capabilityGrantId: string;
```

- *Type:* string

The CapabilityGrantId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaCapabilityGrantArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

### CodaDelegationArnComponents <a name="CodaDelegationArnComponents" id="@cdk_utils/iam.coda.CodaDelegationArnComponents"></a>

Parsed components of a delegation ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaDelegationArnComponents.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaDelegationArnComponents: coda.CodaDelegationArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaDelegationArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaDelegationArnComponents.property.delegationId">delegationId</a></code> | <code>string</code> | The DelegationId component. |
| <code><a href="#@cdk_utils/iam.coda.CodaDelegationArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.coda.CodaDelegationArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `delegationId`<sup>Required</sup> <a name="delegationId" id="@cdk_utils/iam.coda.CodaDelegationArnComponents.property.delegationId"></a>

```typescript
public readonly delegationId: string;
```

- *Type:* string

The DelegationId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaDelegationArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

### CodaDelegationArnProps <a name="CodaDelegationArnProps" id="@cdk_utils/iam.coda.CodaDelegationArnProps"></a>

Properties for building a delegation ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaDelegationArnProps.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaDelegationArnProps: coda.CodaDelegationArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaDelegationArnProps.property.delegationId">delegationId</a></code> | <code>string</code> | The DelegationId component of the ARN. |
| <code><a href="#@cdk_utils/iam.coda.CodaDelegationArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaDelegationArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `delegationId`<sup>Required</sup> <a name="delegationId" id="@cdk_utils/iam.coda.CodaDelegationArnProps.property.delegationId"></a>

```typescript
public readonly delegationId: string;
```

- *Type:* string

The DelegationId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.coda.CodaDelegationArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaDelegationArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

### CodaLinkedAccountArnComponents <a name="CodaLinkedAccountArnComponents" id="@cdk_utils/iam.coda.CodaLinkedAccountArnComponents"></a>

Parsed components of a linked-account ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaLinkedAccountArnComponents.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaLinkedAccountArnComponents: coda.CodaLinkedAccountArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaLinkedAccountArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaLinkedAccountArnComponents.property.linkedAccountId">linkedAccountId</a></code> | <code>string</code> | The LinkedAccountId component. |
| <code><a href="#@cdk_utils/iam.coda.CodaLinkedAccountArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.coda.CodaLinkedAccountArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `linkedAccountId`<sup>Required</sup> <a name="linkedAccountId" id="@cdk_utils/iam.coda.CodaLinkedAccountArnComponents.property.linkedAccountId"></a>

```typescript
public readonly linkedAccountId: string;
```

- *Type:* string

The LinkedAccountId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaLinkedAccountArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

### CodaLinkedAccountArnProps <a name="CodaLinkedAccountArnProps" id="@cdk_utils/iam.coda.CodaLinkedAccountArnProps"></a>

Properties for building a linked-account ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaLinkedAccountArnProps.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaLinkedAccountArnProps: coda.CodaLinkedAccountArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaLinkedAccountArnProps.property.linkedAccountId">linkedAccountId</a></code> | <code>string</code> | The LinkedAccountId component of the ARN. |
| <code><a href="#@cdk_utils/iam.coda.CodaLinkedAccountArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaLinkedAccountArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `linkedAccountId`<sup>Required</sup> <a name="linkedAccountId" id="@cdk_utils/iam.coda.CodaLinkedAccountArnProps.property.linkedAccountId"></a>

```typescript
public readonly linkedAccountId: string;
```

- *Type:* string

The LinkedAccountId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.coda.CodaLinkedAccountArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaLinkedAccountArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

### CodaPackageArnComponents <a name="CodaPackageArnComponents" id="@cdk_utils/iam.coda.CodaPackageArnComponents"></a>

Parsed components of a package ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaPackageArnComponents.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaPackageArnComponents: coda.CodaPackageArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaPackageArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaPackageArnComponents.property.packageId">packageId</a></code> | <code>string</code> | The PackageId component. |
| <code><a href="#@cdk_utils/iam.coda.CodaPackageArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.coda.CodaPackageArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `packageId`<sup>Required</sup> <a name="packageId" id="@cdk_utils/iam.coda.CodaPackageArnComponents.property.packageId"></a>

```typescript
public readonly packageId: string;
```

- *Type:* string

The PackageId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaPackageArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

### CodaPackageArnProps <a name="CodaPackageArnProps" id="@cdk_utils/iam.coda.CodaPackageArnProps"></a>

Properties for building a package ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda.CodaPackageArnProps.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

const codaPackageArnProps: coda.CodaPackageArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaPackageArnProps.property.packageId">packageId</a></code> | <code>string</code> | The PackageId component of the ARN. |
| <code><a href="#@cdk_utils/iam.coda.CodaPackageArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda.CodaPackageArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `packageId`<sup>Required</sup> <a name="packageId" id="@cdk_utils/iam.coda.CodaPackageArnProps.property.packageId"></a>

```typescript
public readonly packageId: string;
```

- *Type:* string

The PackageId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.coda.CodaPackageArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.coda.CodaPackageArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

## Classes <a name="Classes" id="Classes"></a>

### CodaActions <a name="CodaActions" id="@cdk_utils/iam.coda.CodaActions"></a>

IAM action constants for the coda service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda.CodaActions.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

new coda.CodaActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AcceptDelegation">AcceptDelegation</a></code> | <code>string</code> | [PermissionManagement] coda:AcceptDelegation. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AcceptDelegationRenewal">AcceptDelegationRenewal</a></code> | <code>string</code> | [PermissionManagement] coda:AcceptDelegationRenewal. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetAccessGroup">actionGetAccessGroup</a></code> | <code>string</code> | [Read] coda:GetAccessGroup. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetAccessGroupPolicy">actionGetAccessGroupPolicy</a></code> | <code>string</code> | [Read] coda:GetAccessGroupPolicy. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetCapability">actionGetCapability</a></code> | <code>string</code> | [Read] coda:GetCapability. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetCapabilityGrant">actionGetCapabilityGrant</a></code> | <code>string</code> | [Read] coda:GetCapabilityGrant. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetDelegation">actionGetDelegation</a></code> | <code>string</code> | [Read] coda:GetDelegation. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetLinkedAccount">actionGetLinkedAccount</a></code> | <code>string</code> | [Read] coda:GetLinkedAccount. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetPackage">actionGetPackage</a></code> | <code>string</code> | [Read] coda:GetPackage. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.actionGetSettings">actionGetSettings</a></code> | <code>string</code> | [Read] coda:GetSettings. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.AssociateCapabilityGrant">AssociateCapabilityGrant</a></code> | <code>string</code> | [PermissionManagement] coda:AssociateCapabilityGrant. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.CancelDelegation">CancelDelegation</a></code> | <code>string</code> | [PermissionManagement] coda:CancelDelegation. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.CreateAccessGroup">CreateAccessGroup</a></code> | <code>string</code> | [Write] coda:CreateAccessGroup. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.CreateCapability">CreateCapability</a></code> | <code>string</code> | [Write] coda:CreateCapability. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.CreateDelegation">CreateDelegation</a></code> | <code>string</code> | [Write] coda:CreateDelegation. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.CreateDelegationRenewal">CreateDelegationRenewal</a></code> | <code>string</code> | [PermissionManagement] coda:CreateDelegationRenewal. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.CreatePackage">CreatePackage</a></code> | <code>string</code> | [Write] coda:CreatePackage. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.DeleteAccessGroup">DeleteAccessGroup</a></code> | <code>string</code> | [Write] coda:DeleteAccessGroup. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.DeleteCapability">DeleteCapability</a></code> | <code>string</code> | [Write] coda:DeleteCapability. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.DeletePackage">DeletePackage</a></code> | <code>string</code> | [Write] coda:DeletePackage. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.DisassociateCapabilityGrant">DisassociateCapabilityGrant</a></code> | <code>string</code> | [PermissionManagement] coda:DisassociateCapabilityGrant. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.ListAccessGroups">ListAccessGroups</a></code> | <code>string</code> | [List] coda:ListAccessGroups. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.ListCapabilities">ListCapabilities</a></code> | <code>string</code> | [List] coda:ListCapabilities. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.ListCapabilityGrants">ListCapabilityGrants</a></code> | <code>string</code> | [List] coda:ListCapabilityGrants. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.ListDelegations">ListDelegations</a></code> | <code>string</code> | [List] coda:ListDelegations. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.ListLinkedAccounts">ListLinkedAccounts</a></code> | <code>string</code> | [List] coda:ListLinkedAccounts. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.ListPackages">ListPackages</a></code> | <code>string</code> | [List] coda:ListPackages. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] coda:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.PutAccessGroupPolicy">PutAccessGroupPolicy</a></code> | <code>string</code> | [PermissionManagement] coda:PutAccessGroupPolicy. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.RejectDelegation">RejectDelegation</a></code> | <code>string</code> | [PermissionManagement] coda:RejectDelegation. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.RejectDelegationRenewal">RejectDelegationRenewal</a></code> | <code>string</code> | [PermissionManagement] coda:RejectDelegationRenewal. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.RevokeDelegation">RevokeDelegation</a></code> | <code>string</code> | [PermissionManagement] coda:RevokeDelegation. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] coda:TagResource. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] coda:UntagResource. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.UpdateAccessGroup">UpdateAccessGroup</a></code> | <code>string</code> | [Write] coda:UpdateAccessGroup. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.UpdateLinkedAccount">UpdateLinkedAccount</a></code> | <code>string</code> | [Write] coda:UpdateLinkedAccount. |
| <code><a href="#@cdk_utils/iam.coda.CodaActions.property.UpdateSettings">UpdateSettings</a></code> | <code>string</code> | [Write] coda:UpdateSettings. |

---

##### `AcceptDelegation`<sup>Required</sup> <a name="AcceptDelegation" id="@cdk_utils/iam.coda.CodaActions.property.AcceptDelegation"></a>

```typescript
public readonly AcceptDelegation: string;
```

- *Type:* string

[PermissionManagement] coda:AcceptDelegation.

---

##### `AcceptDelegationRenewal`<sup>Required</sup> <a name="AcceptDelegationRenewal" id="@cdk_utils/iam.coda.CodaActions.property.AcceptDelegationRenewal"></a>

```typescript
public readonly AcceptDelegationRenewal: string;
```

- *Type:* string

[PermissionManagement] coda:AcceptDelegationRenewal.

---

##### `actionGetAccessGroup`<sup>Required</sup> <a name="actionGetAccessGroup" id="@cdk_utils/iam.coda.CodaActions.property.actionGetAccessGroup"></a>

```typescript
public readonly actionGetAccessGroup: string;
```

- *Type:* string

[Read] coda:GetAccessGroup.

---

##### `actionGetAccessGroupPolicy`<sup>Required</sup> <a name="actionGetAccessGroupPolicy" id="@cdk_utils/iam.coda.CodaActions.property.actionGetAccessGroupPolicy"></a>

```typescript
public readonly actionGetAccessGroupPolicy: string;
```

- *Type:* string

[Read] coda:GetAccessGroupPolicy.

---

##### `actionGetCapability`<sup>Required</sup> <a name="actionGetCapability" id="@cdk_utils/iam.coda.CodaActions.property.actionGetCapability"></a>

```typescript
public readonly actionGetCapability: string;
```

- *Type:* string

[Read] coda:GetCapability.

---

##### `actionGetCapabilityGrant`<sup>Required</sup> <a name="actionGetCapabilityGrant" id="@cdk_utils/iam.coda.CodaActions.property.actionGetCapabilityGrant"></a>

```typescript
public readonly actionGetCapabilityGrant: string;
```

- *Type:* string

[Read] coda:GetCapabilityGrant.

---

##### `actionGetDelegation`<sup>Required</sup> <a name="actionGetDelegation" id="@cdk_utils/iam.coda.CodaActions.property.actionGetDelegation"></a>

```typescript
public readonly actionGetDelegation: string;
```

- *Type:* string

[Read] coda:GetDelegation.

---

##### `actionGetLinkedAccount`<sup>Required</sup> <a name="actionGetLinkedAccount" id="@cdk_utils/iam.coda.CodaActions.property.actionGetLinkedAccount"></a>

```typescript
public readonly actionGetLinkedAccount: string;
```

- *Type:* string

[Read] coda:GetLinkedAccount.

---

##### `actionGetPackage`<sup>Required</sup> <a name="actionGetPackage" id="@cdk_utils/iam.coda.CodaActions.property.actionGetPackage"></a>

```typescript
public readonly actionGetPackage: string;
```

- *Type:* string

[Read] coda:GetPackage.

---

##### `actionGetSettings`<sup>Required</sup> <a name="actionGetSettings" id="@cdk_utils/iam.coda.CodaActions.property.actionGetSettings"></a>

```typescript
public readonly actionGetSettings: string;
```

- *Type:* string

[Read] coda:GetSettings.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.coda.CodaActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.coda.CodaActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.coda.CodaActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.coda.CodaActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.coda.CodaActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AssociateCapabilityGrant`<sup>Required</sup> <a name="AssociateCapabilityGrant" id="@cdk_utils/iam.coda.CodaActions.property.AssociateCapabilityGrant"></a>

```typescript
public readonly AssociateCapabilityGrant: string;
```

- *Type:* string

[PermissionManagement] coda:AssociateCapabilityGrant.

---

##### `CancelDelegation`<sup>Required</sup> <a name="CancelDelegation" id="@cdk_utils/iam.coda.CodaActions.property.CancelDelegation"></a>

```typescript
public readonly CancelDelegation: string;
```

- *Type:* string

[PermissionManagement] coda:CancelDelegation.

---

##### `CreateAccessGroup`<sup>Required</sup> <a name="CreateAccessGroup" id="@cdk_utils/iam.coda.CodaActions.property.CreateAccessGroup"></a>

```typescript
public readonly CreateAccessGroup: string;
```

- *Type:* string

[Write] coda:CreateAccessGroup.

---

##### `CreateCapability`<sup>Required</sup> <a name="CreateCapability" id="@cdk_utils/iam.coda.CodaActions.property.CreateCapability"></a>

```typescript
public readonly CreateCapability: string;
```

- *Type:* string

[Write] coda:CreateCapability.

---

##### `CreateDelegation`<sup>Required</sup> <a name="CreateDelegation" id="@cdk_utils/iam.coda.CodaActions.property.CreateDelegation"></a>

```typescript
public readonly CreateDelegation: string;
```

- *Type:* string

[Write] coda:CreateDelegation.

---

##### `CreateDelegationRenewal`<sup>Required</sup> <a name="CreateDelegationRenewal" id="@cdk_utils/iam.coda.CodaActions.property.CreateDelegationRenewal"></a>

```typescript
public readonly CreateDelegationRenewal: string;
```

- *Type:* string

[PermissionManagement] coda:CreateDelegationRenewal.

---

##### `CreatePackage`<sup>Required</sup> <a name="CreatePackage" id="@cdk_utils/iam.coda.CodaActions.property.CreatePackage"></a>

```typescript
public readonly CreatePackage: string;
```

- *Type:* string

[Write] coda:CreatePackage.

---

##### `DeleteAccessGroup`<sup>Required</sup> <a name="DeleteAccessGroup" id="@cdk_utils/iam.coda.CodaActions.property.DeleteAccessGroup"></a>

```typescript
public readonly DeleteAccessGroup: string;
```

- *Type:* string

[Write] coda:DeleteAccessGroup.

---

##### `DeleteCapability`<sup>Required</sup> <a name="DeleteCapability" id="@cdk_utils/iam.coda.CodaActions.property.DeleteCapability"></a>

```typescript
public readonly DeleteCapability: string;
```

- *Type:* string

[Write] coda:DeleteCapability.

---

##### `DeletePackage`<sup>Required</sup> <a name="DeletePackage" id="@cdk_utils/iam.coda.CodaActions.property.DeletePackage"></a>

```typescript
public readonly DeletePackage: string;
```

- *Type:* string

[Write] coda:DeletePackage.

---

##### `DisassociateCapabilityGrant`<sup>Required</sup> <a name="DisassociateCapabilityGrant" id="@cdk_utils/iam.coda.CodaActions.property.DisassociateCapabilityGrant"></a>

```typescript
public readonly DisassociateCapabilityGrant: string;
```

- *Type:* string

[PermissionManagement] coda:DisassociateCapabilityGrant.

---

##### `ListAccessGroups`<sup>Required</sup> <a name="ListAccessGroups" id="@cdk_utils/iam.coda.CodaActions.property.ListAccessGroups"></a>

```typescript
public readonly ListAccessGroups: string;
```

- *Type:* string

[List] coda:ListAccessGroups.

---

##### `ListCapabilities`<sup>Required</sup> <a name="ListCapabilities" id="@cdk_utils/iam.coda.CodaActions.property.ListCapabilities"></a>

```typescript
public readonly ListCapabilities: string;
```

- *Type:* string

[List] coda:ListCapabilities.

---

##### `ListCapabilityGrants`<sup>Required</sup> <a name="ListCapabilityGrants" id="@cdk_utils/iam.coda.CodaActions.property.ListCapabilityGrants"></a>

```typescript
public readonly ListCapabilityGrants: string;
```

- *Type:* string

[List] coda:ListCapabilityGrants.

---

##### `ListDelegations`<sup>Required</sup> <a name="ListDelegations" id="@cdk_utils/iam.coda.CodaActions.property.ListDelegations"></a>

```typescript
public readonly ListDelegations: string;
```

- *Type:* string

[List] coda:ListDelegations.

---

##### `ListLinkedAccounts`<sup>Required</sup> <a name="ListLinkedAccounts" id="@cdk_utils/iam.coda.CodaActions.property.ListLinkedAccounts"></a>

```typescript
public readonly ListLinkedAccounts: string;
```

- *Type:* string

[List] coda:ListLinkedAccounts.

---

##### `ListPackages`<sup>Required</sup> <a name="ListPackages" id="@cdk_utils/iam.coda.CodaActions.property.ListPackages"></a>

```typescript
public readonly ListPackages: string;
```

- *Type:* string

[List] coda:ListPackages.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.coda.CodaActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] coda:ListTagsForResource.

---

##### `PutAccessGroupPolicy`<sup>Required</sup> <a name="PutAccessGroupPolicy" id="@cdk_utils/iam.coda.CodaActions.property.PutAccessGroupPolicy"></a>

```typescript
public readonly PutAccessGroupPolicy: string;
```

- *Type:* string

[PermissionManagement] coda:PutAccessGroupPolicy.

---

##### `RejectDelegation`<sup>Required</sup> <a name="RejectDelegation" id="@cdk_utils/iam.coda.CodaActions.property.RejectDelegation"></a>

```typescript
public readonly RejectDelegation: string;
```

- *Type:* string

[PermissionManagement] coda:RejectDelegation.

---

##### `RejectDelegationRenewal`<sup>Required</sup> <a name="RejectDelegationRenewal" id="@cdk_utils/iam.coda.CodaActions.property.RejectDelegationRenewal"></a>

```typescript
public readonly RejectDelegationRenewal: string;
```

- *Type:* string

[PermissionManagement] coda:RejectDelegationRenewal.

---

##### `RevokeDelegation`<sup>Required</sup> <a name="RevokeDelegation" id="@cdk_utils/iam.coda.CodaActions.property.RevokeDelegation"></a>

```typescript
public readonly RevokeDelegation: string;
```

- *Type:* string

[PermissionManagement] coda:RevokeDelegation.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.coda.CodaActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.coda.CodaActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] coda:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.coda.CodaActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] coda:UntagResource.

---

##### `UpdateAccessGroup`<sup>Required</sup> <a name="UpdateAccessGroup" id="@cdk_utils/iam.coda.CodaActions.property.UpdateAccessGroup"></a>

```typescript
public readonly UpdateAccessGroup: string;
```

- *Type:* string

[Write] coda:UpdateAccessGroup.

---

##### `UpdateLinkedAccount`<sup>Required</sup> <a name="UpdateLinkedAccount" id="@cdk_utils/iam.coda.CodaActions.property.UpdateLinkedAccount"></a>

```typescript
public readonly UpdateLinkedAccount: string;
```

- *Type:* string

[Write] coda:UpdateLinkedAccount.

---

##### `UpdateSettings`<sup>Required</sup> <a name="UpdateSettings" id="@cdk_utils/iam.coda.CodaActions.property.UpdateSettings"></a>

```typescript
public readonly UpdateSettings: string;
```

- *Type:* string

[Write] coda:UpdateSettings.

---

### CodaConditions <a name="CodaConditions" id="@cdk_utils/iam.coda.CodaConditions"></a>

Condition key constants and builders for coda.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda.CodaConditions.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

new coda.CodaConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.coda.CodaConditions.requestTag"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.coda.CodaConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.coda.CodaConditions.resourceTag"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.coda.CodaConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.coda.CodaConditions.tagKeys"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.coda.CodaConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.CreateAccessGroupConditionKeys">CreateAccessGroupConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateAccessGroup action. |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.CreateCapabilityConditionKeys">CreateCapabilityConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateCapability action. |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.CreateDelegationConditionKeys">CreateDelegationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateDelegation action. |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.CreatePackageConditionKeys">CreatePackageConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreatePackage action. |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.coda.CodaConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.coda.CodaConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.coda.CodaConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.coda.CodaConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateAccessGroupConditionKeys`<sup>Required</sup> <a name="CreateAccessGroupConditionKeys" id="@cdk_utils/iam.coda.CodaConditions.property.CreateAccessGroupConditionKeys"></a>

```typescript
public readonly CreateAccessGroupConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateAccessGroup action.

---

##### `CreateCapabilityConditionKeys`<sup>Required</sup> <a name="CreateCapabilityConditionKeys" id="@cdk_utils/iam.coda.CodaConditions.property.CreateCapabilityConditionKeys"></a>

```typescript
public readonly CreateCapabilityConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateCapability action.

---

##### `CreateDelegationConditionKeys`<sup>Required</sup> <a name="CreateDelegationConditionKeys" id="@cdk_utils/iam.coda.CodaConditions.property.CreateDelegationConditionKeys"></a>

```typescript
public readonly CreateDelegationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateDelegation action.

---

##### `CreatePackageConditionKeys`<sup>Required</sup> <a name="CreatePackageConditionKeys" id="@cdk_utils/iam.coda.CodaConditions.property.CreatePackageConditionKeys"></a>

```typescript
public readonly CreatePackageConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreatePackage action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.coda.CodaConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.coda.CodaConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### CodaOperations <a name="CodaOperations" id="@cdk_utils/iam.coda.CodaOperations"></a>

API operation to required IAM actions mapping for coda.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda.CodaOperations.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

new coda.CodaOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.AcceptDelegation">AcceptDelegation</a></code> | <code>string[]</code> | IAM actions required for the AcceptDelegation API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.AcceptDelegationRenewal">AcceptDelegationRenewal</a></code> | <code>string[]</code> | IAM actions required for the AcceptDelegationRenewal API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.AssociateCapabilityGrant">AssociateCapabilityGrant</a></code> | <code>string[]</code> | IAM actions required for the AssociateCapabilityGrant API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.CancelDelegation">CancelDelegation</a></code> | <code>string[]</code> | IAM actions required for the CancelDelegation API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.CreateAccessGroup">CreateAccessGroup</a></code> | <code>string[]</code> | IAM actions required for the CreateAccessGroup API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.CreateCapability">CreateCapability</a></code> | <code>string[]</code> | IAM actions required for the CreateCapability API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.CreateDelegation">CreateDelegation</a></code> | <code>string[]</code> | IAM actions required for the CreateDelegation API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.CreateDelegationRenewal">CreateDelegationRenewal</a></code> | <code>string[]</code> | IAM actions required for the CreateDelegationRenewal API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.CreatePackage">CreatePackage</a></code> | <code>string[]</code> | IAM actions required for the CreatePackage API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.DeleteAccessGroup">DeleteAccessGroup</a></code> | <code>string[]</code> | IAM actions required for the DeleteAccessGroup API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.DeleteCapability">DeleteCapability</a></code> | <code>string[]</code> | IAM actions required for the DeleteCapability API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.DeletePackage">DeletePackage</a></code> | <code>string[]</code> | IAM actions required for the DeletePackage API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.DisassociateCapabilityGrant">DisassociateCapabilityGrant</a></code> | <code>string[]</code> | IAM actions required for the DisassociateCapabilityGrant API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.ListAccessGroups">ListAccessGroups</a></code> | <code>string[]</code> | IAM actions required for the ListAccessGroups API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.ListCapabilities">ListCapabilities</a></code> | <code>string[]</code> | IAM actions required for the ListCapabilities API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.ListCapabilityGrants">ListCapabilityGrants</a></code> | <code>string[]</code> | IAM actions required for the ListCapabilityGrants API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.ListDelegations">ListDelegations</a></code> | <code>string[]</code> | IAM actions required for the ListDelegations API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.ListLinkedAccounts">ListLinkedAccounts</a></code> | <code>string[]</code> | IAM actions required for the ListLinkedAccounts API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.ListPackages">ListPackages</a></code> | <code>string[]</code> | IAM actions required for the ListPackages API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetAccessGroup">opGetAccessGroup</a></code> | <code>string[]</code> | IAM actions required for the GetAccessGroup API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetAccessGroupPolicy">opGetAccessGroupPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetAccessGroupPolicy API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetCapability">opGetCapability</a></code> | <code>string[]</code> | IAM actions required for the GetCapability API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetCapabilityGrant">opGetCapabilityGrant</a></code> | <code>string[]</code> | IAM actions required for the GetCapabilityGrant API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetDelegation">opGetDelegation</a></code> | <code>string[]</code> | IAM actions required for the GetDelegation API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetLinkedAccount">opGetLinkedAccount</a></code> | <code>string[]</code> | IAM actions required for the GetLinkedAccount API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetPackage">opGetPackage</a></code> | <code>string[]</code> | IAM actions required for the GetPackage API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.opGetSettings">opGetSettings</a></code> | <code>string[]</code> | IAM actions required for the GetSettings API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.PutAccessGroupPolicy">PutAccessGroupPolicy</a></code> | <code>string[]</code> | IAM actions required for the PutAccessGroupPolicy API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.RejectDelegation">RejectDelegation</a></code> | <code>string[]</code> | IAM actions required for the RejectDelegation API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.RejectDelegationRenewal">RejectDelegationRenewal</a></code> | <code>string[]</code> | IAM actions required for the RejectDelegationRenewal API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.RevokeDelegation">RevokeDelegation</a></code> | <code>string[]</code> | IAM actions required for the RevokeDelegation API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.UpdateAccessGroup">UpdateAccessGroup</a></code> | <code>string[]</code> | IAM actions required for the UpdateAccessGroup API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.UpdateLinkedAccount">UpdateLinkedAccount</a></code> | <code>string[]</code> | IAM actions required for the UpdateLinkedAccount API call. |
| <code><a href="#@cdk_utils/iam.coda.CodaOperations.property.UpdateSettings">UpdateSettings</a></code> | <code>string[]</code> | IAM actions required for the UpdateSettings API call. |

---

##### `AcceptDelegation`<sup>Required</sup> <a name="AcceptDelegation" id="@cdk_utils/iam.coda.CodaOperations.property.AcceptDelegation"></a>

```typescript
public readonly AcceptDelegation: string[];
```

- *Type:* string[]

IAM actions required for the AcceptDelegation API call.

---

##### `AcceptDelegationRenewal`<sup>Required</sup> <a name="AcceptDelegationRenewal" id="@cdk_utils/iam.coda.CodaOperations.property.AcceptDelegationRenewal"></a>

```typescript
public readonly AcceptDelegationRenewal: string[];
```

- *Type:* string[]

IAM actions required for the AcceptDelegationRenewal API call.

---

##### `AssociateCapabilityGrant`<sup>Required</sup> <a name="AssociateCapabilityGrant" id="@cdk_utils/iam.coda.CodaOperations.property.AssociateCapabilityGrant"></a>

```typescript
public readonly AssociateCapabilityGrant: string[];
```

- *Type:* string[]

IAM actions required for the AssociateCapabilityGrant API call.

---

##### `CancelDelegation`<sup>Required</sup> <a name="CancelDelegation" id="@cdk_utils/iam.coda.CodaOperations.property.CancelDelegation"></a>

```typescript
public readonly CancelDelegation: string[];
```

- *Type:* string[]

IAM actions required for the CancelDelegation API call.

---

##### `CreateAccessGroup`<sup>Required</sup> <a name="CreateAccessGroup" id="@cdk_utils/iam.coda.CodaOperations.property.CreateAccessGroup"></a>

```typescript
public readonly CreateAccessGroup: string[];
```

- *Type:* string[]

IAM actions required for the CreateAccessGroup API call.

---

##### `CreateCapability`<sup>Required</sup> <a name="CreateCapability" id="@cdk_utils/iam.coda.CodaOperations.property.CreateCapability"></a>

```typescript
public readonly CreateCapability: string[];
```

- *Type:* string[]

IAM actions required for the CreateCapability API call.

---

##### `CreateDelegation`<sup>Required</sup> <a name="CreateDelegation" id="@cdk_utils/iam.coda.CodaOperations.property.CreateDelegation"></a>

```typescript
public readonly CreateDelegation: string[];
```

- *Type:* string[]

IAM actions required for the CreateDelegation API call.

---

##### `CreateDelegationRenewal`<sup>Required</sup> <a name="CreateDelegationRenewal" id="@cdk_utils/iam.coda.CodaOperations.property.CreateDelegationRenewal"></a>

```typescript
public readonly CreateDelegationRenewal: string[];
```

- *Type:* string[]

IAM actions required for the CreateDelegationRenewal API call.

---

##### `CreatePackage`<sup>Required</sup> <a name="CreatePackage" id="@cdk_utils/iam.coda.CodaOperations.property.CreatePackage"></a>

```typescript
public readonly CreatePackage: string[];
```

- *Type:* string[]

IAM actions required for the CreatePackage API call.

---

##### `DeleteAccessGroup`<sup>Required</sup> <a name="DeleteAccessGroup" id="@cdk_utils/iam.coda.CodaOperations.property.DeleteAccessGroup"></a>

```typescript
public readonly DeleteAccessGroup: string[];
```

- *Type:* string[]

IAM actions required for the DeleteAccessGroup API call.

---

##### `DeleteCapability`<sup>Required</sup> <a name="DeleteCapability" id="@cdk_utils/iam.coda.CodaOperations.property.DeleteCapability"></a>

```typescript
public readonly DeleteCapability: string[];
```

- *Type:* string[]

IAM actions required for the DeleteCapability API call.

---

##### `DeletePackage`<sup>Required</sup> <a name="DeletePackage" id="@cdk_utils/iam.coda.CodaOperations.property.DeletePackage"></a>

```typescript
public readonly DeletePackage: string[];
```

- *Type:* string[]

IAM actions required for the DeletePackage API call.

---

##### `DisassociateCapabilityGrant`<sup>Required</sup> <a name="DisassociateCapabilityGrant" id="@cdk_utils/iam.coda.CodaOperations.property.DisassociateCapabilityGrant"></a>

```typescript
public readonly DisassociateCapabilityGrant: string[];
```

- *Type:* string[]

IAM actions required for the DisassociateCapabilityGrant API call.

---

##### `ListAccessGroups`<sup>Required</sup> <a name="ListAccessGroups" id="@cdk_utils/iam.coda.CodaOperations.property.ListAccessGroups"></a>

```typescript
public readonly ListAccessGroups: string[];
```

- *Type:* string[]

IAM actions required for the ListAccessGroups API call.

---

##### `ListCapabilities`<sup>Required</sup> <a name="ListCapabilities" id="@cdk_utils/iam.coda.CodaOperations.property.ListCapabilities"></a>

```typescript
public readonly ListCapabilities: string[];
```

- *Type:* string[]

IAM actions required for the ListCapabilities API call.

---

##### `ListCapabilityGrants`<sup>Required</sup> <a name="ListCapabilityGrants" id="@cdk_utils/iam.coda.CodaOperations.property.ListCapabilityGrants"></a>

```typescript
public readonly ListCapabilityGrants: string[];
```

- *Type:* string[]

IAM actions required for the ListCapabilityGrants API call.

---

##### `ListDelegations`<sup>Required</sup> <a name="ListDelegations" id="@cdk_utils/iam.coda.CodaOperations.property.ListDelegations"></a>

```typescript
public readonly ListDelegations: string[];
```

- *Type:* string[]

IAM actions required for the ListDelegations API call.

---

##### `ListLinkedAccounts`<sup>Required</sup> <a name="ListLinkedAccounts" id="@cdk_utils/iam.coda.CodaOperations.property.ListLinkedAccounts"></a>

```typescript
public readonly ListLinkedAccounts: string[];
```

- *Type:* string[]

IAM actions required for the ListLinkedAccounts API call.

---

##### `ListPackages`<sup>Required</sup> <a name="ListPackages" id="@cdk_utils/iam.coda.CodaOperations.property.ListPackages"></a>

```typescript
public readonly ListPackages: string[];
```

- *Type:* string[]

IAM actions required for the ListPackages API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.coda.CodaOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `opGetAccessGroup`<sup>Required</sup> <a name="opGetAccessGroup" id="@cdk_utils/iam.coda.CodaOperations.property.opGetAccessGroup"></a>

```typescript
public readonly opGetAccessGroup: string[];
```

- *Type:* string[]

IAM actions required for the GetAccessGroup API call.

---

##### `opGetAccessGroupPolicy`<sup>Required</sup> <a name="opGetAccessGroupPolicy" id="@cdk_utils/iam.coda.CodaOperations.property.opGetAccessGroupPolicy"></a>

```typescript
public readonly opGetAccessGroupPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetAccessGroupPolicy API call.

---

##### `opGetCapability`<sup>Required</sup> <a name="opGetCapability" id="@cdk_utils/iam.coda.CodaOperations.property.opGetCapability"></a>

```typescript
public readonly opGetCapability: string[];
```

- *Type:* string[]

IAM actions required for the GetCapability API call.

---

##### `opGetCapabilityGrant`<sup>Required</sup> <a name="opGetCapabilityGrant" id="@cdk_utils/iam.coda.CodaOperations.property.opGetCapabilityGrant"></a>

```typescript
public readonly opGetCapabilityGrant: string[];
```

- *Type:* string[]

IAM actions required for the GetCapabilityGrant API call.

---

##### `opGetDelegation`<sup>Required</sup> <a name="opGetDelegation" id="@cdk_utils/iam.coda.CodaOperations.property.opGetDelegation"></a>

```typescript
public readonly opGetDelegation: string[];
```

- *Type:* string[]

IAM actions required for the GetDelegation API call.

---

##### `opGetLinkedAccount`<sup>Required</sup> <a name="opGetLinkedAccount" id="@cdk_utils/iam.coda.CodaOperations.property.opGetLinkedAccount"></a>

```typescript
public readonly opGetLinkedAccount: string[];
```

- *Type:* string[]

IAM actions required for the GetLinkedAccount API call.

---

##### `opGetPackage`<sup>Required</sup> <a name="opGetPackage" id="@cdk_utils/iam.coda.CodaOperations.property.opGetPackage"></a>

```typescript
public readonly opGetPackage: string[];
```

- *Type:* string[]

IAM actions required for the GetPackage API call.

---

##### `opGetSettings`<sup>Required</sup> <a name="opGetSettings" id="@cdk_utils/iam.coda.CodaOperations.property.opGetSettings"></a>

```typescript
public readonly opGetSettings: string[];
```

- *Type:* string[]

IAM actions required for the GetSettings API call.

---

##### `PutAccessGroupPolicy`<sup>Required</sup> <a name="PutAccessGroupPolicy" id="@cdk_utils/iam.coda.CodaOperations.property.PutAccessGroupPolicy"></a>

```typescript
public readonly PutAccessGroupPolicy: string[];
```

- *Type:* string[]

IAM actions required for the PutAccessGroupPolicy API call.

---

##### `RejectDelegation`<sup>Required</sup> <a name="RejectDelegation" id="@cdk_utils/iam.coda.CodaOperations.property.RejectDelegation"></a>

```typescript
public readonly RejectDelegation: string[];
```

- *Type:* string[]

IAM actions required for the RejectDelegation API call.

---

##### `RejectDelegationRenewal`<sup>Required</sup> <a name="RejectDelegationRenewal" id="@cdk_utils/iam.coda.CodaOperations.property.RejectDelegationRenewal"></a>

```typescript
public readonly RejectDelegationRenewal: string[];
```

- *Type:* string[]

IAM actions required for the RejectDelegationRenewal API call.

---

##### `RevokeDelegation`<sup>Required</sup> <a name="RevokeDelegation" id="@cdk_utils/iam.coda.CodaOperations.property.RevokeDelegation"></a>

```typescript
public readonly RevokeDelegation: string[];
```

- *Type:* string[]

IAM actions required for the RevokeDelegation API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.coda.CodaOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.coda.CodaOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateAccessGroup`<sup>Required</sup> <a name="UpdateAccessGroup" id="@cdk_utils/iam.coda.CodaOperations.property.UpdateAccessGroup"></a>

```typescript
public readonly UpdateAccessGroup: string[];
```

- *Type:* string[]

IAM actions required for the UpdateAccessGroup API call.

---

##### `UpdateLinkedAccount`<sup>Required</sup> <a name="UpdateLinkedAccount" id="@cdk_utils/iam.coda.CodaOperations.property.UpdateLinkedAccount"></a>

```typescript
public readonly UpdateLinkedAccount: string[];
```

- *Type:* string[]

IAM actions required for the UpdateLinkedAccount API call.

---

##### `UpdateSettings`<sup>Required</sup> <a name="UpdateSettings" id="@cdk_utils/iam.coda.CodaOperations.property.UpdateSettings"></a>

```typescript
public readonly UpdateSettings: string[];
```

- *Type:* string[]

IAM actions required for the UpdateSettings API call.

---

### CodaResources <a name="CodaResources" id="@cdk_utils/iam.coda.CodaResources"></a>

ARN builders, validators, and parsers for coda resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda.CodaResources.Initializer"></a>

```typescript
import { coda } from '@cdk_utils/iam'

new coda.CodaResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.accessGroup">accessGroup</a></code> | Builds an ARN for the access-group resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.capability">capability</a></code> | Builds an ARN for the capability resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.capabilityGrant">capabilityGrant</a></code> | Builds an ARN for the capability-grant resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.delegation">delegation</a></code> | Builds an ARN for the delegation resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.isValidAccessGroupArn">isValidAccessGroupArn</a></code> | Validates whether a string is a valid ARN for the access-group resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.isValidCapabilityArn">isValidCapabilityArn</a></code> | Validates whether a string is a valid ARN for the capability resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.isValidCapabilityGrantArn">isValidCapabilityGrantArn</a></code> | Validates whether a string is a valid ARN for the capability-grant resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.isValidDelegationArn">isValidDelegationArn</a></code> | Validates whether a string is a valid ARN for the delegation resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.isValidLinkedAccountArn">isValidLinkedAccountArn</a></code> | Validates whether a string is a valid ARN for the linked-account resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.isValidPackageArn">isValidPackageArn</a></code> | Validates whether a string is a valid ARN for the package resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.linkedAccount">linkedAccount</a></code> | Builds an ARN for the linked-account resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.package">package</a></code> | Builds an ARN for the package resource. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.parseAccessGroupArn">parseAccessGroupArn</a></code> | Parses a access-group ARN into its components. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.parseCapabilityArn">parseCapabilityArn</a></code> | Parses a capability ARN into its components. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.parseCapabilityGrantArn">parseCapabilityGrantArn</a></code> | Parses a capability-grant ARN into its components. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.parseDelegationArn">parseDelegationArn</a></code> | Parses a delegation ARN into its components. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.parseLinkedAccountArn">parseLinkedAccountArn</a></code> | Parses a linked-account ARN into its components. |
| <code><a href="#@cdk_utils/iam.coda.CodaResources.parsePackageArn">parsePackageArn</a></code> | Parses a package ARN into its components. |

---

##### `accessGroup` <a name="accessGroup" id="@cdk_utils/iam.coda.CodaResources.accessGroup"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.accessGroup(props: CodaAccessGroupArnProps)
```

Builds an ARN for the access-group resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.coda.CodaResources.accessGroup.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.coda.CodaAccessGroupArnProps">CodaAccessGroupArnProps</a>

---

##### `capability` <a name="capability" id="@cdk_utils/iam.coda.CodaResources.capability"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.capability(props: CodaCapabilityArnProps)
```

Builds an ARN for the capability resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.coda.CodaResources.capability.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.coda.CodaCapabilityArnProps">CodaCapabilityArnProps</a>

---

##### `capabilityGrant` <a name="capabilityGrant" id="@cdk_utils/iam.coda.CodaResources.capabilityGrant"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.capabilityGrant(props: CodaCapabilityGrantArnProps)
```

Builds an ARN for the capability-grant resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.coda.CodaResources.capabilityGrant.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.coda.CodaCapabilityGrantArnProps">CodaCapabilityGrantArnProps</a>

---

##### `delegation` <a name="delegation" id="@cdk_utils/iam.coda.CodaResources.delegation"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.delegation(props: CodaDelegationArnProps)
```

Builds an ARN for the delegation resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.coda.CodaResources.delegation.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.coda.CodaDelegationArnProps">CodaDelegationArnProps</a>

---

##### `isValidAccessGroupArn` <a name="isValidAccessGroupArn" id="@cdk_utils/iam.coda.CodaResources.isValidAccessGroupArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.isValidAccessGroupArn(arn: string)
```

Validates whether a string is a valid ARN for the access-group resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.isValidAccessGroupArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidCapabilityArn` <a name="isValidCapabilityArn" id="@cdk_utils/iam.coda.CodaResources.isValidCapabilityArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.isValidCapabilityArn(arn: string)
```

Validates whether a string is a valid ARN for the capability resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.isValidCapabilityArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidCapabilityGrantArn` <a name="isValidCapabilityGrantArn" id="@cdk_utils/iam.coda.CodaResources.isValidCapabilityGrantArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.isValidCapabilityGrantArn(arn: string)
```

Validates whether a string is a valid ARN for the capability-grant resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.isValidCapabilityGrantArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidDelegationArn` <a name="isValidDelegationArn" id="@cdk_utils/iam.coda.CodaResources.isValidDelegationArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.isValidDelegationArn(arn: string)
```

Validates whether a string is a valid ARN for the delegation resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.isValidDelegationArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidLinkedAccountArn` <a name="isValidLinkedAccountArn" id="@cdk_utils/iam.coda.CodaResources.isValidLinkedAccountArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.isValidLinkedAccountArn(arn: string)
```

Validates whether a string is a valid ARN for the linked-account resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.isValidLinkedAccountArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidPackageArn` <a name="isValidPackageArn" id="@cdk_utils/iam.coda.CodaResources.isValidPackageArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.isValidPackageArn(arn: string)
```

Validates whether a string is a valid ARN for the package resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.isValidPackageArn.parameter.arn"></a>

- *Type:* string

---

##### `linkedAccount` <a name="linkedAccount" id="@cdk_utils/iam.coda.CodaResources.linkedAccount"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.linkedAccount(props: CodaLinkedAccountArnProps)
```

Builds an ARN for the linked-account resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.coda.CodaResources.linkedAccount.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.coda.CodaLinkedAccountArnProps">CodaLinkedAccountArnProps</a>

---

##### `package` <a name="package" id="@cdk_utils/iam.coda.CodaResources.package"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.package(props: CodaPackageArnProps)
```

Builds an ARN for the package resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.coda.CodaResources.package.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.coda.CodaPackageArnProps">CodaPackageArnProps</a>

---

##### `parseAccessGroupArn` <a name="parseAccessGroupArn" id="@cdk_utils/iam.coda.CodaResources.parseAccessGroupArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.parseAccessGroupArn(arn: string)
```

Parses a access-group ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.parseAccessGroupArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCapabilityArn` <a name="parseCapabilityArn" id="@cdk_utils/iam.coda.CodaResources.parseCapabilityArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.parseCapabilityArn(arn: string)
```

Parses a capability ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.parseCapabilityArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCapabilityGrantArn` <a name="parseCapabilityGrantArn" id="@cdk_utils/iam.coda.CodaResources.parseCapabilityGrantArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.parseCapabilityGrantArn(arn: string)
```

Parses a capability-grant ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.parseCapabilityGrantArn.parameter.arn"></a>

- *Type:* string

---

##### `parseDelegationArn` <a name="parseDelegationArn" id="@cdk_utils/iam.coda.CodaResources.parseDelegationArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.parseDelegationArn(arn: string)
```

Parses a delegation ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.parseDelegationArn.parameter.arn"></a>

- *Type:* string

---

##### `parseLinkedAccountArn` <a name="parseLinkedAccountArn" id="@cdk_utils/iam.coda.CodaResources.parseLinkedAccountArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.parseLinkedAccountArn(arn: string)
```

Parses a linked-account ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.parseLinkedAccountArn.parameter.arn"></a>

- *Type:* string

---

##### `parsePackageArn` <a name="parsePackageArn" id="@cdk_utils/iam.coda.CodaResources.parsePackageArn"></a>

```typescript
import { coda } from '@cdk_utils/iam'

coda.CodaResources.parsePackageArn(arn: string)
```

Parses a package ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda.CodaResources.parsePackageArn.parameter.arn"></a>

- *Type:* string

---




