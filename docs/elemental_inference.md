# `elemental_inference` Submodule <a name="`elemental_inference` Submodule" id="@cdk_utils/iam.elemental_inference"></a>


## Structs <a name="Structs" id="Structs"></a>

### ElementalInferenceDictionaryArnComponents <a name="ElementalInferenceDictionaryArnComponents" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents"></a>

Parsed components of a dictionary ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceDictionaryArnComponents: elemental_inference.ElementalInferenceDictionaryArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.id">id</a></code> | <code>string</code> | The Id component. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ElementalInferenceDictionaryArnProps <a name="ElementalInferenceDictionaryArnProps" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps"></a>

Properties for building a dictionary ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceDictionaryArnProps: elemental_inference.ElementalInferenceDictionaryArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.id">id</a></code> | <code>string</code> | The Id component of the ARN. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ElementalInferenceFeedArnComponents <a name="ElementalInferenceFeedArnComponents" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents"></a>

Parsed components of a feed ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceFeedArnComponents: elemental_inference.ElementalInferenceFeedArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.id">id</a></code> | <code>string</code> | The Id component. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ElementalInferenceFeedArnProps <a name="ElementalInferenceFeedArnProps" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps"></a>

Properties for building a feed ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceFeedArnProps: elemental_inference.ElementalInferenceFeedArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.id">id</a></code> | <code>string</code> | The Id component of the ARN. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ElementalInferenceFunctionArnComponents <a name="ElementalInferenceFunctionArnComponents" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents"></a>

Parsed components of a function ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceFunctionArnComponents: elemental_inference.ElementalInferenceFunctionArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.id">id</a></code> | <code>string</code> | The Id component. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ElementalInferenceFunctionArnProps <a name="ElementalInferenceFunctionArnProps" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps"></a>

Properties for building a function ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceFunctionArnProps: elemental_inference.ElementalInferenceFunctionArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.id">id</a></code> | <code>string</code> | The Id component of the ARN. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ElementalInferenceQuestionSetArnComponents <a name="ElementalInferenceQuestionSetArnComponents" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents"></a>

Parsed components of a question-set ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceQuestionSetArnComponents: elemental_inference.ElementalInferenceQuestionSetArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.id">id</a></code> | <code>string</code> | The Id component. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ElementalInferenceQuestionSetArnProps <a name="ElementalInferenceQuestionSetArnProps" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps"></a>

Properties for building a question-set ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

const elementalInferenceQuestionSetArnProps: elemental_inference.ElementalInferenceQuestionSetArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.id">id</a></code> | <code>string</code> | The Id component of the ARN. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `id`<sup>Required</sup> <a name="id" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

The Id component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### ElementalInferenceActions <a name="ElementalInferenceActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions"></a>

IAM action constants for the elemental-inference service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

