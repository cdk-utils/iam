# `appmonetization` Submodule <a name="`appmonetization` Submodule" id="@cdk_utils/iam.appmonetization"></a>


## Structs <a name="Structs" id="Structs"></a>

### AppmonetizationAppsArnComponents <a name="AppmonetizationAppsArnComponents" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents"></a>

Parsed components of a apps ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationAppsArnComponents: appmonetization.AppmonetizationAppsArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.appId">appId</a></code> | <code>string</code> | The AppId component. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### AppmonetizationAppsArnProps <a name="AppmonetizationAppsArnProps" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps"></a>

Properties for building a apps ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationAppsArnProps: appmonetization.AppmonetizationAppsArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.appId">appId</a></code> | <code>string</code> | The AppId component of the ARN. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### AppmonetizationMetricsArnComponents <a name="AppmonetizationMetricsArnComponents" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents"></a>

Parsed components of a metrics ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationMetricsArnComponents: appmonetization.AppmonetizationMetricsArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.appId">appId</a></code> | <code>string</code> | The AppId component. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.metricId">metricId</a></code> | <code>string</code> | The MetricId component. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component.

---

##### `metricId`<sup>Required</sup> <a name="metricId" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.metricId"></a>

```typescript
public readonly metricId: string;
```

- *Type:* string

The MetricId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### AppmonetizationMetricsArnProps <a name="AppmonetizationMetricsArnProps" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps"></a>

Properties for building a metrics ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationMetricsArnProps: appmonetization.AppmonetizationMetricsArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.appId">appId</a></code> | <code>string</code> | The AppId component of the ARN. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.metricId">metricId</a></code> | <code>string</code> | The MetricId component of the ARN. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component of the ARN.

---

##### `metricId`<sup>Required</sup> <a name="metricId" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.metricId"></a>

```typescript
public readonly metricId: string;
```

- *Type:* string

The MetricId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### AppmonetizationOneTimePriceArnComponents <a name="AppmonetizationOneTimePriceArnComponents" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents"></a>

Parsed components of a one-time-price ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationOneTimePriceArnComponents: appmonetization.AppmonetizationOneTimePriceArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.appId">appId</a></code> | <code>string</code> | The AppId component. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.oneTimePriceId">oneTimePriceId</a></code> | <code>string</code> | The OneTimePriceId component. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component.

---

##### `oneTimePriceId`<sup>Required</sup> <a name="oneTimePriceId" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.oneTimePriceId"></a>

```typescript
public readonly oneTimePriceId: string;
```

- *Type:* string

The OneTimePriceId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### AppmonetizationOneTimePriceArnProps <a name="AppmonetizationOneTimePriceArnProps" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps"></a>

Properties for building a one-time-price ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationOneTimePriceArnProps: appmonetization.AppmonetizationOneTimePriceArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.appId">appId</a></code> | <code>string</code> | The AppId component of the ARN. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.oneTimePriceId">oneTimePriceId</a></code> | <code>string</code> | The OneTimePriceId component of the ARN. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component of the ARN.

---

##### `oneTimePriceId`<sup>Required</sup> <a name="oneTimePriceId" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.oneTimePriceId"></a>

```typescript
public readonly oneTimePriceId: string;
```

- *Type:* string

The OneTimePriceId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### AppmonetizationPlansArnComponents <a name="AppmonetizationPlansArnComponents" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents"></a>

Parsed components of a plans ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationPlansArnComponents: appmonetization.AppmonetizationPlansArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.appId">appId</a></code> | <code>string</code> | The AppId component. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.planId">planId</a></code> | <code>string</code> | The PlanId component. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `planId`<sup>Required</sup> <a name="planId" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.planId"></a>

```typescript
public readonly planId: string;
```

- *Type:* string

The PlanId component.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### AppmonetizationPlansArnProps <a name="AppmonetizationPlansArnProps" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps"></a>

Properties for building a plans ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

const appmonetizationPlansArnProps: appmonetization.AppmonetizationPlansArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.appId">appId</a></code> | <code>string</code> | The AppId component of the ARN. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.planId">planId</a></code> | <code>string</code> | The PlanId component of the ARN. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `appId`<sup>Required</sup> <a name="appId" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.appId"></a>

```typescript
public readonly appId: string;
```

- *Type:* string

The AppId component of the ARN.

---

##### `planId`<sup>Required</sup> <a name="planId" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.planId"></a>

```typescript
public readonly planId: string;
```

- *Type:* string

The PlanId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### AppmonetizationActions <a name="AppmonetizationActions" id="@cdk_utils/iam.appmonetization.AppmonetizationActions"></a>

IAM action constants for the appmonetization service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

