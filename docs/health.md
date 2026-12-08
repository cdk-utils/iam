# `health` Submodule <a name="`health` Submodule" id="@cdk_utils/iam.health"></a>


## Structs <a name="Structs" id="Structs"></a>

### HealthEventArnComponents <a name="HealthEventArnComponents" id="@cdk_utils/iam.health.HealthEventArnComponents"></a>

Parsed components of a event ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.health.HealthEventArnComponents.Initializer"></a>

```typescript
import { health } from '@cdk_utils/iam'

const healthEventArnComponents: health.HealthEventArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnComponents.property.eventTypeCode">eventTypeCode</a></code> | <code>string</code> | The EventTypeCode component. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnComponents.property.service">service</a></code> | <code>string</code> | The Service component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.health.HealthEventArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `eventTypeCode`<sup>Required</sup> <a name="eventTypeCode" id="@cdk_utils/iam.health.HealthEventArnComponents.property.eventTypeCode"></a>

```typescript
public readonly eventTypeCode: string;
```

- *Type:* string

The EventTypeCode component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.health.HealthEventArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.health.HealthEventArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

##### `service`<sup>Required</sup> <a name="service" id="@cdk_utils/iam.health.HealthEventArnComponents.property.service"></a>

```typescript
public readonly service: string;
```

- *Type:* string

The Service component.

---

### HealthEventArnProps <a name="HealthEventArnProps" id="@cdk_utils/iam.health.HealthEventArnProps"></a>

Properties for building a event ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.health.HealthEventArnProps.Initializer"></a>

```typescript
import { health } from '@cdk_utils/iam'

const healthEventArnProps: health.HealthEventArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnProps.property.eventTypeCode">eventTypeCode</a></code> | <code>string</code> | The EventTypeCode component of the ARN. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnProps.property.service">service</a></code> | <code>string</code> | The Service component of the ARN. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.health.HealthEventArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `eventTypeCode`<sup>Required</sup> <a name="eventTypeCode" id="@cdk_utils/iam.health.HealthEventArnProps.property.eventTypeCode"></a>

```typescript
public readonly eventTypeCode: string;
```

- *Type:* string

The EventTypeCode component of the ARN.

---

##### `service`<sup>Required</sup> <a name="service" id="@cdk_utils/iam.health.HealthEventArnProps.property.service"></a>

```typescript
public readonly service: string;
```

- *Type:* string

The Service component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.health.HealthEventArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.health.HealthEventArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.health.HealthEventArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### HealthActions <a name="HealthActions" id="@cdk_utils/iam.health.HealthActions"></a>

IAM action constants for the health service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.health.HealthActions.Initializer"></a>