new elemental_inference.ElementalInferenceActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetDictionary">actionGetDictionary</a></code> | <code>string</code> | [Read] elemental-inference:GetDictionary. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetFeed">actionGetFeed</a></code> | <code>string</code> | [Read] elemental-inference:GetFeed. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetFeedPolicy">actionGetFeedPolicy</a></code> | <code>string</code> | [Read] elemental-inference:GetFeedPolicy. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetFunction">actionGetFunction</a></code> | <code>string</code> | [Read] elemental-inference:GetFunction. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetMetadata">actionGetMetadata</a></code> | <code>string</code> | [Read] elemental-inference:GetMetadata. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetQuestionSet">actionGetQuestionSet</a></code> | <code>string</code> | [Read] elemental-inference:GetQuestionSet. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AssociateFeed">AssociateFeed</a></code> | <code>string</code> | [Write] elemental-inference:AssociateFeed. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateDictionary">CreateDictionary</a></code> | <code>string</code> | [Write] elemental-inference:CreateDictionary. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateFeed">CreateFeed</a></code> | <code>string</code> | [Write] elemental-inference:CreateFeed. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateFunction">CreateFunction</a></code> | <code>string</code> | [Write] elemental-inference:CreateFunction. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateQuestionSet">CreateQuestionSet</a></code> | <code>string</code> | [Write] elemental-inference:CreateQuestionSet. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateQuestionSetVersion">CreateQuestionSetVersion</a></code> | <code>string</code> | [Write] elemental-inference:CreateQuestionSetVersion. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateScheduleAction">CreateScheduleAction</a></code> | <code>string</code> | [Write] elemental-inference:CreateScheduleAction. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteDictionary">DeleteDictionary</a></code> | <code>string</code> | [Write] elemental-inference:DeleteDictionary. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteFeed">DeleteFeed</a></code> | <code>string</code> | [Write] elemental-inference:DeleteFeed. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteFeedPolicy">DeleteFeedPolicy</a></code> | <code>string</code> | [Write] elemental-inference:DeleteFeedPolicy. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteFunction">DeleteFunction</a></code> | <code>string</code> | [Write] elemental-inference:DeleteFunction. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteQuestionSet">DeleteQuestionSet</a></code> | <code>string</code> | [Write] elemental-inference:DeleteQuestionSet. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteQuestionSetVersion">DeleteQuestionSetVersion</a></code> | <code>string</code> | [Write] elemental-inference:DeleteQuestionSetVersion. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteScheduleAction">DeleteScheduleAction</a></code> | <code>string</code> | [Write] elemental-inference:DeleteScheduleAction. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DisassociateFeed">DisassociateFeed</a></code> | <code>string</code> | [Write] elemental-inference:DisassociateFeed. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ExportDictionaryEntries">ExportDictionaryEntries</a></code> | <code>string</code> | [Read] elemental-inference:ExportDictionaryEntries. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListDictionaries">ListDictionaries</a></code> | <code>string</code> | [List] elemental-inference:ListDictionaries. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListFeeds">ListFeeds</a></code> | <code>string</code> | [List] elemental-inference:ListFeeds. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListFunctions">ListFunctions</a></code> | <code>string</code> | [List] elemental-inference:ListFunctions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListQuestionSets">ListQuestionSets</a></code> | <code>string</code> | [List] elemental-inference:ListQuestionSets. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListQuestionSetVersions">ListQuestionSetVersions</a></code> | <code>string</code> | [Read] elemental-inference:ListQuestionSetVersions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListScheduleActions">ListScheduleActions</a></code> | <code>string</code> | [Read] elemental-inference:ListScheduleActions. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] elemental-inference:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.PutFeedPolicy">PutFeedPolicy</a></code> | <code>string</code> | [Write] elemental-inference:PutFeedPolicy. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.PutMedia">PutMedia</a></code> | <code>string</code> | [Write] elemental-inference:PutMedia. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] elemental-inference:TagResource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] elemental-inference:UntagResource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateDictionary">UpdateDictionary</a></code> | <code>string</code> | [Write] elemental-inference:UpdateDictionary. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateFeed">UpdateFeed</a></code> | <code>string</code> | [Write] elemental-inference:UpdateFeed. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateFunction">UpdateFunction</a></code> | <code>string</code> | [Write] elemental-inference:UpdateFunction. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateQuestionSet">UpdateQuestionSet</a></code> | <code>string</code> | [Write] elemental-inference:UpdateQuestionSet. |

---

##### `actionGetDictionary`<sup>Required</sup> <a name="actionGetDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetDictionary"></a>

```typescript
public readonly actionGetDictionary: string;
```

- *Type:* string

[Read] elemental-inference:GetDictionary.

---

##### `actionGetFeed`<sup>Required</sup> <a name="actionGetFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetFeed"></a>

```typescript
public readonly actionGetFeed: string;
```

- *Type:* string

[Read] elemental-inference:GetFeed.

---

##### `actionGetFeedPolicy`<sup>Required</sup> <a name="actionGetFeedPolicy" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetFeedPolicy"></a>

```typescript
public readonly actionGetFeedPolicy: string;
```

- *Type:* string

[Read] elemental-inference:GetFeedPolicy.

---

##### `actionGetFunction`<sup>Required</sup> <a name="actionGetFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetFunction"></a>

```typescript
public readonly actionGetFunction: string;
```

- *Type:* string

[Read] elemental-inference:GetFunction.

---

##### `actionGetMetadata`<sup>Required</sup> <a name="actionGetMetadata" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetMetadata"></a>

```typescript
public readonly actionGetMetadata: string;
```

- *Type:* string

[Read] elemental-inference:GetMetadata.

---

##### `actionGetQuestionSet`<sup>Required</sup> <a name="actionGetQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.actionGetQuestionSet"></a>

```typescript
public readonly actionGetQuestionSet: string;
```

- *Type:* string