new appmonetization.AppmonetizationActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetApp">actionGetApp</a></code> | <code>string</code> | [Read] appmonetization:GetApp. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppInfraCostSummary">actionGetAppInfraCostSummary</a></code> | <code>string</code> | [Read] appmonetization:GetAppInfraCostSummary. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppPaymentRegistration">actionGetAppPaymentRegistration</a></code> | <code>string</code> | [Read] appmonetization:GetAppPaymentRegistration. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppRevenueSummary">actionGetAppRevenueSummary</a></code> | <code>string</code> | [Read] appmonetization:GetAppRevenueSummary. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppSubscriptionSummary">actionGetAppSubscriptionSummary</a></code> | <code>string</code> | [Read] appmonetization:GetAppSubscriptionSummary. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppUsageSummary">actionGetAppUsageSummary</a></code> | <code>string</code> | [Read] appmonetization:GetAppUsageSummary. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetEntitlementDecision">actionGetEntitlementDecision</a></code> | <code>string</code> | [Write] appmonetization:GetEntitlementDecision. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetMetric">actionGetMetric</a></code> | <code>string</code> | [Read] appmonetization:GetMetric. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetMetricUsage">actionGetMetricUsage</a></code> | <code>string</code> | [Read] appmonetization:GetMetricUsage. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetOneTimePrice">actionGetOneTimePrice</a></code> | <code>string</code> | [Read] appmonetization:GetOneTimePrice. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetPlan">actionGetPlan</a></code> | <code>string</code> | [Read] appmonetization:GetPlan. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetPlanRecommendation">actionGetPlanRecommendation</a></code> | <code>string</code> | [Read] appmonetization:GetPlanRecommendation. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetSubscription">actionGetSubscription</a></code> | <code>string</code> | [Read] appmonetization:GetSubscription. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetSubscriptionHistory">actionGetSubscriptionHistory</a></code> | <code>string</code> | [Read] appmonetization:GetSubscriptionHistory. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetThirdPartyCost">actionGetThirdPartyCost</a></code> | <code>string</code> | [Read] appmonetization:GetThirdPartyCost. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllowVendedLogDeliveryForResource">AllowVendedLogDeliveryForResource</a></code> | <code>string</code> | [Write] appmonetization:AllowVendedLogDeliveryForResource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ArchiveMetric">ArchiveMetric</a></code> | <code>string</code> | [Write] appmonetization:ArchiveMetric. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ArchivePlan">ArchivePlan</a></code> | <code>string</code> | [Write] appmonetization:ArchivePlan. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CancelSubscription">CancelSubscription</a></code> | <code>string</code> | [Write] appmonetization:CancelSubscription. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateApp">CreateApp</a></code> | <code>string</code> | [Write] appmonetization:CreateApp. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateAppPaymentRegistration">CreateAppPaymentRegistration</a></code> | <code>string</code> | [Write] appmonetization:CreateAppPaymentRegistration. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateBillingPortalSession">CreateBillingPortalSession</a></code> | <code>string</code> | [Write] appmonetization:CreateBillingPortalSession. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateMetric">CreateMetric</a></code> | <code>string</code> | [Write] appmonetization:CreateMetric. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateOneTimeCheckoutSession">CreateOneTimeCheckoutSession</a></code> | <code>string</code> | [Write] appmonetization:CreateOneTimeCheckoutSession. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateOneTimePrice">CreateOneTimePrice</a></code> | <code>string</code> | [Write] appmonetization:CreateOneTimePrice. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreatePlan">CreatePlan</a></code> | <code>string</code> | [Write] appmonetization:CreatePlan. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateSubscriptionCheckoutSession">CreateSubscriptionCheckoutSession</a></code> | <code>string</code> | [Write] appmonetization:CreateSubscriptionCheckoutSession. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.DeleteApp">DeleteApp</a></code> | <code>string</code> | [Write] appmonetization:DeleteApp. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.DeleteOneTimePrice">DeleteOneTimePrice</a></code> | <code>string</code> | [Write] appmonetization:DeleteOneTimePrice. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.DeleteThirdPartyCost">DeleteThirdPartyCost</a></code> | <code>string</code> | [Write] appmonetization:DeleteThirdPartyCost. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListApps">ListApps</a></code> | <code>string</code> | [Read] appmonetization:ListApps. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListMetrics">ListMetrics</a></code> | <code>string</code> | [Read] appmonetization:ListMetrics. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListOneTimePrices">ListOneTimePrices</a></code> | <code>string</code> | [Read] appmonetization:ListOneTimePrices. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListPlans">ListPlans</a></code> | <code>string</code> | [Read] appmonetization:ListPlans. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListSubscriptions">ListSubscriptions</a></code> | <code>string</code> | [Read] appmonetization:ListSubscriptions. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] appmonetization:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListThirdPartyCosts">ListThirdPartyCosts</a></code> | <code>string</code> | [Read] appmonetization:ListThirdPartyCosts. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PublishDraft">PublishDraft</a></code> | <code>string</code> | [Write] appmonetization:PublishDraft. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutAwsServiceEvent">PutAwsServiceEvent</a></code> | <code>string</code> | [Write] appmonetization:PutAwsServiceEvent. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutCustomCharges">PutCustomCharges</a></code> | <code>string</code> | [Write] appmonetization:PutCustomCharges. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutEvent">PutEvent</a></code> | <code>string</code> | [Write] appmonetization:PutEvent. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutThirdPartyCost">PutThirdPartyCost</a></code> | <code>string</code> | [Write] appmonetization:PutThirdPartyCost. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] appmonetization:TagResource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] appmonetization:UntagResource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateApp">UpdateApp</a></code> | <code>string</code> | [Write] appmonetization:UpdateApp. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateAppPaymentRegistration">UpdateAppPaymentRegistration</a></code> | <code>string</code> | [Write] appmonetization:UpdateAppPaymentRegistration. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateMetric">UpdateMetric</a></code> | <code>string</code> | [Write] appmonetization:UpdateMetric. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateOneTimePrice">UpdateOneTimePrice</a></code> | <code>string</code> | [Write] appmonetization:UpdateOneTimePrice. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdatePlan">UpdatePlan</a></code> | <code>string</code> | [Write] appmonetization:UpdatePlan. |

---

##### `actionGetApp`<sup>Required</sup> <a name="actionGetApp" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetApp"></a>

```typescript
public readonly actionGetApp: string;
```

- *Type:* string

[Read] appmonetization:GetApp.

---

##### `actionGetAppInfraCostSummary`<sup>Required</sup> <a name="actionGetAppInfraCostSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppInfraCostSummary"></a>

```typescript
public readonly actionGetAppInfraCostSummary: string;
```

- *Type:* string

[Read] appmonetization:GetAppInfraCostSummary.

---

##### `actionGetAppPaymentRegistration`<sup>Required</sup> <a name="actionGetAppPaymentRegistration" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppPaymentRegistration"></a>

```typescript
public readonly actionGetAppPaymentRegistration: string;
```

- *Type:* string

[Read] appmonetization:GetAppPaymentRegistration.

---

##### `actionGetAppRevenueSummary`<sup>Required</sup> <a name="actionGetAppRevenueSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppRevenueSummary"></a>