```typescript
import { health } from '@cdk_utils/iam'

new health.HealthActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.ConfigureTags">ConfigureTags</a></code> | <code>string</code> | [Write] health:ConfigureTags. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.ConfigureTagsForOrganization">ConfigureTagsForOrganization</a></code> | <code>string</code> | [Write] health:ConfigureTagsForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeAffectedAccountsForOrganization">DescribeAffectedAccountsForOrganization</a></code> | <code>string</code> | [Read] health:DescribeAffectedAccountsForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeAffectedEntities">DescribeAffectedEntities</a></code> | <code>string</code> | [Read] health:DescribeAffectedEntities. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeAffectedEntitiesForOrganization">DescribeAffectedEntitiesForOrganization</a></code> | <code>string</code> | [Read] health:DescribeAffectedEntitiesForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEntityAggregates">DescribeEntityAggregates</a></code> | <code>string</code> | [Read] health:DescribeEntityAggregates. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEntityAggregatesForOrganization">DescribeEntityAggregatesForOrganization</a></code> | <code>string</code> | [Read] health:DescribeEntityAggregatesForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEventAggregates">DescribeEventAggregates</a></code> | <code>string</code> | [Read] health:DescribeEventAggregates. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEventDetails">DescribeEventDetails</a></code> | <code>string</code> | [Read] health:DescribeEventDetails. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEventDetailsForOrganization">DescribeEventDetailsForOrganization</a></code> | <code>string</code> | [Read] health:DescribeEventDetailsForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEvents">DescribeEvents</a></code> | <code>string</code> | [Read] health:DescribeEvents. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEventsForOrganization">DescribeEventsForOrganization</a></code> | <code>string</code> | [Read] health:DescribeEventsForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeEventTypes">DescribeEventTypes</a></code> | <code>string</code> | [Read] health:DescribeEventTypes. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeHealthServiceStatusForOrganization">DescribeHealthServiceStatusForOrganization</a></code> | <code>string</code> | [Read] health:DescribeHealthServiceStatusForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeServiceLifecycle">DescribeServiceLifecycle</a></code> | <code>string</code> | [Read] health:DescribeServiceLifecycle. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeTagKeys">DescribeTagKeys</a></code> | <code>string</code> | [Read] health:DescribeTagKeys. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeTagKeysForOrganization">DescribeTagKeysForOrganization</a></code> | <code>string</code> | [Read] health:DescribeTagKeysForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeTags">DescribeTags</a></code> | <code>string</code> | [Read] health:DescribeTags. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeTagsForOrganization">DescribeTagsForOrganization</a></code> | <code>string</code> | [Read] health:DescribeTagsForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeTagsOnboardingStatus">DescribeTagsOnboardingStatus</a></code> | <code>string</code> | [Read] health:DescribeTagsOnboardingStatus. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DescribeTagsOnboardingStatusForOrganization">DescribeTagsOnboardingStatusForOrganization</a></code> | <code>string</code> | [Read] health:DescribeTagsOnboardingStatusForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DisableHealthServiceAccessForOrganization">DisableHealthServiceAccessForOrganization</a></code> | <code>string</code> | [PermissionManagement] health:DisableHealthServiceAccessForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DisableTags">DisableTags</a></code> | <code>string</code> | [Write] health:DisableTags. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.DisableTagsForOrganization">DisableTagsForOrganization</a></code> | <code>string</code> | [Write] health:DisableTagsForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.EnableHealthServiceAccessForOrganization">EnableHealthServiceAccessForOrganization</a></code> | <code>string</code> | [PermissionManagement] health:EnableHealthServiceAccessForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.EnableTags">EnableTags</a></code> | <code>string</code> | [Write] health:EnableTags. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.EnableTagsForOrganization">EnableTagsForOrganization</a></code> | <code>string</code> | [Write] health:EnableTagsForOrganization. |
| <code><a href="#@cdk_utils/iam.health.HealthActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.health.HealthActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.health.HealthActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.health.HealthActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.health.HealthActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.health.HealthActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `ConfigureTags`<sup>Required</sup> <a name="ConfigureTags" id="@cdk_utils/iam.health.HealthActions.property.ConfigureTags"></a>

```typescript
public readonly ConfigureTags: string;
```

- *Type:* string

[Write] health:ConfigureTags.

---

##### `ConfigureTagsForOrganization`<sup>Required</sup> <a name="ConfigureTagsForOrganization" id="@cdk_utils/iam.health.HealthActions.property.ConfigureTagsForOrganization"></a>

```typescript
public readonly ConfigureTagsForOrganization: string;
```

- *Type:* string

[Write] health:ConfigureTagsForOrganization.

---

##### `DescribeAffectedAccountsForOrganization`<sup>Required</sup> <a name="DescribeAffectedAccountsForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeAffectedAccountsForOrganization"></a>

```typescript
public readonly DescribeAffectedAccountsForOrganization: string;
```

- *Type:* string

[Read] health:DescribeAffectedAccountsForOrganization.

---

##### `DescribeAffectedEntities`<sup>Required</sup> <a name="DescribeAffectedEntities" id="@cdk_utils/iam.health.HealthActions.property.DescribeAffectedEntities"></a>

```typescript
public readonly DescribeAffectedEntities: string;
```

- *Type:* string

[Read] health:DescribeAffectedEntities.

---

##### `DescribeAffectedEntitiesForOrganization`<sup>Required</sup> <a name="DescribeAffectedEntitiesForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeAffectedEntitiesForOrganization"></a>

```typescript
public readonly DescribeAffectedEntitiesForOrganization: string;
```

- *Type:* string

[Read] health:DescribeAffectedEntitiesForOrganization.

---

##### `DescribeEntityAggregates`<sup>Required</sup> <a name="DescribeEntityAggregates" id="@cdk_utils/iam.health.HealthActions.property.DescribeEntityAggregates"></a>

```typescript
public readonly DescribeEntityAggregates: string;
```

- *Type:* string

[Read] health:DescribeEntityAggregates.

---

##### `DescribeEntityAggregatesForOrganization`<sup>Required</sup> <a name="DescribeEntityAggregatesForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeEntityAggregatesForOrganization"></a>

```typescript
public readonly DescribeEntityAggregatesForOrganization: string;
```

- *Type:* string

[Read] health:DescribeEntityAggregatesForOrganization.

---

##### `DescribeEventAggregates`<sup>Required</sup> <a name="DescribeEventAggregates" id="@cdk_utils/iam.health.HealthActions.property.DescribeEventAggregates"></a>

```typescript
public readonly DescribeEventAggregates: string;
```

- *Type:* string

[Read] health:DescribeEventAggregates.

---

##### `DescribeEventDetails`<sup>Required</sup> <a name="DescribeEventDetails" id="@cdk_utils/iam.health.HealthActions.property.DescribeEventDetails"></a>

```typescript
public readonly DescribeEventDetails: string;
```

- *Type:* string

[Read] health:DescribeEventDetails.

---

##### `DescribeEventDetailsForOrganization`<sup>Required</sup> <a name="DescribeEventDetailsForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeEventDetailsForOrganization"></a>

```typescript
public readonly DescribeEventDetailsForOrganization: string;
```

- *Type:* string

[Read] health:DescribeEventDetailsForOrganization.

---

##### `DescribeEvents`<sup>Required</sup> <a name="DescribeEvents" id="@cdk_utils/iam.health.HealthActions.property.DescribeEvents"></a>

```typescript
public readonly DescribeEvents: string;
```

- *Type:* string

[Read] health:DescribeEvents.

---

##### `DescribeEventsForOrganization`<sup>Required</sup> <a name="DescribeEventsForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeEventsForOrganization"></a>

```typescript
public readonly DescribeEventsForOrganization: string;
```

- *Type:* string

[Read] health:DescribeEventsForOrganization.

---

##### `DescribeEventTypes`<sup>Required</sup> <a name="DescribeEventTypes" id="@cdk_utils/iam.health.HealthActions.property.DescribeEventTypes"></a>

```typescript
public readonly DescribeEventTypes: string;
```

- *Type:* string

[Read] health:DescribeEventTypes.

---

##### `DescribeHealthServiceStatusForOrganization`<sup>Required</sup> <a name="DescribeHealthServiceStatusForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeHealthServiceStatusForOrganization"></a>

```typescript
public readonly DescribeHealthServiceStatusForOrganization: string;
```

- *Type:* string

[Read] health:DescribeHealthServiceStatusForOrganization.

---

##### `DescribeServiceLifecycle`<sup>Required</sup> <a name="DescribeServiceLifecycle" id="@cdk_utils/iam.health.HealthActions.property.DescribeServiceLifecycle"></a>

```typescript
public readonly DescribeServiceLifecycle: string;
```

- *Type:* string

[Read] health:DescribeServiceLifecycle.

---

##### `DescribeTagKeys`<sup>Required</sup> <a name="DescribeTagKeys" id="@cdk_utils/iam.health.HealthActions.property.DescribeTagKeys"></a>

```typescript
public readonly DescribeTagKeys: string;
```

- *Type:* string

[Read] health:DescribeTagKeys.

---

##### `DescribeTagKeysForOrganization`<sup>Required</sup> <a name="DescribeTagKeysForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeTagKeysForOrganization"></a>

```typescript
public readonly DescribeTagKeysForOrganization: string;
```

- *Type:* string

[Read] health:DescribeTagKeysForOrganization.

---

##### `DescribeTags`<sup>Required</sup> <a name="DescribeTags" id="@cdk_utils/iam.health.HealthActions.property.DescribeTags"></a>

```typescript
public readonly DescribeTags: string;
```

- *Type:* string

[Read] health:DescribeTags.

---

##### `DescribeTagsForOrganization`<sup>Required</sup> <a name="DescribeTagsForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeTagsForOrganization"></a>

```typescript
public readonly DescribeTagsForOrganization: string;
```

- *Type:* string

[Read] health:DescribeTagsForOrganization.

---

##### `DescribeTagsOnboardingStatus`<sup>Required</sup> <a name="DescribeTagsOnboardingStatus" id="@cdk_utils/iam.health.HealthActions.property.DescribeTagsOnboardingStatus"></a>

```typescript
public readonly DescribeTagsOnboardingStatus: string;
```

- *Type:* string

[Read] health:DescribeTagsOnboardingStatus.

---

##### `DescribeTagsOnboardingStatusForOrganization`<sup>Required</sup> <a name="DescribeTagsOnboardingStatusForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DescribeTagsOnboardingStatusForOrganization"></a>

```typescript
public readonly DescribeTagsOnboardingStatusForOrganization: string;
```

- *Type:* string

[Read] health:DescribeTagsOnboardingStatusForOrganization.

---

##### `DisableHealthServiceAccessForOrganization`<sup>Required</sup> <a name="DisableHealthServiceAccessForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DisableHealthServiceAccessForOrganization"></a>

```typescript
public readonly DisableHealthServiceAccessForOrganization: string;
```

- *Type:* string

[PermissionManagement] health:DisableHealthServiceAccessForOrganization.

---

##### `DisableTags`<sup>Required</sup> <a name="DisableTags" id="@cdk_utils/iam.health.HealthActions.property.DisableTags"></a>

```typescript
public readonly DisableTags: string;
```

- *Type:* string

[Write] health:DisableTags.

---

##### `DisableTagsForOrganization`<sup>Required</sup> <a name="DisableTagsForOrganization" id="@cdk_utils/iam.health.HealthActions.property.DisableTagsForOrganization"></a>

```typescript
public readonly DisableTagsForOrganization: string;
```

- *Type:* string

[Write] health:DisableTagsForOrganization.

---

##### `EnableHealthServiceAccessForOrganization`<sup>Required</sup> <a name="EnableHealthServiceAccessForOrganization" id="@cdk_utils/iam.health.HealthActions.property.EnableHealthServiceAccessForOrganization"></a>

```typescript
public readonly EnableHealthServiceAccessForOrganization: string;
```

- *Type:* string

[PermissionManagement] health:EnableHealthServiceAccessForOrganization.

---

##### `EnableTags`<sup>Required</sup> <a name="EnableTags" id="@cdk_utils/iam.health.HealthActions.property.EnableTags"></a>

```typescript
public readonly EnableTags: string;
```

- *Type:* string

[Write] health:EnableTags.

---

##### `EnableTagsForOrganization`<sup>Required</sup> <a name="EnableTagsForOrganization" id="@cdk_utils/iam.health.HealthActions.property.EnableTagsForOrganization"></a>

```typescript
public readonly EnableTagsForOrganization: string;
```

- *Type:* string

[Write] health:EnableTagsForOrganization.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.health.HealthActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

### HealthConditions <a name="HealthConditions" id="@cdk_utils/iam.health.HealthConditions"></a>

Condition key constants and builders for health.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.health.HealthConditions.Initializer"></a>

```typescript
import { health } from '@cdk_utils/iam'