[Read] elemental-inference:GetQuestionSet.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AssociateFeed`<sup>Required</sup> <a name="AssociateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.AssociateFeed"></a>

```typescript
public readonly AssociateFeed: string;
```

- *Type:* string

[Write] elemental-inference:AssociateFeed.

---

##### `CreateDictionary`<sup>Required</sup> <a name="CreateDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateDictionary"></a>

```typescript
public readonly CreateDictionary: string;
```

- *Type:* string

[Write] elemental-inference:CreateDictionary.

---

##### `CreateFeed`<sup>Required</sup> <a name="CreateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateFeed"></a>

```typescript
public readonly CreateFeed: string;
```

- *Type:* string

[Write] elemental-inference:CreateFeed.

---

##### `CreateFunction`<sup>Required</sup> <a name="CreateFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateFunction"></a>

```typescript
public readonly CreateFunction: string;
```

- *Type:* string

[Write] elemental-inference:CreateFunction.

---

##### `CreateQuestionSet`<sup>Required</sup> <a name="CreateQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateQuestionSet"></a>

```typescript
public readonly CreateQuestionSet: string;
```

- *Type:* string

[Write] elemental-inference:CreateQuestionSet.

---

##### `CreateQuestionSetVersion`<sup>Required</sup> <a name="CreateQuestionSetVersion" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateQuestionSetVersion"></a>

```typescript
public readonly CreateQuestionSetVersion: string;
```

- *Type:* string

[Write] elemental-inference:CreateQuestionSetVersion.

---

##### `CreateScheduleAction`<sup>Required</sup> <a name="CreateScheduleAction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.CreateScheduleAction"></a>

```typescript
public readonly CreateScheduleAction: string;
```

- *Type:* string

[Write] elemental-inference:CreateScheduleAction.

---

##### `DeleteDictionary`<sup>Required</sup> <a name="DeleteDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteDictionary"></a>

```typescript
public readonly DeleteDictionary: string;
```

- *Type:* string

[Write] elemental-inference:DeleteDictionary.

---

##### `DeleteFeed`<sup>Required</sup> <a name="DeleteFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteFeed"></a>

```typescript
public readonly DeleteFeed: string;
```

- *Type:* string

[Write] elemental-inference:DeleteFeed.

---

##### `DeleteFeedPolicy`<sup>Required</sup> <a name="DeleteFeedPolicy" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteFeedPolicy"></a>

```typescript
public readonly DeleteFeedPolicy: string;
```

- *Type:* string

[Write] elemental-inference:DeleteFeedPolicy.

---

##### `DeleteFunction`<sup>Required</sup> <a name="DeleteFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteFunction"></a>

```typescript
public readonly DeleteFunction: string;
```

- *Type:* string

[Write] elemental-inference:DeleteFunction.

---

##### `DeleteQuestionSet`<sup>Required</sup> <a name="DeleteQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteQuestionSet"></a>

```typescript
public readonly DeleteQuestionSet: string;
```

- *Type:* string

[Write] elemental-inference:DeleteQuestionSet.

---

##### `DeleteQuestionSetVersion`<sup>Required</sup> <a name="DeleteQuestionSetVersion" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteQuestionSetVersion"></a>

```typescript
public readonly DeleteQuestionSetVersion: string;
```

- *Type:* string

[Write] elemental-inference:DeleteQuestionSetVersion.

---

##### `DeleteScheduleAction`<sup>Required</sup> <a name="DeleteScheduleAction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DeleteScheduleAction"></a>

```typescript
public readonly DeleteScheduleAction: string;
```

- *Type:* string

[Write] elemental-inference:DeleteScheduleAction.

---

##### `DisassociateFeed`<sup>Required</sup> <a name="DisassociateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.DisassociateFeed"></a>

```typescript
public readonly DisassociateFeed: string;
```

- *Type:* string

[Write] elemental-inference:DisassociateFeed.

---

##### `ExportDictionaryEntries`<sup>Required</sup> <a name="ExportDictionaryEntries" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ExportDictionaryEntries"></a>

```typescript
public readonly ExportDictionaryEntries: string;
```

- *Type:* string

[Read] elemental-inference:ExportDictionaryEntries.

---

##### `ListDictionaries`<sup>Required</sup> <a name="ListDictionaries" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListDictionaries"></a>

```typescript
public readonly ListDictionaries: string;
```

- *Type:* string

[List] elemental-inference:ListDictionaries.

---

##### `ListFeeds`<sup>Required</sup> <a name="ListFeeds" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListFeeds"></a>

```typescript
public readonly ListFeeds: string;
```

- *Type:* string

[List] elemental-inference:ListFeeds.

---

##### `ListFunctions`<sup>Required</sup> <a name="ListFunctions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListFunctions"></a>

```typescript
public readonly ListFunctions: string;
```

- *Type:* string

[List] elemental-inference:ListFunctions.

---

##### `ListQuestionSets`<sup>Required</sup> <a name="ListQuestionSets" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListQuestionSets"></a>

```typescript
public readonly ListQuestionSets: string;
```

- *Type:* string

[List] elemental-inference:ListQuestionSets.

---

##### `ListQuestionSetVersions`<sup>Required</sup> <a name="ListQuestionSetVersions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListQuestionSetVersions"></a>

```typescript
public readonly ListQuestionSetVersions: string;
```

- *Type:* string

[Read] elemental-inference:ListQuestionSetVersions.

---

##### `ListScheduleActions`<sup>Required</sup> <a name="ListScheduleActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListScheduleActions"></a>

```typescript
public readonly ListScheduleActions: string;
```

- *Type:* string

[Read] elemental-inference:ListScheduleActions.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] elemental-inference:ListTagsForResource.

---

##### `PutFeedPolicy`<sup>Required</sup> <a name="PutFeedPolicy" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.PutFeedPolicy"></a>

```typescript
public readonly PutFeedPolicy: string;
```

- *Type:* string

[Write] elemental-inference:PutFeedPolicy.

---

##### `PutMedia`<sup>Required</sup> <a name="PutMedia" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.PutMedia"></a>

```typescript
public readonly PutMedia: string;
```

- *Type:* string

[Write] elemental-inference:PutMedia.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] elemental-inference:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] elemental-inference:UntagResource.

---

##### `UpdateDictionary`<sup>Required</sup> <a name="UpdateDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateDictionary"></a>

```typescript
public readonly UpdateDictionary: string;
```

- *Type:* string

[Write] elemental-inference:UpdateDictionary.

---

##### `UpdateFeed`<sup>Required</sup> <a name="UpdateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateFeed"></a>

```typescript
public readonly UpdateFeed: string;
```

- *Type:* string

[Write] elemental-inference:UpdateFeed.

---

##### `UpdateFunction`<sup>Required</sup> <a name="UpdateFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateFunction"></a>

```typescript
public readonly UpdateFunction: string;
```

- *Type:* string

[Write] elemental-inference:UpdateFunction.

---

##### `UpdateQuestionSet`<sup>Required</sup> <a name="UpdateQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceActions.property.UpdateQuestionSet"></a>

```typescript
public readonly UpdateQuestionSet: string;
```

- *Type:* string

[Write] elemental-inference:UpdateQuestionSet.

---

### ElementalInferenceConditions <a name="ElementalInferenceConditions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions"></a>

Condition key constants and builders for elemental-inference.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

new elemental_inference.ElementalInferenceConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.requestTag"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.resourceTag"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.tagKeys"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateDictionaryConditionKeys">CreateDictionaryConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateDictionary action. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateFeedConditionKeys">CreateFeedConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateFeed action. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateFunctionConditionKeys">CreateFunctionConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateFunction action. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateQuestionSetConditionKeys">CreateQuestionSetConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateQuestionSet action. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateDictionaryConditionKeys`<sup>Required</sup> <a name="CreateDictionaryConditionKeys" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateDictionaryConditionKeys"></a>