```typescript
public readonly actionGetAppRevenueSummary: string;
```

- *Type:* string

[Read] appmonetization:GetAppRevenueSummary.

---

##### `actionGetAppSubscriptionSummary`<sup>Required</sup> <a name="actionGetAppSubscriptionSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppSubscriptionSummary"></a>

```typescript
public readonly actionGetAppSubscriptionSummary: string;
```

- *Type:* string

[Read] appmonetization:GetAppSubscriptionSummary.

---

##### `actionGetAppUsageSummary`<sup>Required</sup> <a name="actionGetAppUsageSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetAppUsageSummary"></a>

```typescript
public readonly actionGetAppUsageSummary: string;
```

- *Type:* string

[Read] appmonetization:GetAppUsageSummary.

---

##### `actionGetEntitlementDecision`<sup>Required</sup> <a name="actionGetEntitlementDecision" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetEntitlementDecision"></a>

```typescript
public readonly actionGetEntitlementDecision: string;
```

- *Type:* string

[Write] appmonetization:GetEntitlementDecision.

---

##### `actionGetMetric`<sup>Required</sup> <a name="actionGetMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetMetric"></a>

```typescript
public readonly actionGetMetric: string;
```

- *Type:* string

[Read] appmonetization:GetMetric.

---

##### `actionGetMetricUsage`<sup>Required</sup> <a name="actionGetMetricUsage" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetMetricUsage"></a>

```typescript
public readonly actionGetMetricUsage: string;
```

- *Type:* string

[Read] appmonetization:GetMetricUsage.

---

##### `actionGetOneTimePrice`<sup>Required</sup> <a name="actionGetOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetOneTimePrice"></a>

```typescript
public readonly actionGetOneTimePrice: string;
```

- *Type:* string

[Read] appmonetization:GetOneTimePrice.

---

##### `actionGetPlan`<sup>Required</sup> <a name="actionGetPlan" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetPlan"></a>

```typescript
public readonly actionGetPlan: string;
```

- *Type:* string

[Read] appmonetization:GetPlan.

---

##### `actionGetPlanRecommendation`<sup>Required</sup> <a name="actionGetPlanRecommendation" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetPlanRecommendation"></a>

```typescript
public readonly actionGetPlanRecommendation: string;
```

- *Type:* string

[Read] appmonetization:GetPlanRecommendation.

---

##### `actionGetSubscription`<sup>Required</sup> <a name="actionGetSubscription" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetSubscription"></a>

```typescript
public readonly actionGetSubscription: string;
```

- *Type:* string

[Read] appmonetization:GetSubscription.

---

##### `actionGetSubscriptionHistory`<sup>Required</sup> <a name="actionGetSubscriptionHistory" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetSubscriptionHistory"></a>

```typescript
public readonly actionGetSubscriptionHistory: string;
```

- *Type:* string

[Read] appmonetization:GetSubscriptionHistory.

---

##### `actionGetThirdPartyCost`<sup>Required</sup> <a name="actionGetThirdPartyCost" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.actionGetThirdPartyCost"></a>

```typescript
public readonly actionGetThirdPartyCost: string;
```

- *Type:* string