new health.HealthConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.eventTypeCode">eventTypeCode</a></code> | Generates a condition block for `health:eventTypeCode`. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.service">service</a></code> | Generates a condition block for `health:service`. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.tagChannel">tagChannel</a></code> | Generates a condition block for `health:TagChannel`. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `eventTypeCode` <a name="eventTypeCode" id="@cdk_utils/iam.health.HealthConditions.eventTypeCode"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthConditions.eventTypeCode(value: string)
```

Generates a condition block for `health:eventTypeCode`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.health.HealthConditions.eventTypeCode.parameter.value"></a>

- *Type:* string

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.health.HealthConditions.requestTag"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.health.HealthConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `service` <a name="service" id="@cdk_utils/iam.health.HealthConditions.service"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthConditions.service(value: string)
```

Generates a condition block for `health:service`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.health.HealthConditions.service.parameter.value"></a>

- *Type:* string

---

##### `tagChannel` <a name="tagChannel" id="@cdk_utils/iam.health.HealthConditions.tagChannel"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthConditions.tagChannel(values: string[])
```

Generates a condition block for `health:TagChannel`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.health.HealthConditions.tagChannel.parameter.values"></a>

- *Type:* string[]

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.health.HealthConditions.tagKeys"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.health.HealthConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.ConfigureTagsConditionKeys">ConfigureTagsConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ConfigureTags action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.ConfigureTagsForOrganizationConditionKeys">ConfigureTagsForOrganizationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ConfigureTagsForOrganization action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeAffectedAccountsForOrganizationConditionKeys">DescribeAffectedAccountsForOrganizationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeAffectedAccountsForOrganization action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeAffectedEntitiesConditionKeys">DescribeAffectedEntitiesConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeAffectedEntities action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeAffectedEntitiesForOrganizationConditionKeys">DescribeAffectedEntitiesForOrganizationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeAffectedEntitiesForOrganization action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeEntityAggregatesConditionKeys">DescribeEntityAggregatesConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeEntityAggregates action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeEntityAggregatesForOrganizationConditionKeys">DescribeEntityAggregatesForOrganizationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeEntityAggregatesForOrganization action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeEventAggregatesConditionKeys">DescribeEventAggregatesConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeEventAggregates action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeEventDetailsConditionKeys">DescribeEventDetailsConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeEventDetails action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeEventsConditionKeys">DescribeEventsConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeEvents action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.DescribeEventsForOrganizationConditionKeys">DescribeEventsForOrganizationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DescribeEventsForOrganization action. |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.EVENT_TYPE_CODE">EVENT_TYPE_CODE</a></code> | <code>string</code> | Condition key: health:eventTypeCode (String). |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.SERVICE">SERVICE</a></code> | <code>string</code> | Condition key: health:service (String). |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.TAG_CHANNEL">TAG_CHANNEL</a></code> | <code>string</code> | Condition key: health:TagChannel (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.health.HealthConditions.property.TAG_KEYS">TAG_KEYS</a></code> | <code>string</code> | Condition key: health:TagKeys (ArrayOfString). |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.health.HealthConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.health.HealthConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `ConfigureTagsConditionKeys`<sup>Required</sup> <a name="ConfigureTagsConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.ConfigureTagsConditionKeys"></a>

```typescript
public readonly ConfigureTagsConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ConfigureTags action.