```typescript
public readonly CreateDictionaryConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateDictionary action.

---

##### `CreateFeedConditionKeys`<sup>Required</sup> <a name="CreateFeedConditionKeys" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateFeedConditionKeys"></a>

```typescript
public readonly CreateFeedConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateFeed action.

---

##### `CreateFunctionConditionKeys`<sup>Required</sup> <a name="CreateFunctionConditionKeys" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateFunctionConditionKeys"></a>

```typescript
public readonly CreateFunctionConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateFunction action.

---

##### `CreateQuestionSetConditionKeys`<sup>Required</sup> <a name="CreateQuestionSetConditionKeys" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.CreateQuestionSetConditionKeys"></a>

```typescript
public readonly CreateQuestionSetConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateQuestionSet action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.elemental_inference.ElementalInferenceConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### ElementalInferenceOperations <a name="ElementalInferenceOperations" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations"></a>

API operation to required IAM actions mapping for elemental-inference.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

new elemental_inference.ElementalInferenceOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.AssociateFeed">AssociateFeed</a></code> | <code>string[]</code> | IAM actions required for the AssociateFeed API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateDictionary">CreateDictionary</a></code> | <code>string[]</code> | IAM actions required for the CreateDictionary API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateFeed">CreateFeed</a></code> | <code>string[]</code> | IAM actions required for the CreateFeed API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateFunction">CreateFunction</a></code> | <code>string[]</code> | IAM actions required for the CreateFunction API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateQuestionSet">CreateQuestionSet</a></code> | <code>string[]</code> | IAM actions required for the CreateQuestionSet API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateQuestionSetVersion">CreateQuestionSetVersion</a></code> | <code>string[]</code> | IAM actions required for the CreateQuestionSetVersion API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateScheduleAction">CreateScheduleAction</a></code> | <code>string[]</code> | IAM actions required for the CreateScheduleAction API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteDictionary">DeleteDictionary</a></code> | <code>string[]</code> | IAM actions required for the DeleteDictionary API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteFeed">DeleteFeed</a></code> | <code>string[]</code> | IAM actions required for the DeleteFeed API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteFeedPolicy">DeleteFeedPolicy</a></code> | <code>string[]</code> | IAM actions required for the DeleteFeedPolicy API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteFunction">DeleteFunction</a></code> | <code>string[]</code> | IAM actions required for the DeleteFunction API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteQuestionSet">DeleteQuestionSet</a></code> | <code>string[]</code> | IAM actions required for the DeleteQuestionSet API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteQuestionSetVersion">DeleteQuestionSetVersion</a></code> | <code>string[]</code> | IAM actions required for the DeleteQuestionSetVersion API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteScheduleAction">DeleteScheduleAction</a></code> | <code>string[]</code> | IAM actions required for the DeleteScheduleAction API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DisassociateFeed">DisassociateFeed</a></code> | <code>string[]</code> | IAM actions required for the DisassociateFeed API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ExportDictionaryEntries">ExportDictionaryEntries</a></code> | <code>string[]</code> | IAM actions required for the ExportDictionaryEntries API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListDictionaries">ListDictionaries</a></code> | <code>string[]</code> | IAM actions required for the ListDictionaries API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListFeeds">ListFeeds</a></code> | <code>string[]</code> | IAM actions required for the ListFeeds API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListFunctions">ListFunctions</a></code> | <code>string[]</code> | IAM actions required for the ListFunctions API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListQuestionSets">ListQuestionSets</a></code> | <code>string[]</code> | IAM actions required for the ListQuestionSets API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListQuestionSetVersions">ListQuestionSetVersions</a></code> | <code>string[]</code> | IAM actions required for the ListQuestionSetVersions API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListScheduleActions">ListScheduleActions</a></code> | <code>string[]</code> | IAM actions required for the ListScheduleActions API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetDictionary">opGetDictionary</a></code> | <code>string[]</code> | IAM actions required for the GetDictionary API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFeed">opGetFeed</a></code> | <code>string[]</code> | IAM actions required for the GetFeed API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFeedPolicy">opGetFeedPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetFeedPolicy API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFixture">opGetFixture</a></code> | <code>string[]</code> | IAM actions required for the GetFixture API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFunction">opGetFunction</a></code> | <code>string[]</code> | IAM actions required for the GetFunction API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetQuestionSet">opGetQuestionSet</a></code> | <code>string[]</code> | IAM actions required for the GetQuestionSet API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.PutFeedPolicy">PutFeedPolicy</a></code> | <code>string[]</code> | IAM actions required for the PutFeedPolicy API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.SearchFixtures">SearchFixtures</a></code> | <code>string[]</code> | IAM actions required for the SearchFixtures API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateDictionary">UpdateDictionary</a></code> | <code>string[]</code> | IAM actions required for the UpdateDictionary API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateFeed">UpdateFeed</a></code> | <code>string[]</code> | IAM actions required for the UpdateFeed API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateFunction">UpdateFunction</a></code> | <code>string[]</code> | IAM actions required for the UpdateFunction API call. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateQuestionSet">UpdateQuestionSet</a></code> | <code>string[]</code> | IAM actions required for the UpdateQuestionSet API call. |