[Read] appmonetization:GetThirdPartyCost.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllowVendedLogDeliveryForResource`<sup>Required</sup> <a name="AllowVendedLogDeliveryForResource" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllowVendedLogDeliveryForResource"></a>

```typescript
public readonly AllowVendedLogDeliveryForResource: string;
```

- *Type:* string

[Write] appmonetization:AllowVendedLogDeliveryForResource.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `ArchiveMetric`<sup>Required</sup> <a name="ArchiveMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ArchiveMetric"></a>

```typescript
public readonly ArchiveMetric: string;
```

- *Type:* string

[Write] appmonetization:ArchiveMetric.

---

##### `ArchivePlan`<sup>Required</sup> <a name="ArchivePlan" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ArchivePlan"></a>

```typescript
public readonly ArchivePlan: string;
```

- *Type:* string

[Write] appmonetization:ArchivePlan.

---

##### `CancelSubscription`<sup>Required</sup> <a name="CancelSubscription" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CancelSubscription"></a>

```typescript
public readonly CancelSubscription: string;
```

- *Type:* string

[Write] appmonetization:CancelSubscription.

---

##### `CreateApp`<sup>Required</sup> <a name="CreateApp" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateApp"></a>

```typescript
public readonly CreateApp: string;
```

- *Type:* string

[Write] appmonetization:CreateApp.

---

##### `CreateAppPaymentRegistration`<sup>Required</sup> <a name="CreateAppPaymentRegistration" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateAppPaymentRegistration"></a>

```typescript
public readonly CreateAppPaymentRegistration: string;
```

- *Type:* string

[Write] appmonetization:CreateAppPaymentRegistration.

---

##### `CreateBillingPortalSession`<sup>Required</sup> <a name="CreateBillingPortalSession" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateBillingPortalSession"></a>

```typescript
public readonly CreateBillingPortalSession: string;
```

- *Type:* string

[Write] appmonetization:CreateBillingPortalSession.

---

##### `CreateMetric`<sup>Required</sup> <a name="CreateMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateMetric"></a>

```typescript
public readonly CreateMetric: string;
```

- *Type:* string

[Write] appmonetization:CreateMetric.

---

##### `CreateOneTimeCheckoutSession`<sup>Required</sup> <a name="CreateOneTimeCheckoutSession" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateOneTimeCheckoutSession"></a>

```typescript
public readonly CreateOneTimeCheckoutSession: string;
```

- *Type:* string

[Write] appmonetization:CreateOneTimeCheckoutSession.

---

##### `CreateOneTimePrice`<sup>Required</sup> <a name="CreateOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateOneTimePrice"></a>

```typescript
public readonly CreateOneTimePrice: string;
```

- *Type:* string

[Write] appmonetization:CreateOneTimePrice.

---

##### `CreatePlan`<sup>Required</sup> <a name="CreatePlan" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreatePlan"></a>

```typescript
public readonly CreatePlan: string;
```

- *Type:* string

[Write] appmonetization:CreatePlan.

---

##### `CreateSubscriptionCheckoutSession`<sup>Required</sup> <a name="CreateSubscriptionCheckoutSession" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.CreateSubscriptionCheckoutSession"></a>

```typescript
public readonly CreateSubscriptionCheckoutSession: string;
```

- *Type:* string

[Write] appmonetization:CreateSubscriptionCheckoutSession.

---

##### `DeleteApp`<sup>Required</sup> <a name="DeleteApp" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.DeleteApp"></a>

```typescript
public readonly DeleteApp: string;
```

- *Type:* string

[Write] appmonetization:DeleteApp.

---

##### `DeleteOneTimePrice`<sup>Required</sup> <a name="DeleteOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.DeleteOneTimePrice"></a>

```typescript
public readonly DeleteOneTimePrice: string;
```

- *Type:* string

[Write] appmonetization:DeleteOneTimePrice.

---

##### `DeleteThirdPartyCost`<sup>Required</sup> <a name="DeleteThirdPartyCost" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.DeleteThirdPartyCost"></a>

```typescript
public readonly DeleteThirdPartyCost: string;
```

- *Type:* string

[Write] appmonetization:DeleteThirdPartyCost.

---

##### `ListApps`<sup>Required</sup> <a name="ListApps" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListApps"></a>

```typescript
public readonly ListApps: string;
```

- *Type:* string

[Read] appmonetization:ListApps.

---

##### `ListMetrics`<sup>Required</sup> <a name="ListMetrics" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListMetrics"></a>

```typescript
public readonly ListMetrics: string;
```

- *Type:* string

[Read] appmonetization:ListMetrics.

---

##### `ListOneTimePrices`<sup>Required</sup> <a name="ListOneTimePrices" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListOneTimePrices"></a>

```typescript
public readonly ListOneTimePrices: string;
```

- *Type:* string

[Read] appmonetization:ListOneTimePrices.

---

##### `ListPlans`<sup>Required</sup> <a name="ListPlans" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListPlans"></a>

```typescript
public readonly ListPlans: string;
```

- *Type:* string

[Read] appmonetization:ListPlans.

---

##### `ListSubscriptions`<sup>Required</sup> <a name="ListSubscriptions" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListSubscriptions"></a>

```typescript
public readonly ListSubscriptions: string;
```

- *Type:* string

[Read] appmonetization:ListSubscriptions.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] appmonetization:ListTagsForResource.

---

##### `ListThirdPartyCosts`<sup>Required</sup> <a name="ListThirdPartyCosts" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.ListThirdPartyCosts"></a>

```typescript
public readonly ListThirdPartyCosts: string;
```

- *Type:* string

[Read] appmonetization:ListThirdPartyCosts.

---

##### `PublishDraft`<sup>Required</sup> <a name="PublishDraft" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PublishDraft"></a>

```typescript
public readonly PublishDraft: string;
```

- *Type:* string

[Write] appmonetization:PublishDraft.

---

##### `PutAwsServiceEvent`<sup>Required</sup> <a name="PutAwsServiceEvent" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutAwsServiceEvent"></a>

```typescript
public readonly PutAwsServiceEvent: string;
```

- *Type:* string

[Write] appmonetization:PutAwsServiceEvent.

---

##### `PutCustomCharges`<sup>Required</sup> <a name="PutCustomCharges" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutCustomCharges"></a>

```typescript
public readonly PutCustomCharges: string;
```

- *Type:* string

[Write] appmonetization:PutCustomCharges.

---

##### `PutEvent`<sup>Required</sup> <a name="PutEvent" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutEvent"></a>

```typescript
public readonly PutEvent: string;
```

- *Type:* string

[Write] appmonetization:PutEvent.

---

##### `PutThirdPartyCost`<sup>Required</sup> <a name="PutThirdPartyCost" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.PutThirdPartyCost"></a>

```typescript
public readonly PutThirdPartyCost: string;
```

- *Type:* string

[Write] appmonetization:PutThirdPartyCost.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] appmonetization:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] appmonetization:UntagResource.

---

##### `UpdateApp`<sup>Required</sup> <a name="UpdateApp" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateApp"></a>

```typescript
public readonly UpdateApp: string;
```

- *Type:* string

[Write] appmonetization:UpdateApp.

---

##### `UpdateAppPaymentRegistration`<sup>Required</sup> <a name="UpdateAppPaymentRegistration" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateAppPaymentRegistration"></a>

```typescript
public readonly UpdateAppPaymentRegistration: string;
```

- *Type:* string

[Write] appmonetization:UpdateAppPaymentRegistration.

---

##### `UpdateMetric`<sup>Required</sup> <a name="UpdateMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateMetric"></a>

```typescript
public readonly UpdateMetric: string;
```

- *Type:* string

[Write] appmonetization:UpdateMetric.

---

##### `UpdateOneTimePrice`<sup>Required</sup> <a name="UpdateOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdateOneTimePrice"></a>

```typescript
public readonly UpdateOneTimePrice: string;
```

- *Type:* string

[Write] appmonetization:UpdateOneTimePrice.

---

##### `UpdatePlan`<sup>Required</sup> <a name="UpdatePlan" id="@cdk_utils/iam.appmonetization.AppmonetizationActions.property.UpdatePlan"></a>

```typescript
public readonly UpdatePlan: string;
```

- *Type:* string

[Write] appmonetization:UpdatePlan.

---

### AppmonetizationConditions <a name="AppmonetizationConditions" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions"></a>

Condition key constants and builders for appmonetization.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

new appmonetization.AppmonetizationConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.requestTag"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.resourceTag"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.tagKeys"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreateAppConditionKeys">CreateAppConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateApp action. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreateMetricConditionKeys">CreateMetricConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateMetric action. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreateOneTimePriceConditionKeys">CreateOneTimePriceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateOneTimePrice action. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreatePlanConditionKeys">CreatePlanConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreatePlan action. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateAppConditionKeys`<sup>Required</sup> <a name="CreateAppConditionKeys" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreateAppConditionKeys"></a>

