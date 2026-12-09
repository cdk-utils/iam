# `startups` Submodule <a name="`startups` Submodule" id="@cdk_utils/iam.startups"></a>


## Structs <a name="Structs" id="Structs"></a>

### StartupsBenefitRedemptionArnComponents <a name="StartupsBenefitRedemptionArnComponents" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents"></a>

Parsed components of a benefit-redemption ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.Initializer"></a>

```typescript
import { startups } from '@cdk_utils/iam'

const startupsBenefitRedemptionArnComponents: startups.StartupsBenefitRedemptionArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.benefitRedemptionId">benefitRedemptionId</a></code> | <code>string</code> | The BenefitRedemptionId component. |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `benefitRedemptionId`<sup>Required</sup> <a name="benefitRedemptionId" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.benefitRedemptionId"></a>

```typescript
public readonly benefitRedemptionId: string;
```

- *Type:* string

The BenefitRedemptionId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### StartupsBenefitRedemptionArnProps <a name="StartupsBenefitRedemptionArnProps" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps"></a>

Properties for building a benefit-redemption ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.Initializer"></a>

```typescript
import { startups } from '@cdk_utils/iam'

const startupsBenefitRedemptionArnProps: startups.StartupsBenefitRedemptionArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.benefitRedemptionId">benefitRedemptionId</a></code> | <code>string</code> | The BenefitRedemptionId component of the ARN. |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `benefitRedemptionId`<sup>Required</sup> <a name="benefitRedemptionId" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.benefitRedemptionId"></a>

```typescript
public readonly benefitRedemptionId: string;
```

- *Type:* string

The BenefitRedemptionId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### StartupsActions <a name="StartupsActions" id="@cdk_utils/iam.startups.StartupsActions"></a>

IAM action constants for the startups service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.startups.StartupsActions.Initializer"></a>

```typescript
import { startups } from '@cdk_utils/iam'

new startups.StartupsActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.actionGetBenefitRedemption">actionGetBenefitRedemption</a></code> | <code>string</code> | [Read] startups:GetBenefitRedemption. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.actionGetSpendSummary">actionGetSpendSummary</a></code> | <code>string</code> | [Read] startups:GetSpendSummary. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.ListBenefitRedemptions">ListBenefitRedemptions</a></code> | <code>string</code> | [List] startups:ListBenefitRedemptions. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.startups.StartupsActions.property.StartBenefitRedemption">StartBenefitRedemption</a></code> | <code>string</code> | [Write] startups:StartBenefitRedemption. |

---

##### `actionGetBenefitRedemption`<sup>Required</sup> <a name="actionGetBenefitRedemption" id="@cdk_utils/iam.startups.StartupsActions.property.actionGetBenefitRedemption"></a>

```typescript
public readonly actionGetBenefitRedemption: string;
```

- *Type:* string

[Read] startups:GetBenefitRedemption.

---

##### `actionGetSpendSummary`<sup>Required</sup> <a name="actionGetSpendSummary" id="@cdk_utils/iam.startups.StartupsActions.property.actionGetSpendSummary"></a>

```typescript
public readonly actionGetSpendSummary: string;
```

- *Type:* string

[Read] startups:GetSpendSummary.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.startups.StartupsActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.startups.StartupsActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.startups.StartupsActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.startups.StartupsActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.startups.StartupsActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `ListBenefitRedemptions`<sup>Required</sup> <a name="ListBenefitRedemptions" id="@cdk_utils/iam.startups.StartupsActions.property.ListBenefitRedemptions"></a>

```typescript
public readonly ListBenefitRedemptions: string;
```

- *Type:* string

[List] startups:ListBenefitRedemptions.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.startups.StartupsActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `StartBenefitRedemption`<sup>Required</sup> <a name="StartBenefitRedemption" id="@cdk_utils/iam.startups.StartupsActions.property.StartBenefitRedemption"></a>

```typescript
public readonly StartBenefitRedemption: string;
```

- *Type:* string

[Write] startups:StartBenefitRedemption.

---

### StartupsOperations <a name="StartupsOperations" id="@cdk_utils/iam.startups.StartupsOperations"></a>

API operation to required IAM actions mapping for startups.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.startups.StartupsOperations.Initializer"></a>

```typescript
import { startups } from '@cdk_utils/iam'

new startups.StartupsOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.startups.StartupsOperations.property.opGetSpendSummary">opGetSpendSummary</a></code> | <code>string[]</code> | IAM actions required for the GetSpendSummary API call. |

---

##### `opGetSpendSummary`<sup>Required</sup> <a name="opGetSpendSummary" id="@cdk_utils/iam.startups.StartupsOperations.property.opGetSpendSummary"></a>

```typescript
public readonly opGetSpendSummary: string[];
```

- *Type:* string[]

IAM actions required for the GetSpendSummary API call.

---

### StartupsResources <a name="StartupsResources" id="@cdk_utils/iam.startups.StartupsResources"></a>

ARN builders, validators, and parsers for startups resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.startups.StartupsResources.Initializer"></a>

```typescript
import { startups } from '@cdk_utils/iam'

new startups.StartupsResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.startups.StartupsResources.benefitRedemption">benefitRedemption</a></code> | Builds an ARN for the benefit-redemption resource. |
| <code><a href="#@cdk_utils/iam.startups.StartupsResources.isValidBenefitRedemptionArn">isValidBenefitRedemptionArn</a></code> | Validates whether a string is a valid ARN for the benefit-redemption resource. |
| <code><a href="#@cdk_utils/iam.startups.StartupsResources.parseBenefitRedemptionArn">parseBenefitRedemptionArn</a></code> | Parses a benefit-redemption ARN into its components. |

---

##### `benefitRedemption` <a name="benefitRedemption" id="@cdk_utils/iam.startups.StartupsResources.benefitRedemption"></a>

```typescript
import { startups } from '@cdk_utils/iam'

startups.StartupsResources.benefitRedemption(props: StartupsBenefitRedemptionArnProps)
```

Builds an ARN for the benefit-redemption resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.startups.StartupsResources.benefitRedemption.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.startups.StartupsBenefitRedemptionArnProps">StartupsBenefitRedemptionArnProps</a>

---

##### `isValidBenefitRedemptionArn` <a name="isValidBenefitRedemptionArn" id="@cdk_utils/iam.startups.StartupsResources.isValidBenefitRedemptionArn"></a>

```typescript
import { startups } from '@cdk_utils/iam'

startups.StartupsResources.isValidBenefitRedemptionArn(arn: string)
```

Validates whether a string is a valid ARN for the benefit-redemption resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.startups.StartupsResources.isValidBenefitRedemptionArn.parameter.arn"></a>

- *Type:* string

---

##### `parseBenefitRedemptionArn` <a name="parseBenefitRedemptionArn" id="@cdk_utils/iam.startups.StartupsResources.parseBenefitRedemptionArn"></a>

```typescript
import { startups } from '@cdk_utils/iam'

startups.StartupsResources.parseBenefitRedemptionArn(arn: string)
```

Parses a benefit-redemption ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.startups.StartupsResources.parseBenefitRedemptionArn.parameter.arn"></a>

- *Type:* string

---