---

##### `AssociateFeed`<sup>Required</sup> <a name="AssociateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.AssociateFeed"></a>

```typescript
public readonly AssociateFeed: string[];
```

- *Type:* string[]

IAM actions required for the AssociateFeed API call.

---

##### `CreateDictionary`<sup>Required</sup> <a name="CreateDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateDictionary"></a>

```typescript
public readonly CreateDictionary: string[];
```

- *Type:* string[]

IAM actions required for the CreateDictionary API call.

---

##### `CreateFeed`<sup>Required</sup> <a name="CreateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateFeed"></a>

```typescript
public readonly CreateFeed: string[];
```

- *Type:* string[]

IAM actions required for the CreateFeed API call.

---

##### `CreateFunction`<sup>Required</sup> <a name="CreateFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateFunction"></a>

```typescript
public readonly CreateFunction: string[];
```

- *Type:* string[]

IAM actions required for the CreateFunction API call.

---

##### `CreateQuestionSet`<sup>Required</sup> <a name="CreateQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateQuestionSet"></a>

```typescript
public readonly CreateQuestionSet: string[];
```

- *Type:* string[]

IAM actions required for the CreateQuestionSet API call.

---

##### `CreateQuestionSetVersion`<sup>Required</sup> <a name="CreateQuestionSetVersion" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateQuestionSetVersion"></a>