```typescript
public readonly CreateAppConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateApp action.

---

##### `CreateMetricConditionKeys`<sup>Required</sup> <a name="CreateMetricConditionKeys" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreateMetricConditionKeys"></a>

```typescript
public readonly CreateMetricConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateMetric action.

---

##### `CreateOneTimePriceConditionKeys`<sup>Required</sup> <a name="CreateOneTimePriceConditionKeys" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreateOneTimePriceConditionKeys"></a>

```typescript
public readonly CreateOneTimePriceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateOneTimePrice action.

---

##### `CreatePlanConditionKeys`<sup>Required</sup> <a name="CreatePlanConditionKeys" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.CreatePlanConditionKeys"></a>

```typescript
public readonly CreatePlanConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreatePlan action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.appmonetization.AppmonetizationConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### AppmonetizationOperations <a name="AppmonetizationOperations" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations"></a>

API operation to required IAM actions mapping for appmonetization.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

new appmonetization.AppmonetizationOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ArchiveMetric">ArchiveMetric</a></code> | <code>string[]</code> | IAM actions required for the ArchiveMetric API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ArchivePlan">ArchivePlan</a></code> | <code>string[]</code> | IAM actions required for the ArchivePlan API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CancelSubscription">CancelSubscription</a></code> | <code>string[]</code> | IAM actions required for the CancelSubscription API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateApp">CreateApp</a></code> | <code>string[]</code> | IAM actions required for the CreateApp API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateAppPaymentRegistration">CreateAppPaymentRegistration</a></code> | <code>string[]</code> | IAM actions required for the CreateAppPaymentRegistration API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateBillingPortalSession">CreateBillingPortalSession</a></code> | <code>string[]</code> | IAM actions required for the CreateBillingPortalSession API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateMetric">CreateMetric</a></code> | <code>string[]</code> | IAM actions required for the CreateMetric API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateOneTimeCheckoutSession">CreateOneTimeCheckoutSession</a></code> | <code>string[]</code> | IAM actions required for the CreateOneTimeCheckoutSession API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateOneTimePrice">CreateOneTimePrice</a></code> | <code>string[]</code> | IAM actions required for the CreateOneTimePrice API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreatePlan">CreatePlan</a></code> | <code>string[]</code> | IAM actions required for the CreatePlan API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateSubscriptionCheckoutSession">CreateSubscriptionCheckoutSession</a></code> | <code>string[]</code> | IAM actions required for the CreateSubscriptionCheckoutSession API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.DeleteApp">DeleteApp</a></code> | <code>string[]</code> | IAM actions required for the DeleteApp API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.DeleteOneTimePrice">DeleteOneTimePrice</a></code> | <code>string[]</code> | IAM actions required for the DeleteOneTimePrice API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.DeleteThirdPartyCost">DeleteThirdPartyCost</a></code> | <code>string[]</code> | IAM actions required for the DeleteThirdPartyCost API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListApps">ListApps</a></code> | <code>string[]</code> | IAM actions required for the ListApps API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListMetrics">ListMetrics</a></code> | <code>string[]</code> | IAM actions required for the ListMetrics API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListOneTimePrices">ListOneTimePrices</a></code> | <code>string[]</code> | IAM actions required for the ListOneTimePrices API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListPlans">ListPlans</a></code> | <code>string[]</code> | IAM actions required for the ListPlans API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListSubscriptions">ListSubscriptions</a></code> | <code>string[]</code> | IAM actions required for the ListSubscriptions API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListThirdPartyCosts">ListThirdPartyCosts</a></code> | <code>string[]</code> | IAM actions required for the ListThirdPartyCosts API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetApp">opGetApp</a></code> | <code>string[]</code> | IAM actions required for the GetApp API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppInfraCostSummary">opGetAppInfraCostSummary</a></code> | <code>string[]</code> | IAM actions required for the GetAppInfraCostSummary API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppPaymentRegistration">opGetAppPaymentRegistration</a></code> | <code>string[]</code> | IAM actions required for the GetAppPaymentRegistration API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppRevenueSummary">opGetAppRevenueSummary</a></code> | <code>string[]</code> | IAM actions required for the GetAppRevenueSummary API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppSubscriptionSummary">opGetAppSubscriptionSummary</a></code> | <code>string[]</code> | IAM actions required for the GetAppSubscriptionSummary API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppUsageSummary">opGetAppUsageSummary</a></code> | <code>string[]</code> | IAM actions required for the GetAppUsageSummary API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetEntitlementDecision">opGetEntitlementDecision</a></code> | <code>string[]</code> | IAM actions required for the GetEntitlementDecision API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetMetric">opGetMetric</a></code> | <code>string[]</code> | IAM actions required for the GetMetric API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetMetricUsage">opGetMetricUsage</a></code> | <code>string[]</code> | IAM actions required for the GetMetricUsage API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetOneTimePrice">opGetOneTimePrice</a></code> | <code>string[]</code> | IAM actions required for the GetOneTimePrice API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetPlan">opGetPlan</a></code> | <code>string[]</code> | IAM actions required for the GetPlan API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetPlanRecommendation">opGetPlanRecommendation</a></code> | <code>string[]</code> | IAM actions required for the GetPlanRecommendation API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetSubscription">opGetSubscription</a></code> | <code>string[]</code> | IAM actions required for the GetSubscription API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetSubscriptionHistory">opGetSubscriptionHistory</a></code> | <code>string[]</code> | IAM actions required for the GetSubscriptionHistory API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetThirdPartyCost">opGetThirdPartyCost</a></code> | <code>string[]</code> | IAM actions required for the GetThirdPartyCost API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PublishDraft">PublishDraft</a></code> | <code>string[]</code> | IAM actions required for the PublishDraft API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutAwsServiceEvent">PutAwsServiceEvent</a></code> | <code>string[]</code> | IAM actions required for the PutAwsServiceEvent API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutCustomCharges">PutCustomCharges</a></code> | <code>string[]</code> | IAM actions required for the PutCustomCharges API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutEvent">PutEvent</a></code> | <code>string[]</code> | IAM actions required for the PutEvent API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutThirdPartyCost">PutThirdPartyCost</a></code> | <code>string[]</code> | IAM actions required for the PutThirdPartyCost API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateApp">UpdateApp</a></code> | <code>string[]</code> | IAM actions required for the UpdateApp API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateAppPaymentRegistration">UpdateAppPaymentRegistration</a></code> | <code>string[]</code> | IAM actions required for the UpdateAppPaymentRegistration API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateMetric">UpdateMetric</a></code> | <code>string[]</code> | IAM actions required for the UpdateMetric API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateOneTimePrice">UpdateOneTimePrice</a></code> | <code>string[]</code> | IAM actions required for the UpdateOneTimePrice API call. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdatePlan">UpdatePlan</a></code> | <code>string[]</code> | IAM actions required for the UpdatePlan API call. |

