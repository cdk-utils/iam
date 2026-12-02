# `greenlight` Submodule <a name="`greenlight` Submodule" id="@cdk_utils/iam.greenlight"></a>



## Classes <a name="Classes" id="Classes"></a>

### GreenlightActions <a name="GreenlightActions" id="@cdk_utils/iam.greenlight.GreenlightActions"></a>

IAM action constants for the greenlight service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.greenlight.GreenlightActions.Initializer"></a>

```typescript
import { greenlight } from '@cdk_utils/iam'

new greenlight.GreenlightActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.AnalyzePolicies">AnalyzePolicies</a></code> | <code>string</code> | [Read] greenlight:AnalyzePolicies. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.CheckAction">CheckAction</a></code> | <code>string</code> | [Read] greenlight:CheckAction. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightActions.property.SimulatePolicies">SimulatePolicies</a></code> | <code>string</code> | [Write] greenlight:SimulatePolicies. |

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.greenlight.GreenlightActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.greenlight.GreenlightActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.greenlight.GreenlightActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.greenlight.GreenlightActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.greenlight.GreenlightActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AnalyzePolicies`<sup>Required</sup> <a name="AnalyzePolicies" id="@cdk_utils/iam.greenlight.GreenlightActions.property.AnalyzePolicies"></a>

```typescript
public readonly AnalyzePolicies: string;
```

- *Type:* string

[Read] greenlight:AnalyzePolicies.

---

##### `CheckAction`<sup>Required</sup> <a name="CheckAction" id="@cdk_utils/iam.greenlight.GreenlightActions.property.CheckAction"></a>

```typescript
public readonly CheckAction: string;
```

- *Type:* string

[Read] greenlight:CheckAction.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.greenlight.GreenlightActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `SimulatePolicies`<sup>Required</sup> <a name="SimulatePolicies" id="@cdk_utils/iam.greenlight.GreenlightActions.property.SimulatePolicies"></a>

```typescript
public readonly SimulatePolicies: string;
```

- *Type:* string

[Write] greenlight:SimulatePolicies.

---

### GreenlightConditions <a name="GreenlightConditions" id="@cdk_utils/iam.greenlight.GreenlightConditions"></a>

Condition key constants and builders for greenlight.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.greenlight.GreenlightConditions.Initializer"></a>

```typescript
import { greenlight } from '@cdk_utils/iam'

new greenlight.GreenlightConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightConditions.simulationEventSourceBucket">simulationEventSourceBucket</a></code> | Generates a condition block for `greenlight:SimulationEventSourceBucket`. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightConditions.simulationResultsBucket">simulationResultsBucket</a></code> | Generates a condition block for `greenlight:SimulationResultsBucket`. |

---

##### `simulationEventSourceBucket` <a name="simulationEventSourceBucket" id="@cdk_utils/iam.greenlight.GreenlightConditions.simulationEventSourceBucket"></a>

```typescript
import { greenlight } from '@cdk_utils/iam'

greenlight.GreenlightConditions.simulationEventSourceBucket(value: string)
```

Generates a condition block for `greenlight:SimulationEventSourceBucket`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.greenlight.GreenlightConditions.simulationEventSourceBucket.parameter.value"></a>

- *Type:* string

---

##### `simulationResultsBucket` <a name="simulationResultsBucket" id="@cdk_utils/iam.greenlight.GreenlightConditions.simulationResultsBucket"></a>

```typescript
import { greenlight } from '@cdk_utils/iam'

greenlight.GreenlightConditions.simulationResultsBucket(value: string)
```

Generates a condition block for `greenlight:SimulationResultsBucket`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.greenlight.GreenlightConditions.simulationResultsBucket.parameter.value"></a>

- *Type:* string

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightConditions.property.SimulatePoliciesConditionKeys">SimulatePoliciesConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the SimulatePolicies action. |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightConditions.property.SIMULATION_EVENT_SOURCE_BUCKET">SIMULATION_EVENT_SOURCE_BUCKET</a></code> | <code>string</code> | Condition key: greenlight:SimulationEventSourceBucket (String). |
| <code><a href="#@cdk_utils/iam.greenlight.GreenlightConditions.property.SIMULATION_RESULTS_BUCKET">SIMULATION_RESULTS_BUCKET</a></code> | <code>string</code> | Condition key: greenlight:SimulationResultsBucket (String). |

---

##### `SimulatePoliciesConditionKeys`<sup>Required</sup> <a name="SimulatePoliciesConditionKeys" id="@cdk_utils/iam.greenlight.GreenlightConditions.property.SimulatePoliciesConditionKeys"></a>

```typescript
public readonly SimulatePoliciesConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the SimulatePolicies action.

---

##### `SIMULATION_EVENT_SOURCE_BUCKET`<sup>Required</sup> <a name="SIMULATION_EVENT_SOURCE_BUCKET" id="@cdk_utils/iam.greenlight.GreenlightConditions.property.SIMULATION_EVENT_SOURCE_BUCKET"></a>

```typescript
public readonly SIMULATION_EVENT_SOURCE_BUCKET: string;
```

- *Type:* string

Condition key: greenlight:SimulationEventSourceBucket (String).

---

##### `SIMULATION_RESULTS_BUCKET`<sup>Required</sup> <a name="SIMULATION_RESULTS_BUCKET" id="@cdk_utils/iam.greenlight.GreenlightConditions.property.SIMULATION_RESULTS_BUCKET"></a>

```typescript
public readonly SIMULATION_RESULTS_BUCKET: string;
```

- *Type:* string

Condition key: greenlight:SimulationResultsBucket (String).

---