---

##### `ConfigureTagsForOrganizationConditionKeys`<sup>Required</sup> <a name="ConfigureTagsForOrganizationConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.ConfigureTagsForOrganizationConditionKeys"></a>

```typescript
public readonly ConfigureTagsForOrganizationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ConfigureTagsForOrganization action.

---

##### `DescribeAffectedAccountsForOrganizationConditionKeys`<sup>Required</sup> <a name="DescribeAffectedAccountsForOrganizationConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeAffectedAccountsForOrganizationConditionKeys"></a>

```typescript
public readonly DescribeAffectedAccountsForOrganizationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeAffectedAccountsForOrganization action.

---

##### `DescribeAffectedEntitiesConditionKeys`<sup>Required</sup> <a name="DescribeAffectedEntitiesConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeAffectedEntitiesConditionKeys"></a>

```typescript
public readonly DescribeAffectedEntitiesConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeAffectedEntities action.

---

##### `DescribeAffectedEntitiesForOrganizationConditionKeys`<sup>Required</sup> <a name="DescribeAffectedEntitiesForOrganizationConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeAffectedEntitiesForOrganizationConditionKeys"></a>

```typescript
public readonly DescribeAffectedEntitiesForOrganizationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeAffectedEntitiesForOrganization action.

---

##### `DescribeEntityAggregatesConditionKeys`<sup>Required</sup> <a name="DescribeEntityAggregatesConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeEntityAggregatesConditionKeys"></a>

```typescript
public readonly DescribeEntityAggregatesConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeEntityAggregates action.

---

##### `DescribeEntityAggregatesForOrganizationConditionKeys`<sup>Required</sup> <a name="DescribeEntityAggregatesForOrganizationConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeEntityAggregatesForOrganizationConditionKeys"></a>

```typescript
public readonly DescribeEntityAggregatesForOrganizationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeEntityAggregatesForOrganization action.

---

##### `DescribeEventAggregatesConditionKeys`<sup>Required</sup> <a name="DescribeEventAggregatesConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeEventAggregatesConditionKeys"></a>

```typescript
public readonly DescribeEventAggregatesConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeEventAggregates action.

---

##### `DescribeEventDetailsConditionKeys`<sup>Required</sup> <a name="DescribeEventDetailsConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeEventDetailsConditionKeys"></a>

```typescript
public readonly DescribeEventDetailsConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeEventDetails action.

---

##### `DescribeEventsConditionKeys`<sup>Required</sup> <a name="DescribeEventsConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeEventsConditionKeys"></a>

```typescript
public readonly DescribeEventsConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeEvents action.

---

##### `DescribeEventsForOrganizationConditionKeys`<sup>Required</sup> <a name="DescribeEventsForOrganizationConditionKeys" id="@cdk_utils/iam.health.HealthConditions.property.DescribeEventsForOrganizationConditionKeys"></a>

```typescript
public readonly DescribeEventsForOrganizationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DescribeEventsForOrganization action.

---

##### `EVENT_TYPE_CODE`<sup>Required</sup> <a name="EVENT_TYPE_CODE" id="@cdk_utils/iam.health.HealthConditions.property.EVENT_TYPE_CODE"></a>

```typescript
public readonly EVENT_TYPE_CODE: string;
```

- *Type:* string

Condition key: health:eventTypeCode (String).

---

##### `SERVICE`<sup>Required</sup> <a name="SERVICE" id="@cdk_utils/iam.health.HealthConditions.property.SERVICE"></a>

```typescript
public readonly SERVICE: string;
```

- *Type:* string

Condition key: health:service (String).

---