---

##### `ArchiveMetric`<sup>Required</sup> <a name="ArchiveMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ArchiveMetric"></a>

```typescript
public readonly ArchiveMetric: string[];
```

- *Type:* string[]

IAM actions required for the ArchiveMetric API call.

---

##### `ArchivePlan`<sup>Required</sup> <a name="ArchivePlan" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ArchivePlan"></a>

```typescript
public readonly ArchivePlan: string[];
```

- *Type:* string[]

IAM actions required for the ArchivePlan API call.

---

##### `CancelSubscription`<sup>Required</sup> <a name="CancelSubscription" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CancelSubscription"></a>

```typescript
public readonly CancelSubscription: string[];
```

- *Type:* string[]

IAM actions required for the CancelSubscription API call.

---

##### `CreateApp`<sup>Required</sup> <a name="CreateApp" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateApp"></a>

```typescript
public readonly CreateApp: string[];
```

- *Type:* string[]

IAM actions required for the CreateApp API call.

---

##### `CreateAppPaymentRegistration`<sup>Required</sup> <a name="CreateAppPaymentRegistration" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateAppPaymentRegistration"></a>

```typescript
public readonly CreateAppPaymentRegistration: string[];
```

- *Type:* string[]

IAM actions required for the CreateAppPaymentRegistration API call.

---

##### `CreateBillingPortalSession`<sup>Required</sup> <a name="CreateBillingPortalSession" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateBillingPortalSession"></a>

```typescript
public readonly CreateBillingPortalSession: string[];
```

- *Type:* string[]

IAM actions required for the CreateBillingPortalSession API call.

---

##### `CreateMetric`<sup>Required</sup> <a name="CreateMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateMetric"></a>

```typescript
public readonly CreateMetric: string[];
```

- *Type:* string[]

IAM actions required for the CreateMetric API call.

---

##### `CreateOneTimeCheckoutSession`<sup>Required</sup> <a name="CreateOneTimeCheckoutSession" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateOneTimeCheckoutSession"></a>

```typescript
public readonly CreateOneTimeCheckoutSession: string[];
```

- *Type:* string[]

IAM actions required for the CreateOneTimeCheckoutSession API call.

---

##### `CreateOneTimePrice`<sup>Required</sup> <a name="CreateOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateOneTimePrice"></a>

```typescript
public readonly CreateOneTimePrice: string[];
```

- *Type:* string[]

IAM actions required for the CreateOneTimePrice API call.

---

##### `CreatePlan`<sup>Required</sup> <a name="CreatePlan" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreatePlan"></a>

```typescript
public readonly CreatePlan: string[];
```

- *Type:* string[]

IAM actions required for the CreatePlan API call.

---

##### `CreateSubscriptionCheckoutSession`<sup>Required</sup> <a name="CreateSubscriptionCheckoutSession" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.CreateSubscriptionCheckoutSession"></a>

```typescript
public readonly CreateSubscriptionCheckoutSession: string[];
```

- *Type:* string[]

IAM actions required for the CreateSubscriptionCheckoutSession API call.

---

##### `DeleteApp`<sup>Required</sup> <a name="DeleteApp" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.DeleteApp"></a>

```typescript
public readonly DeleteApp: string[];
```

- *Type:* string[]

IAM actions required for the DeleteApp API call.

---

##### `DeleteOneTimePrice`<sup>Required</sup> <a name="DeleteOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.DeleteOneTimePrice"></a>

```typescript
public readonly DeleteOneTimePrice: string[];
```

- *Type:* string[]

IAM actions required for the DeleteOneTimePrice API call.

---

##### `DeleteThirdPartyCost`<sup>Required</sup> <a name="DeleteThirdPartyCost" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.DeleteThirdPartyCost"></a>

```typescript
public readonly DeleteThirdPartyCost: string[];
```

- *Type:* string[]

IAM actions required for the DeleteThirdPartyCost API call.

---

##### `ListApps`<sup>Required</sup> <a name="ListApps" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListApps"></a>

```typescript
public readonly ListApps: string[];
```

- *Type:* string[]

IAM actions required for the ListApps API call.

---

##### `ListMetrics`<sup>Required</sup> <a name="ListMetrics" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListMetrics"></a>

```typescript
public readonly ListMetrics: string[];
```

- *Type:* string[]

IAM actions required for the ListMetrics API call.

---

##### `ListOneTimePrices`<sup>Required</sup> <a name="ListOneTimePrices" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListOneTimePrices"></a>

```typescript
public readonly ListOneTimePrices: string[];
```

- *Type:* string[]

IAM actions required for the ListOneTimePrices API call.

---

##### `ListPlans`<sup>Required</sup> <a name="ListPlans" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListPlans"></a>

```typescript
public readonly ListPlans: string[];
```

- *Type:* string[]

IAM actions required for the ListPlans API call.

---

