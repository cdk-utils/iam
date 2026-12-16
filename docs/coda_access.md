# `coda_access` Submodule <a name="`coda_access` Submodule" id="@cdk_utils/iam.coda_access"></a>


## Structs <a name="Structs" id="Structs"></a>

### CodaAccessCapabilityGrantArnComponents <a name="CodaAccessCapabilityGrantArnComponents" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents"></a>

Parsed components of a capability-grant ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents.Initializer"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

const codaAccessCapabilityGrantArnComponents: coda_access.CodaAccessCapabilityGrantArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents.property.capabilityGrantId">capabilityGrantId</a></code> | <code>string</code> | The CapabilityGrantId component. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `capabilityGrantId`<sup>Required</sup> <a name="capabilityGrantId" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents.property.capabilityGrantId"></a>

```typescript
public readonly capabilityGrantId: string;
```

- *Type:* string

The CapabilityGrantId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

### CodaAccessCapabilityGrantArnProps <a name="CodaAccessCapabilityGrantArnProps" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps"></a>

Properties for building a capability-grant ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps.Initializer"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

const codaAccessCapabilityGrantArnProps: coda_access.CodaAccessCapabilityGrantArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps.property.capabilityGrantId">capabilityGrantId</a></code> | <code>string</code> | The CapabilityGrantId component of the ARN. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |

---

##### `capabilityGrantId`<sup>Required</sup> <a name="capabilityGrantId" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps.property.capabilityGrantId"></a>

```typescript
public readonly capabilityGrantId: string;
```

- *Type:* string

The CapabilityGrantId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

## Classes <a name="Classes" id="Classes"></a>

### CodaAccessActions <a name="CodaAccessActions" id="@cdk_utils/iam.coda_access.CodaAccessActions"></a>

IAM action constants for the coda-access service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda_access.CodaAccessActions.Initializer"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

new coda_access.CodaAccessActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessActions.property.IssueGrantContext">IssueGrantContext</a></code> | <code>string</code> | [Write] coda-access:IssueGrantContext. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.coda_access.CodaAccessActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.coda_access.CodaAccessActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.coda_access.CodaAccessActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.coda_access.CodaAccessActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.coda_access.CodaAccessActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `IssueGrantContext`<sup>Required</sup> <a name="IssueGrantContext" id="@cdk_utils/iam.coda_access.CodaAccessActions.property.IssueGrantContext"></a>

```typescript
public readonly IssueGrantContext: string;
```

- *Type:* string

[Write] coda-access:IssueGrantContext.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.coda_access.CodaAccessActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

### CodaAccessConditions <a name="CodaAccessConditions" id="@cdk_utils/iam.coda_access.CodaAccessConditions"></a>

Condition key constants and builders for coda-access.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda_access.CodaAccessConditions.Initializer"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

new coda_access.CodaAccessConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.coda_access.CodaAccessConditions.resourceTag"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

coda_access.CodaAccessConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.coda_access.CodaAccessConditions.resourceTag.parameter.value"></a>

- *Type:* string

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessConditions.property.CAPABILITY_ARN">CAPABILITY_ARN</a></code> | <code>string</code> | Condition key: coda:CapabilityArn (ARN). |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessConditions.property.DELEGATION_ARN">DELEGATION_ARN</a></code> | <code>string</code> | Condition key: coda:DelegationArn (ARN). |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessConditions.property.GRANT_TYPE">GRANT_TYPE</a></code> | <code>string</code> | Condition key: coda:GrantType (String). |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessConditions.property.LINKED_ACCOUNT_ID">LINKED_ACCOUNT_ID</a></code> | <code>string</code> | Condition key: coda:LinkedAccountId (String). |

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.coda_access.CodaAccessConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `CAPABILITY_ARN`<sup>Required</sup> <a name="CAPABILITY_ARN" id="@cdk_utils/iam.coda_access.CodaAccessConditions.property.CAPABILITY_ARN"></a>

```typescript
public readonly CAPABILITY_ARN: string;
```

- *Type:* string