##### `TAG_CHANNEL`<sup>Required</sup> <a name="TAG_CHANNEL" id="@cdk_utils/iam.health.HealthConditions.property.TAG_CHANNEL"></a>

```typescript
public readonly TAG_CHANNEL: string;
```

- *Type:* string

Condition key: health:TagChannel (ArrayOfString).

---

##### `TAG_KEYS`<sup>Required</sup> <a name="TAG_KEYS" id="@cdk_utils/iam.health.HealthConditions.property.TAG_KEYS"></a>

```typescript
public readonly TAG_KEYS: string;
```

- *Type:* string

Condition key: health:TagKeys (ArrayOfString).

---

### HealthOperations <a name="HealthOperations" id="@cdk_utils/iam.health.HealthOperations"></a>

API operation to required IAM actions mapping for health.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.health.HealthOperations.Initializer"></a>

```typescript
import { health } from '@cdk_utils/iam'

new health.HealthOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.ConfigureTags">ConfigureTags</a></code> | <code>string[]</code> | IAM actions required for the ConfigureTags API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.ConfigureTagsForOrganization">ConfigureTagsForOrganization</a></code> | <code>string[]</code> | IAM actions required for the ConfigureTagsForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeAffectedAccountsForOrganization">DescribeAffectedAccountsForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeAffectedAccountsForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeAffectedEntities">DescribeAffectedEntities</a></code> | <code>string[]</code> | IAM actions required for the DescribeAffectedEntities API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeAffectedEntitiesForOrganization">DescribeAffectedEntitiesForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeAffectedEntitiesForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEntityAggregates">DescribeEntityAggregates</a></code> | <code>string[]</code> | IAM actions required for the DescribeEntityAggregates API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEntityAggregatesForOrganization">DescribeEntityAggregatesForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeEntityAggregatesForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEventAggregates">DescribeEventAggregates</a></code> | <code>string[]</code> | IAM actions required for the DescribeEventAggregates API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEventDetails">DescribeEventDetails</a></code> | <code>string[]</code> | IAM actions required for the DescribeEventDetails API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEventDetailsForOrganization">DescribeEventDetailsForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeEventDetailsForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEvents">DescribeEvents</a></code> | <code>string[]</code> | IAM actions required for the DescribeEvents API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEventsForOrganization">DescribeEventsForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeEventsForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeEventTypes">DescribeEventTypes</a></code> | <code>string[]</code> | IAM actions required for the DescribeEventTypes API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeHealthServiceStatusForOrganization">DescribeHealthServiceStatusForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeHealthServiceStatusForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeServiceLifecycle">DescribeServiceLifecycle</a></code> | <code>string[]</code> | IAM actions required for the DescribeServiceLifecycle API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeTagKeys">DescribeTagKeys</a></code> | <code>string[]</code> | IAM actions required for the DescribeTagKeys API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeTagKeysForOrganization">DescribeTagKeysForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeTagKeysForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeTags">DescribeTags</a></code> | <code>string[]</code> | IAM actions required for the DescribeTags API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeTagsForOrganization">DescribeTagsForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeTagsForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeTagsOnboardingStatus">DescribeTagsOnboardingStatus</a></code> | <code>string[]</code> | IAM actions required for the DescribeTagsOnboardingStatus API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DescribeTagsOnboardingStatusForOrganization">DescribeTagsOnboardingStatusForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DescribeTagsOnboardingStatusForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DisableHealthServiceAccessForOrganization">DisableHealthServiceAccessForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DisableHealthServiceAccessForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DisableTags">DisableTags</a></code> | <code>string[]</code> | IAM actions required for the DisableTags API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.DisableTagsForOrganization">DisableTagsForOrganization</a></code> | <code>string[]</code> | IAM actions required for the DisableTagsForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.EnableHealthServiceAccessForOrganization">EnableHealthServiceAccessForOrganization</a></code> | <code>string[]</code> | IAM actions required for the EnableHealthServiceAccessForOrganization API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.EnableTags">EnableTags</a></code> | <code>string[]</code> | IAM actions required for the EnableTags API call. |
| <code><a href="#@cdk_utils/iam.health.HealthOperations.property.EnableTagsForOrganization">EnableTagsForOrganization</a></code> | <code>string[]</code> | IAM actions required for the EnableTagsForOrganization API call. |

---

##### `ConfigureTags`<sup>Required</sup> <a name="ConfigureTags" id="@cdk_utils/iam.health.HealthOperations.property.ConfigureTags"></a>

```typescript
public readonly ConfigureTags: string[];
```

- *Type:* string[]

IAM actions required for the ConfigureTags API call.

---

##### `ConfigureTagsForOrganization`<sup>Required</sup> <a name="ConfigureTagsForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.ConfigureTagsForOrganization"></a>

```typescript
public readonly ConfigureTagsForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the ConfigureTagsForOrganization API call.