##### `ListSubscriptions`<sup>Required</sup> <a name="ListSubscriptions" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListSubscriptions"></a>

```typescript
public readonly ListSubscriptions: string[];
```

- *Type:* string[]

IAM actions required for the ListSubscriptions API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `ListThirdPartyCosts`<sup>Required</sup> <a name="ListThirdPartyCosts" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.ListThirdPartyCosts"></a>

```typescript
public readonly ListThirdPartyCosts: string[];
```

- *Type:* string[]

IAM actions required for the ListThirdPartyCosts API call.

---

##### `opGetApp`<sup>Required</sup> <a name="opGetApp" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetApp"></a>

```typescript
public readonly opGetApp: string[];
```

- *Type:* string[]

IAM actions required for the GetApp API call.

---

##### `opGetAppInfraCostSummary`<sup>Required</sup> <a name="opGetAppInfraCostSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppInfraCostSummary"></a>

```typescript
public readonly opGetAppInfraCostSummary: string[];
```

- *Type:* string[]

IAM actions required for the GetAppInfraCostSummary API call.

---

##### `opGetAppPaymentRegistration`<sup>Required</sup> <a name="opGetAppPaymentRegistration" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppPaymentRegistration"></a>

```typescript
public readonly opGetAppPaymentRegistration: string[];
```

- *Type:* string[]

IAM actions required for the GetAppPaymentRegistration API call.

---

##### `opGetAppRevenueSummary`<sup>Required</sup> <a name="opGetAppRevenueSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppRevenueSummary"></a>

```typescript
public readonly opGetAppRevenueSummary: string[];
```

- *Type:* string[]

IAM actions required for the GetAppRevenueSummary API call.

---

##### `opGetAppSubscriptionSummary`<sup>Required</sup> <a name="opGetAppSubscriptionSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppSubscriptionSummary"></a>

```typescript
public readonly opGetAppSubscriptionSummary: string[];
```

- *Type:* string[]

IAM actions required for the GetAppSubscriptionSummary API call.

---

##### `opGetAppUsageSummary`<sup>Required</sup> <a name="opGetAppUsageSummary" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetAppUsageSummary"></a>

```typescript
public readonly opGetAppUsageSummary: string[];
```

- *Type:* string[]

IAM actions required for the GetAppUsageSummary API call.

---

##### `opGetEntitlementDecision`<sup>Required</sup> <a name="opGetEntitlementDecision" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetEntitlementDecision"></a>

```typescript
public readonly opGetEntitlementDecision: string[];
```

- *Type:* string[]

IAM actions required for the GetEntitlementDecision API call.

---

##### `opGetMetric`<sup>Required</sup> <a name="opGetMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetMetric"></a>

```typescript
public readonly opGetMetric: string[];
```

- *Type:* string[]

IAM actions required for the GetMetric API call.

---

##### `opGetMetricUsage`<sup>Required</sup> <a name="opGetMetricUsage" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetMetricUsage"></a>

```typescript
public readonly opGetMetricUsage: string[];
```

- *Type:* string[]

IAM actions required for the GetMetricUsage API call.

---

##### `opGetOneTimePrice`<sup>Required</sup> <a name="opGetOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetOneTimePrice"></a>

```typescript
public readonly opGetOneTimePrice: string[];
```

- *Type:* string[]

IAM actions required for the GetOneTimePrice API call.

---

##### `opGetPlan`<sup>Required</sup> <a name="opGetPlan" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetPlan"></a>

```typescript
public readonly opGetPlan: string[];
```

- *Type:* string[]

IAM actions required for the GetPlan API call.

---

##### `opGetPlanRecommendation`<sup>Required</sup> <a name="opGetPlanRecommendation" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetPlanRecommendation"></a>

```typescript
public readonly opGetPlanRecommendation: string[];
```

- *Type:* string[]

IAM actions required for the GetPlanRecommendation API call.

---

##### `opGetSubscription`<sup>Required</sup> <a name="opGetSubscription" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetSubscription"></a>

```typescript
public readonly opGetSubscription: string[];
```

- *Type:* string[]

IAM actions required for the GetSubscription API call.

---

##### `opGetSubscriptionHistory`<sup>Required</sup> <a name="opGetSubscriptionHistory" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetSubscriptionHistory"></a>

```typescript
public readonly opGetSubscriptionHistory: string[];
```

- *Type:* string[]

IAM actions required for the GetSubscriptionHistory API call.

---

##### `opGetThirdPartyCost`<sup>Required</sup> <a name="opGetThirdPartyCost" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.opGetThirdPartyCost"></a>

```typescript
public readonly opGetThirdPartyCost: string[];
```

- *Type:* string[]

IAM actions required for the GetThirdPartyCost API call.

---

##### `PublishDraft`<sup>Required</sup> <a name="PublishDraft" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PublishDraft"></a>

```typescript
public readonly PublishDraft: string[];
```

- *Type:* string[]

IAM actions required for the PublishDraft API call.

---

##### `PutAwsServiceEvent`<sup>Required</sup> <a name="PutAwsServiceEvent" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutAwsServiceEvent"></a>

```typescript
public readonly PutAwsServiceEvent: string[];
```

- *Type:* string[]

IAM actions required for the PutAwsServiceEvent API call.

---

##### `PutCustomCharges`<sup>Required</sup> <a name="PutCustomCharges" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutCustomCharges"></a>

```typescript
public readonly PutCustomCharges: string[];
```

- *Type:* string[]

IAM actions required for the PutCustomCharges API call.

---

##### `PutEvent`<sup>Required</sup> <a name="PutEvent" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutEvent"></a>

```typescript
public readonly PutEvent: string[];
```

- *Type:* string[]

IAM actions required for the PutEvent API call.

---

##### `PutThirdPartyCost`<sup>Required</sup> <a name="PutThirdPartyCost" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.PutThirdPartyCost"></a>

```typescript
public readonly PutThirdPartyCost: string[];
```

- *Type:* string[]