```typescript
public readonly CreateQuestionSetVersion: string[];
```

- *Type:* string[]

IAM actions required for the CreateQuestionSetVersion API call.

---

##### `CreateScheduleAction`<sup>Required</sup> <a name="CreateScheduleAction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.CreateScheduleAction"></a>

```typescript
public readonly CreateScheduleAction: string[];
```

- *Type:* string[]

IAM actions required for the CreateScheduleAction API call.

---

##### `DeleteDictionary`<sup>Required</sup> <a name="DeleteDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteDictionary"></a>

```typescript
public readonly DeleteDictionary: string[];
```

- *Type:* string[]

IAM actions required for the DeleteDictionary API call.

---

##### `DeleteFeed`<sup>Required</sup> <a name="DeleteFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteFeed"></a>

```typescript
public readonly DeleteFeed: string[];
```

- *Type:* string[]

IAM actions required for the DeleteFeed API call.

---

##### `DeleteFeedPolicy`<sup>Required</sup> <a name="DeleteFeedPolicy" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteFeedPolicy"></a>

```typescript
public readonly DeleteFeedPolicy: string[];
```

- *Type:* string[]

IAM actions required for the DeleteFeedPolicy API call.

---

##### `DeleteFunction`<sup>Required</sup> <a name="DeleteFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteFunction"></a>

```typescript
public readonly DeleteFunction: string[];
```

- *Type:* string[]

IAM actions required for the DeleteFunction API call.

---

##### `DeleteQuestionSet`<sup>Required</sup> <a name="DeleteQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteQuestionSet"></a>

```typescript
public readonly DeleteQuestionSet: string[];
```

- *Type:* string[]

IAM actions required for the DeleteQuestionSet API call.

---

##### `DeleteQuestionSetVersion`<sup>Required</sup> <a name="DeleteQuestionSetVersion" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteQuestionSetVersion"></a>

```typescript
public readonly DeleteQuestionSetVersion: string[];
```

- *Type:* string[]

IAM actions required for the DeleteQuestionSetVersion API call.

---

##### `DeleteScheduleAction`<sup>Required</sup> <a name="DeleteScheduleAction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DeleteScheduleAction"></a>

```typescript
public readonly DeleteScheduleAction: string[];
```

- *Type:* string[]

IAM actions required for the DeleteScheduleAction API call.

---

##### `DisassociateFeed`<sup>Required</sup> <a name="DisassociateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.DisassociateFeed"></a>

```typescript
public readonly DisassociateFeed: string[];
```

- *Type:* string[]

IAM actions required for the DisassociateFeed API call.

---

##### `ExportDictionaryEntries`<sup>Required</sup> <a name="ExportDictionaryEntries" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ExportDictionaryEntries"></a>

```typescript
public readonly ExportDictionaryEntries: string[];
```

- *Type:* string[]

IAM actions required for the ExportDictionaryEntries API call.

---

##### `ListDictionaries`<sup>Required</sup> <a name="ListDictionaries" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListDictionaries"></a>