---

##### `DescribeAffectedAccountsForOrganization`<sup>Required</sup> <a name="DescribeAffectedAccountsForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeAffectedAccountsForOrganization"></a>

```typescript
public readonly DescribeAffectedAccountsForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeAffectedAccountsForOrganization API call.

---

##### `DescribeAffectedEntities`<sup>Required</sup> <a name="DescribeAffectedEntities" id="@cdk_utils/iam.health.HealthOperations.property.DescribeAffectedEntities"></a>

```typescript
public readonly DescribeAffectedEntities: string[];
```

- *Type:* string[]

IAM actions required for the DescribeAffectedEntities API call.

---

##### `DescribeAffectedEntitiesForOrganization`<sup>Required</sup> <a name="DescribeAffectedEntitiesForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeAffectedEntitiesForOrganization"></a>

```typescript
public readonly DescribeAffectedEntitiesForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeAffectedEntitiesForOrganization API call.

---

##### `DescribeEntityAggregates`<sup>Required</sup> <a name="DescribeEntityAggregates" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEntityAggregates"></a>

```typescript
public readonly DescribeEntityAggregates: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEntityAggregates API call.

---

##### `DescribeEntityAggregatesForOrganization`<sup>Required</sup> <a name="DescribeEntityAggregatesForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEntityAggregatesForOrganization"></a>

```typescript
public readonly DescribeEntityAggregatesForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEntityAggregatesForOrganization API call.

---

##### `DescribeEventAggregates`<sup>Required</sup> <a name="DescribeEventAggregates" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEventAggregates"></a>

```typescript
public readonly DescribeEventAggregates: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEventAggregates API call.

---

##### `DescribeEventDetails`<sup>Required</sup> <a name="DescribeEventDetails" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEventDetails"></a>

```typescript
public readonly DescribeEventDetails: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEventDetails API call.

---

##### `DescribeEventDetailsForOrganization`<sup>Required</sup> <a name="DescribeEventDetailsForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEventDetailsForOrganization"></a>

```typescript
public readonly DescribeEventDetailsForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEventDetailsForOrganization API call.

---

##### `DescribeEvents`<sup>Required</sup> <a name="DescribeEvents" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEvents"></a>

```typescript
public readonly DescribeEvents: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEvents API call.

---

##### `DescribeEventsForOrganization`<sup>Required</sup> <a name="DescribeEventsForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEventsForOrganization"></a>

```typescript
public readonly DescribeEventsForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEventsForOrganization API call.

---

##### `DescribeEventTypes`<sup>Required</sup> <a name="DescribeEventTypes" id="@cdk_utils/iam.health.HealthOperations.property.DescribeEventTypes"></a>

```typescript
public readonly DescribeEventTypes: string[];
```

- *Type:* string[]

IAM actions required for the DescribeEventTypes API call.

---

##### `DescribeHealthServiceStatusForOrganization`<sup>Required</sup> <a name="DescribeHealthServiceStatusForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeHealthServiceStatusForOrganization"></a>

```typescript
public readonly DescribeHealthServiceStatusForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeHealthServiceStatusForOrganization API call.

---

##### `DescribeServiceLifecycle`<sup>Required</sup> <a name="DescribeServiceLifecycle" id="@cdk_utils/iam.health.HealthOperations.property.DescribeServiceLifecycle"></a>

```typescript
public readonly DescribeServiceLifecycle: string[];
```

- *Type:* string[]

IAM actions required for the DescribeServiceLifecycle API call.

---

##### `DescribeTagKeys`<sup>Required</sup> <a name="DescribeTagKeys" id="@cdk_utils/iam.health.HealthOperations.property.DescribeTagKeys"></a>

```typescript
public readonly DescribeTagKeys: string[];
```

- *Type:* string[]

IAM actions required for the DescribeTagKeys API call.

---

##### `DescribeTagKeysForOrganization`<sup>Required</sup> <a name="DescribeTagKeysForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeTagKeysForOrganization"></a>