Condition key: coda:CapabilityArn (ARN).

---

##### `DELEGATION_ARN`<sup>Required</sup> <a name="DELEGATION_ARN" id="@cdk_utils/iam.coda_access.CodaAccessConditions.property.DELEGATION_ARN"></a>

```typescript
public readonly DELEGATION_ARN: string;
```

- *Type:* string

Condition key: coda:DelegationArn (ARN).

---

##### `GRANT_TYPE`<sup>Required</sup> <a name="GRANT_TYPE" id="@cdk_utils/iam.coda_access.CodaAccessConditions.property.GRANT_TYPE"></a>

```typescript
public readonly GRANT_TYPE: string;
```

- *Type:* string

Condition key: coda:GrantType (String).

---

##### `LINKED_ACCOUNT_ID`<sup>Required</sup> <a name="LINKED_ACCOUNT_ID" id="@cdk_utils/iam.coda_access.CodaAccessConditions.property.LINKED_ACCOUNT_ID"></a>

```typescript
public readonly LINKED_ACCOUNT_ID: string;
```

- *Type:* string

Condition key: coda:LinkedAccountId (String).

---

### CodaAccessOperations <a name="CodaAccessOperations" id="@cdk_utils/iam.coda_access.CodaAccessOperations"></a>

API operation to required IAM actions mapping for coda-access.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda_access.CodaAccessOperations.Initializer"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

new coda_access.CodaAccessOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessOperations.property.IssueGrantContext">IssueGrantContext</a></code> | <code>string[]</code> | IAM actions required for the IssueGrantContext API call. |

---

##### `IssueGrantContext`<sup>Required</sup> <a name="IssueGrantContext" id="@cdk_utils/iam.coda_access.CodaAccessOperations.property.IssueGrantContext"></a>

```typescript
public readonly IssueGrantContext: string[];
```

- *Type:* string[]

IAM actions required for the IssueGrantContext API call.

---

### CodaAccessResources <a name="CodaAccessResources" id="@cdk_utils/iam.coda_access.CodaAccessResources"></a>

ARN builders, validators, and parsers for coda-access resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.coda_access.CodaAccessResources.Initializer"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

new coda_access.CodaAccessResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessResources.capabilityGrant">capabilityGrant</a></code> | Builds an ARN for the capability-grant resource. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessResources.isValidCapabilityGrantArn">isValidCapabilityGrantArn</a></code> | Validates whether a string is a valid ARN for the capability-grant resource. |
| <code><a href="#@cdk_utils/iam.coda_access.CodaAccessResources.parseCapabilityGrantArn">parseCapabilityGrantArn</a></code> | Parses a capability-grant ARN into its components. |

---

##### `capabilityGrant` <a name="capabilityGrant" id="@cdk_utils/iam.coda_access.CodaAccessResources.capabilityGrant"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

coda_access.CodaAccessResources.capabilityGrant(props: CodaAccessCapabilityGrantArnProps)
```

Builds an ARN for the capability-grant resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.coda_access.CodaAccessResources.capabilityGrant.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.coda_access.CodaAccessCapabilityGrantArnProps">CodaAccessCapabilityGrantArnProps</a>

---

##### `isValidCapabilityGrantArn` <a name="isValidCapabilityGrantArn" id="@cdk_utils/iam.coda_access.CodaAccessResources.isValidCapabilityGrantArn"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

coda_access.CodaAccessResources.isValidCapabilityGrantArn(arn: string)
```

Validates whether a string is a valid ARN for the capability-grant resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda_access.CodaAccessResources.isValidCapabilityGrantArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCapabilityGrantArn` <a name="parseCapabilityGrantArn" id="@cdk_utils/iam.coda_access.CodaAccessResources.parseCapabilityGrantArn"></a>

```typescript
import { coda_access } from '@cdk_utils/iam'

coda_access.CodaAccessResources.parseCapabilityGrantArn(arn: string)
```

Parses a capability-grant ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.coda_access.CodaAccessResources.parseCapabilityGrantArn.parameter.arn"></a>

- *Type:* string

---