```typescript
public readonly ListDictionaries: string[];
```

- *Type:* string[]

IAM actions required for the ListDictionaries API call.

---

##### `ListFeeds`<sup>Required</sup> <a name="ListFeeds" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListFeeds"></a>

```typescript
public readonly ListFeeds: string[];
```

- *Type:* string[]

IAM actions required for the ListFeeds API call.

---

##### `ListFunctions`<sup>Required</sup> <a name="ListFunctions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListFunctions"></a>

```typescript
public readonly ListFunctions: string[];
```

- *Type:* string[]

IAM actions required for the ListFunctions API call.

---

##### `ListQuestionSets`<sup>Required</sup> <a name="ListQuestionSets" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListQuestionSets"></a>

```typescript
public readonly ListQuestionSets: string[];
```

- *Type:* string[]

IAM actions required for the ListQuestionSets API call.

---

##### `ListQuestionSetVersions`<sup>Required</sup> <a name="ListQuestionSetVersions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListQuestionSetVersions"></a>

```typescript
public readonly ListQuestionSetVersions: string[];
```

- *Type:* string[]

IAM actions required for the ListQuestionSetVersions API call.

---

##### `ListScheduleActions`<sup>Required</sup> <a name="ListScheduleActions" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListScheduleActions"></a>

```typescript
public readonly ListScheduleActions: string[];
```

- *Type:* string[]

IAM actions required for the ListScheduleActions API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `opGetDictionary`<sup>Required</sup> <a name="opGetDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetDictionary"></a>

```typescript
public readonly opGetDictionary: string[];
```

- *Type:* string[]

IAM actions required for the GetDictionary API call.

---

##### `opGetFeed`<sup>Required</sup> <a name="opGetFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFeed"></a>

```typescript
public readonly opGetFeed: string[];
```

- *Type:* string[]

IAM actions required for the GetFeed API call.

---

##### `opGetFeedPolicy`<sup>Required</sup> <a name="opGetFeedPolicy" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFeedPolicy"></a>

```typescript
public readonly opGetFeedPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetFeedPolicy API call.

---

##### `opGetFixture`<sup>Required</sup> <a name="opGetFixture" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFixture"></a>

```typescript
public readonly opGetFixture: string[];
```

- *Type:* string[]

IAM actions required for the GetFixture API call.

---

##### `opGetFunction`<sup>Required</sup> <a name="opGetFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetFunction"></a>

```typescript
public readonly opGetFunction: string[];
```

- *Type:* string[]

IAM actions required for the GetFunction API call.

---

##### `opGetQuestionSet`<sup>Required</sup> <a name="opGetQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.opGetQuestionSet"></a>

```typescript
public readonly opGetQuestionSet: string[];
```

- *Type:* string[]

IAM actions required for the GetQuestionSet API call.

---

##### `PutFeedPolicy`<sup>Required</sup> <a name="PutFeedPolicy" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.PutFeedPolicy"></a>

```typescript
public readonly PutFeedPolicy: string[];
```

- *Type:* string[]

IAM actions required for the PutFeedPolicy API call.

---

##### `SearchFixtures`<sup>Required</sup> <a name="SearchFixtures" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.SearchFixtures"></a>

```typescript
public readonly SearchFixtures: string[];
```

- *Type:* string[]

IAM actions required for the SearchFixtures API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateDictionary`<sup>Required</sup> <a name="UpdateDictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateDictionary"></a>

```typescript
public readonly UpdateDictionary: string[];
```

- *Type:* string[]

IAM actions required for the UpdateDictionary API call.

---

##### `UpdateFeed`<sup>Required</sup> <a name="UpdateFeed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateFeed"></a>

```typescript
public readonly UpdateFeed: string[];
```

- *Type:* string[]

IAM actions required for the UpdateFeed API call.

---

##### `UpdateFunction`<sup>Required</sup> <a name="UpdateFunction" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateFunction"></a>

```typescript
public readonly UpdateFunction: string[];
```

- *Type:* string[]

IAM actions required for the UpdateFunction API call.

---

##### `UpdateQuestionSet`<sup>Required</sup> <a name="UpdateQuestionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceOperations.property.UpdateQuestionSet"></a>

```typescript
public readonly UpdateQuestionSet: string[];
```

- *Type:* string[]

IAM actions required for the UpdateQuestionSet API call.