IAM actions required for the PutThirdPartyCost API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateApp`<sup>Required</sup> <a name="UpdateApp" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateApp"></a>

```typescript
public readonly UpdateApp: string[];
```

- *Type:* string[]

IAM actions required for the UpdateApp API call.

---

##### `UpdateAppPaymentRegistration`<sup>Required</sup> <a name="UpdateAppPaymentRegistration" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateAppPaymentRegistration"></a>

```typescript
public readonly UpdateAppPaymentRegistration: string[];
```

- *Type:* string[]

IAM actions required for the UpdateAppPaymentRegistration API call.

---

##### `UpdateMetric`<sup>Required</sup> <a name="UpdateMetric" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateMetric"></a>

```typescript
public readonly UpdateMetric: string[];
```

- *Type:* string[]

IAM actions required for the UpdateMetric API call.

---

##### `UpdateOneTimePrice`<sup>Required</sup> <a name="UpdateOneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdateOneTimePrice"></a>

```typescript
public readonly UpdateOneTimePrice: string[];
```

- *Type:* string[]

IAM actions required for the UpdateOneTimePrice API call.

---

##### `UpdatePlan`<sup>Required</sup> <a name="UpdatePlan" id="@cdk_utils/iam.appmonetization.AppmonetizationOperations.property.UpdatePlan"></a>

```typescript
public readonly UpdatePlan: string[];
```

- *Type:* string[]

IAM actions required for the UpdatePlan API call.

---

### AppmonetizationResources <a name="AppmonetizationResources" id="@cdk_utils/iam.appmonetization.AppmonetizationResources"></a>

ARN builders, validators, and parsers for appmonetization resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.Initializer"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

new appmonetization.AppmonetizationResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.apps">apps</a></code> | Builds an ARN for the apps resource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidAppsArn">isValidAppsArn</a></code> | Validates whether a string is a valid ARN for the apps resource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidMetricsArn">isValidMetricsArn</a></code> | Validates whether a string is a valid ARN for the metrics resource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidOneTimePriceArn">isValidOneTimePriceArn</a></code> | Validates whether a string is a valid ARN for the one-time-price resource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidPlansArn">isValidPlansArn</a></code> | Validates whether a string is a valid ARN for the plans resource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.metrics">metrics</a></code> | Builds an ARN for the metrics resource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.oneTimePrice">oneTimePrice</a></code> | Builds an ARN for the one-time-price resource. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.parseAppsArn">parseAppsArn</a></code> | Parses a apps ARN into its components. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.parseMetricsArn">parseMetricsArn</a></code> | Parses a metrics ARN into its components. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.parseOneTimePriceArn">parseOneTimePriceArn</a></code> | Parses a one-time-price ARN into its components. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.parsePlansArn">parsePlansArn</a></code> | Parses a plans ARN into its components. |
| <code><a href="#@cdk_utils/iam.appmonetization.AppmonetizationResources.plans">plans</a></code> | Builds an ARN for the plans resource. |

---

##### `apps` <a name="apps" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.apps"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.apps(props: AppmonetizationAppsArnProps)
```

Builds an ARN for the apps resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.apps.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.appmonetization.AppmonetizationAppsArnProps">AppmonetizationAppsArnProps</a>

---

##### `isValidAppsArn` <a name="isValidAppsArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidAppsArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.isValidAppsArn(arn: string)
```

Validates whether a string is a valid ARN for the apps resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidAppsArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidMetricsArn` <a name="isValidMetricsArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidMetricsArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.isValidMetricsArn(arn: string)
```

Validates whether a string is a valid ARN for the metrics resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidMetricsArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidOneTimePriceArn` <a name="isValidOneTimePriceArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidOneTimePriceArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.isValidOneTimePriceArn(arn: string)
```

Validates whether a string is a valid ARN for the one-time-price resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidOneTimePriceArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidPlansArn` <a name="isValidPlansArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidPlansArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.isValidPlansArn(arn: string)
```

Validates whether a string is a valid ARN for the plans resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.isValidPlansArn.parameter.arn"></a>

- *Type:* string

---

##### `metrics` <a name="metrics" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.metrics"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.metrics(props: AppmonetizationMetricsArnProps)
```

Builds an ARN for the metrics resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.metrics.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.appmonetization.AppmonetizationMetricsArnProps">AppmonetizationMetricsArnProps</a>

---

##### `oneTimePrice` <a name="oneTimePrice" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.oneTimePrice"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.oneTimePrice(props: AppmonetizationOneTimePriceArnProps)
```

Builds an ARN for the one-time-price resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.oneTimePrice.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.appmonetization.AppmonetizationOneTimePriceArnProps">AppmonetizationOneTimePriceArnProps</a>

---

##### `parseAppsArn` <a name="parseAppsArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parseAppsArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.parseAppsArn(arn: string)
```

Parses a apps ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parseAppsArn.parameter.arn"></a>

- *Type:* string

---

##### `parseMetricsArn` <a name="parseMetricsArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parseMetricsArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.parseMetricsArn(arn: string)
```

Parses a metrics ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parseMetricsArn.parameter.arn"></a>

- *Type:* string

---

##### `parseOneTimePriceArn` <a name="parseOneTimePriceArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parseOneTimePriceArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.parseOneTimePriceArn(arn: string)
```

Parses a one-time-price ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parseOneTimePriceArn.parameter.arn"></a>

- *Type:* string

---

##### `parsePlansArn` <a name="parsePlansArn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parsePlansArn"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.parsePlansArn(arn: string)
```

Parses a plans ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.parsePlansArn.parameter.arn"></a>

- *Type:* string

---

##### `plans` <a name="plans" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.plans"></a>

```typescript
import { appmonetization } from '@cdk_utils/iam'

appmonetization.AppmonetizationResources.plans(props: AppmonetizationPlansArnProps)
```

Builds an ARN for the plans resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.appmonetization.AppmonetizationResources.plans.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.appmonetization.AppmonetizationPlansArnProps">AppmonetizationPlansArnProps</a>

---