```typescript
public readonly DescribeTagKeysForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeTagKeysForOrganization API call.

---

##### `DescribeTags`<sup>Required</sup> <a name="DescribeTags" id="@cdk_utils/iam.health.HealthOperations.property.DescribeTags"></a>

```typescript
public readonly DescribeTags: string[];
```

- *Type:* string[]

IAM actions required for the DescribeTags API call.

---

##### `DescribeTagsForOrganization`<sup>Required</sup> <a name="DescribeTagsForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeTagsForOrganization"></a>

```typescript
public readonly DescribeTagsForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeTagsForOrganization API call.

---

##### `DescribeTagsOnboardingStatus`<sup>Required</sup> <a name="DescribeTagsOnboardingStatus" id="@cdk_utils/iam.health.HealthOperations.property.DescribeTagsOnboardingStatus"></a>

```typescript
public readonly DescribeTagsOnboardingStatus: string[];
```

- *Type:* string[]

IAM actions required for the DescribeTagsOnboardingStatus API call.

---

##### `DescribeTagsOnboardingStatusForOrganization`<sup>Required</sup> <a name="DescribeTagsOnboardingStatusForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DescribeTagsOnboardingStatusForOrganization"></a>

```typescript
public readonly DescribeTagsOnboardingStatusForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DescribeTagsOnboardingStatusForOrganization API call.

---

##### `DisableHealthServiceAccessForOrganization`<sup>Required</sup> <a name="DisableHealthServiceAccessForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DisableHealthServiceAccessForOrganization"></a>

```typescript
public readonly DisableHealthServiceAccessForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DisableHealthServiceAccessForOrganization API call.

---

##### `DisableTags`<sup>Required</sup> <a name="DisableTags" id="@cdk_utils/iam.health.HealthOperations.property.DisableTags"></a>

```typescript
public readonly DisableTags: string[];
```

- *Type:* string[]

IAM actions required for the DisableTags API call.

---

##### `DisableTagsForOrganization`<sup>Required</sup> <a name="DisableTagsForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.DisableTagsForOrganization"></a>

```typescript
public readonly DisableTagsForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the DisableTagsForOrganization API call.

---

##### `EnableHealthServiceAccessForOrganization`<sup>Required</sup> <a name="EnableHealthServiceAccessForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.EnableHealthServiceAccessForOrganization"></a>

```typescript
public readonly EnableHealthServiceAccessForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the EnableHealthServiceAccessForOrganization API call.

---

##### `EnableTags`<sup>Required</sup> <a name="EnableTags" id="@cdk_utils/iam.health.HealthOperations.property.EnableTags"></a>

```typescript
public readonly EnableTags: string[];
```

- *Type:* string[]

IAM actions required for the EnableTags API call.

---

##### `EnableTagsForOrganization`<sup>Required</sup> <a name="EnableTagsForOrganization" id="@cdk_utils/iam.health.HealthOperations.property.EnableTagsForOrganization"></a>

```typescript
public readonly EnableTagsForOrganization: string[];
```

- *Type:* string[]

IAM actions required for the EnableTagsForOrganization API call.

---

### HealthResources <a name="HealthResources" id="@cdk_utils/iam.health.HealthResources"></a>

ARN builders, validators, and parsers for health resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.health.HealthResources.Initializer"></a>

```typescript
import { health } from '@cdk_utils/iam'

new health.HealthResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.health.HealthResources.event">event</a></code> | Builds an ARN for the event resource. |
| <code><a href="#@cdk_utils/iam.health.HealthResources.isValidEventArn">isValidEventArn</a></code> | Validates whether a string is a valid ARN for the event resource. |
| <code><a href="#@cdk_utils/iam.health.HealthResources.parseEventArn">parseEventArn</a></code> | Parses a event ARN into its components. |

---

##### `event` <a name="event" id="@cdk_utils/iam.health.HealthResources.event"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthResources.event(props: HealthEventArnProps)
```

Builds an ARN for the event resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.health.HealthResources.event.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.health.HealthEventArnProps">HealthEventArnProps</a>

---

##### `isValidEventArn` <a name="isValidEventArn" id="@cdk_utils/iam.health.HealthResources.isValidEventArn"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthResources.isValidEventArn(arn: string)
```

Validates whether a string is a valid ARN for the event resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.health.HealthResources.isValidEventArn.parameter.arn"></a>

- *Type:* string

---

##### `parseEventArn` <a name="parseEventArn" id="@cdk_utils/iam.health.HealthResources.parseEventArn"></a>

```typescript
import { health } from '@cdk_utils/iam'

health.HealthResources.parseEventArn(arn: string)
```

Parses a event ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.health.HealthResources.parseEventArn.parameter.arn"></a>

- *Type:* string

---