---

### ElementalInferenceResources <a name="ElementalInferenceResources" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources"></a>

ARN builders, validators, and parsers for elemental-inference resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.Initializer"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

new elemental_inference.ElementalInferenceResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.dictionary">dictionary</a></code> | Builds an ARN for the dictionary resource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.feed">feed</a></code> | Builds an ARN for the feed resource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.function">function</a></code> | Builds an ARN for the function resource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidDictionaryArn">isValidDictionaryArn</a></code> | Validates whether a string is a valid ARN for the dictionary resource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidFeedArn">isValidFeedArn</a></code> | Validates whether a string is a valid ARN for the feed resource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidFunctionArn">isValidFunctionArn</a></code> | Validates whether a string is a valid ARN for the function resource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidQuestionSetArn">isValidQuestionSetArn</a></code> | Validates whether a string is a valid ARN for the question-set resource. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseDictionaryArn">parseDictionaryArn</a></code> | Parses a dictionary ARN into its components. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseFeedArn">parseFeedArn</a></code> | Parses a feed ARN into its components. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseFunctionArn">parseFunctionArn</a></code> | Parses a function ARN into its components. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseQuestionSetArn">parseQuestionSetArn</a></code> | Parses a question-set ARN into its components. |
| <code><a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceResources.questionSet">questionSet</a></code> | Builds an ARN for the question-set resource. |

---

##### `dictionary` <a name="dictionary" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.dictionary"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.dictionary(props: ElementalInferenceDictionaryArnProps)
```

Builds an ARN for the dictionary resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.dictionary.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceDictionaryArnProps">ElementalInferenceDictionaryArnProps</a>

---

##### `feed` <a name="feed" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.feed"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.feed(props: ElementalInferenceFeedArnProps)
```

Builds an ARN for the feed resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.feed.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFeedArnProps">ElementalInferenceFeedArnProps</a>

---

##### `function` <a name="function" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.function"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.function(props: ElementalInferenceFunctionArnProps)
```

Builds an ARN for the function resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.function.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceFunctionArnProps">ElementalInferenceFunctionArnProps</a>

---

##### `isValidDictionaryArn` <a name="isValidDictionaryArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidDictionaryArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.isValidDictionaryArn(arn: string)
```

Validates whether a string is a valid ARN for the dictionary resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidDictionaryArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidFeedArn` <a name="isValidFeedArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidFeedArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.isValidFeedArn(arn: string)
```

Validates whether a string is a valid ARN for the feed resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidFeedArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidFunctionArn` <a name="isValidFunctionArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidFunctionArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.isValidFunctionArn(arn: string)
```

Validates whether a string is a valid ARN for the function resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidFunctionArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidQuestionSetArn` <a name="isValidQuestionSetArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidQuestionSetArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.isValidQuestionSetArn(arn: string)
```

Validates whether a string is a valid ARN for the question-set resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.isValidQuestionSetArn.parameter.arn"></a>

- *Type:* string

---

##### `parseDictionaryArn` <a name="parseDictionaryArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseDictionaryArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.parseDictionaryArn(arn: string)
```

Parses a dictionary ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseDictionaryArn.parameter.arn"></a>

- *Type:* string

---

##### `parseFeedArn` <a name="parseFeedArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseFeedArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.parseFeedArn(arn: string)
```

Parses a feed ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseFeedArn.parameter.arn"></a>

- *Type:* string

---

##### `parseFunctionArn` <a name="parseFunctionArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseFunctionArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.parseFunctionArn(arn: string)
```

Parses a function ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseFunctionArn.parameter.arn"></a>

- *Type:* string

---

##### `parseQuestionSetArn` <a name="parseQuestionSetArn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseQuestionSetArn"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.parseQuestionSetArn(arn: string)
```

Parses a question-set ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.parseQuestionSetArn.parameter.arn"></a>

- *Type:* string

---

##### `questionSet` <a name="questionSet" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.questionSet"></a>

```typescript
import { elemental_inference } from '@cdk_utils/iam'

elemental_inference.ElementalInferenceResources.questionSet(props: ElementalInferenceQuestionSetArnProps)
```

Builds an ARN for the question-set resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.elemental_inference.ElementalInferenceResources.questionSet.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.elemental_inference.ElementalInferenceQuestionSetArnProps">ElementalInferenceQuestionSetArnProps</a>

---




