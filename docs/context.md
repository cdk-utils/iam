# `context` Submodule <a name="`context` Submodule" id="@cdk_utils/iam.context"></a>


## Structs <a name="Structs" id="Structs"></a>

### ContextAgentContextArnComponents <a name="ContextAgentContextArnComponents" id="@cdk_utils/iam.context.ContextAgentContextArnComponents"></a>

Parsed components of a agent-context ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextAgentContextArnComponents.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextAgentContextArnComponents: context.ContextAgentContextArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnComponents.property.agentContextId">agentContextId</a></code> | <code>string</code> | The AgentContextId component. |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.context.ContextAgentContextArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `agentContextId`<sup>Required</sup> <a name="agentContextId" id="@cdk_utils/iam.context.ContextAgentContextArnComponents.property.agentContextId"></a>

```typescript
public readonly agentContextId: string;
```

- *Type:* string

The AgentContextId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.context.ContextAgentContextArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.context.ContextAgentContextArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContextAgentContextArnProps <a name="ContextAgentContextArnProps" id="@cdk_utils/iam.context.ContextAgentContextArnProps"></a>

Properties for building a agent-context ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextAgentContextArnProps.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextAgentContextArnProps: context.ContextAgentContextArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnProps.property.agentContextId">agentContextId</a></code> | <code>string</code> | The AgentContextId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextAgentContextArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `agentContextId`<sup>Required</sup> <a name="agentContextId" id="@cdk_utils/iam.context.ContextAgentContextArnProps.property.agentContextId"></a>

```typescript
public readonly agentContextId: string;
```

- *Type:* string

The AgentContextId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.context.ContextAgentContextArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.context.ContextAgentContextArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.context.ContextAgentContextArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContextConnectionArnComponents <a name="ContextConnectionArnComponents" id="@cdk_utils/iam.context.ContextConnectionArnComponents"></a>

Parsed components of a connection ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextConnectionArnComponents.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextConnectionArnComponents: context.ContextConnectionArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnComponents.property.connectionId">connectionId</a></code> | <code>string</code> | The ConnectionId component. |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.context.ContextConnectionArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `connectionId`<sup>Required</sup> <a name="connectionId" id="@cdk_utils/iam.context.ContextConnectionArnComponents.property.connectionId"></a>

```typescript
public readonly connectionId: string;
```

- *Type:* string

The ConnectionId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.context.ContextConnectionArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.context.ContextConnectionArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContextConnectionArnProps <a name="ContextConnectionArnProps" id="@cdk_utils/iam.context.ContextConnectionArnProps"></a>

Properties for building a connection ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextConnectionArnProps.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextConnectionArnProps: context.ContextConnectionArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnProps.property.connectionId">connectionId</a></code> | <code>string</code> | The ConnectionId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextConnectionArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `connectionId`<sup>Required</sup> <a name="connectionId" id="@cdk_utils/iam.context.ContextConnectionArnProps.property.connectionId"></a>

```typescript
public readonly connectionId: string;
```

- *Type:* string

The ConnectionId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.context.ContextConnectionArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.context.ContextConnectionArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.context.ContextConnectionArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContextCurationPolicyArnComponents <a name="ContextCurationPolicyArnComponents" id="@cdk_utils/iam.context.ContextCurationPolicyArnComponents"></a>

Parsed components of a curation-policy ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextCurationPolicyArnComponents.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextCurationPolicyArnComponents: context.ContextCurationPolicyArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.curationPolicyId">curationPolicyId</a></code> | <code>string</code> | The CurationPolicyId component. |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `curationPolicyId`<sup>Required</sup> <a name="curationPolicyId" id="@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.curationPolicyId"></a>

```typescript
public readonly curationPolicyId: string;
```

- *Type:* string

The CurationPolicyId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.context.ContextCurationPolicyArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContextCurationPolicyArnProps <a name="ContextCurationPolicyArnProps" id="@cdk_utils/iam.context.ContextCurationPolicyArnProps"></a>

Properties for building a curation-policy ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextCurationPolicyArnProps.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextCurationPolicyArnProps: context.ContextCurationPolicyArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.curationPolicyId">curationPolicyId</a></code> | <code>string</code> | The CurationPolicyId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `curationPolicyId`<sup>Required</sup> <a name="curationPolicyId" id="@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.curationPolicyId"></a>

```typescript
public readonly curationPolicyId: string;
```

- *Type:* string

The CurationPolicyId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.context.ContextCurationPolicyArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContextEvaluationArnComponents <a name="ContextEvaluationArnComponents" id="@cdk_utils/iam.context.ContextEvaluationArnComponents"></a>

Parsed components of a evaluation ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextEvaluationArnComponents.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextEvaluationArnComponents: context.ContextEvaluationArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnComponents.property.agentContextId">agentContextId</a></code> | <code>string</code> | The AgentContextId component. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnComponents.property.evaluationId">evaluationId</a></code> | <code>string</code> | The EvaluationId component. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.context.ContextEvaluationArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `agentContextId`<sup>Required</sup> <a name="agentContextId" id="@cdk_utils/iam.context.ContextEvaluationArnComponents.property.agentContextId"></a>

```typescript
public readonly agentContextId: string;
```

- *Type:* string

The AgentContextId component.

---

##### `evaluationId`<sup>Required</sup> <a name="evaluationId" id="@cdk_utils/iam.context.ContextEvaluationArnComponents.property.evaluationId"></a>

```typescript
public readonly evaluationId: string;
```

- *Type:* string

The EvaluationId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.context.ContextEvaluationArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.context.ContextEvaluationArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContextEvaluationArnProps <a name="ContextEvaluationArnProps" id="@cdk_utils/iam.context.ContextEvaluationArnProps"></a>

Properties for building a evaluation ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextEvaluationArnProps.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextEvaluationArnProps: context.ContextEvaluationArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnProps.property.agentContextId">agentContextId</a></code> | <code>string</code> | The AgentContextId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnProps.property.evaluationId">evaluationId</a></code> | <code>string</code> | The EvaluationId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextEvaluationArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `agentContextId`<sup>Required</sup> <a name="agentContextId" id="@cdk_utils/iam.context.ContextEvaluationArnProps.property.agentContextId"></a>

```typescript
public readonly agentContextId: string;
```

- *Type:* string

The AgentContextId component of the ARN.

---

##### `evaluationId`<sup>Required</sup> <a name="evaluationId" id="@cdk_utils/iam.context.ContextEvaluationArnProps.property.evaluationId"></a>

```typescript
public readonly evaluationId: string;
```

- *Type:* string

The EvaluationId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.context.ContextEvaluationArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.context.ContextEvaluationArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.context.ContextEvaluationArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContextOntologyArnComponents <a name="ContextOntologyArnComponents" id="@cdk_utils/iam.context.ContextOntologyArnComponents"></a>

Parsed components of a ontology ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextOntologyArnComponents.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextOntologyArnComponents: context.ContextOntologyArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnComponents.property.ontologyId">ontologyId</a></code> | <code>string</code> | The OntologyId component. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.context.ContextOntologyArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `ontologyId`<sup>Required</sup> <a name="ontologyId" id="@cdk_utils/iam.context.ContextOntologyArnComponents.property.ontologyId"></a>

```typescript
public readonly ontologyId: string;
```

- *Type:* string

The OntologyId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.context.ContextOntologyArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.context.ContextOntologyArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContextOntologyArnProps <a name="ContextOntologyArnProps" id="@cdk_utils/iam.context.ContextOntologyArnProps"></a>

Properties for building a ontology ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextOntologyArnProps.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextOntologyArnProps: context.ContextOntologyArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnProps.property.ontologyId">ontologyId</a></code> | <code>string</code> | The OntologyId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `ontologyId`<sup>Required</sup> <a name="ontologyId" id="@cdk_utils/iam.context.ContextOntologyArnProps.property.ontologyId"></a>

```typescript
public readonly ontologyId: string;
```

- *Type:* string

The OntologyId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.context.ContextOntologyArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.context.ContextOntologyArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.context.ContextOntologyArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContextOntologyInductionArnComponents <a name="ContextOntologyInductionArnComponents" id="@cdk_utils/iam.context.ContextOntologyInductionArnComponents"></a>

Parsed components of a ontology-induction ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextOntologyInductionArnComponents.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextOntologyInductionArnComponents: context.ContextOntologyInductionArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.ontologyInductionId">ontologyInductionId</a></code> | <code>string</code> | The OntologyInductionId component. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `ontologyInductionId`<sup>Required</sup> <a name="ontologyInductionId" id="@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.ontologyInductionId"></a>

```typescript
public readonly ontologyInductionId: string;
```

- *Type:* string

The OntologyInductionId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.context.ContextOntologyInductionArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContextOntologyInductionArnProps <a name="ContextOntologyInductionArnProps" id="@cdk_utils/iam.context.ContextOntologyInductionArnProps"></a>

Properties for building a ontology-induction ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextOntologyInductionArnProps.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextOntologyInductionArnProps: context.ContextOntologyInductionArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.ontologyInductionId">ontologyInductionId</a></code> | <code>string</code> | The OntologyInductionId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `ontologyInductionId`<sup>Required</sup> <a name="ontologyInductionId" id="@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.ontologyInductionId"></a>

```typescript
public readonly ontologyInductionId: string;
```

- *Type:* string

The OntologyInductionId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.context.ContextOntologyInductionArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContextTaskArnComponents <a name="ContextTaskArnComponents" id="@cdk_utils/iam.context.ContextTaskArnComponents"></a>

Parsed components of a task ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextTaskArnComponents.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextTaskArnComponents: context.ContextTaskArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnComponents.property.agentContextId">agentContextId</a></code> | <code>string</code> | The AgentContextId component. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnComponents.property.taskId">taskId</a></code> | <code>string</code> | The TaskId component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.context.ContextTaskArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `agentContextId`<sup>Required</sup> <a name="agentContextId" id="@cdk_utils/iam.context.ContextTaskArnComponents.property.agentContextId"></a>

```typescript
public readonly agentContextId: string;
```

- *Type:* string

The AgentContextId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.context.ContextTaskArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.context.ContextTaskArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

##### `taskId`<sup>Required</sup> <a name="taskId" id="@cdk_utils/iam.context.ContextTaskArnComponents.property.taskId"></a>

```typescript
public readonly taskId: string;
```

- *Type:* string

The TaskId component.

---

### ContextTaskArnProps <a name="ContextTaskArnProps" id="@cdk_utils/iam.context.ContextTaskArnProps"></a>

Properties for building a task ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.context.ContextTaskArnProps.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

const contextTaskArnProps: context.ContextTaskArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnProps.property.agentContextId">agentContextId</a></code> | <code>string</code> | The AgentContextId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnProps.property.taskId">taskId</a></code> | <code>string</code> | The TaskId component of the ARN. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.context.ContextTaskArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `agentContextId`<sup>Required</sup> <a name="agentContextId" id="@cdk_utils/iam.context.ContextTaskArnProps.property.agentContextId"></a>

```typescript
public readonly agentContextId: string;
```

- *Type:* string

The AgentContextId component of the ARN.

---

##### `taskId`<sup>Required</sup> <a name="taskId" id="@cdk_utils/iam.context.ContextTaskArnProps.property.taskId"></a>

```typescript
public readonly taskId: string;
```

- *Type:* string

The TaskId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.context.ContextTaskArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.context.ContextTaskArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.context.ContextTaskArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### ContextActions <a name="ContextActions" id="@cdk_utils/iam.context.ContextActions"></a>

IAM action constants for the context service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.context.ContextActions.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

new context.ContextActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AcceptCurationProposal">AcceptCurationProposal</a></code> | <code>string</code> | [Write] context:AcceptCurationProposal. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetAgentContext">actionGetAgentContext</a></code> | <code>string</code> | [Read] context:GetAgentContext. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextData">actionGetAgentContextData</a></code> | <code>string</code> | [Read] context:GetAgentContextData. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextGraph">actionGetAgentContextGraph</a></code> | <code>string</code> | [Read] context:GetAgentContextGraph. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextStatistics">actionGetAgentContextStatistics</a></code> | <code>string</code> | [Read] context:GetAgentContextStatistics. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextTraceStatistics">actionGetAgentContextTraceStatistics</a></code> | <code>string</code> | [Read] context:GetAgentContextTraceStatistics. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetChangeSet">actionGetChangeSet</a></code> | <code>string</code> | [Read] context:GetChangeSet. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetConnection">actionGetConnection</a></code> | <code>string</code> | [Read] context:GetConnection. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetCurationPolicy">actionGetCurationPolicy</a></code> | <code>string</code> | [Read] context:GetCurationPolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetCurationProposal">actionGetCurationProposal</a></code> | <code>string</code> | [Read] context:GetCurationProposal. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetEvaluation">actionGetEvaluation</a></code> | <code>string</code> | [Read] context:GetEvaluation. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetOntology">actionGetOntology</a></code> | <code>string</code> | [Read] context:GetOntology. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetOntologyInduction">actionGetOntologyInduction</a></code> | <code>string</code> | [Read] context:GetOntologyInduction. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetResourcePolicy">actionGetResourcePolicy</a></code> | <code>string</code> | [Read] context:GetResourcePolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetSampleAgentContextJob">actionGetSampleAgentContextJob</a></code> | <code>string</code> | [Read] context:GetSampleAgentContextJob. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.actionGetTask">actionGetTask</a></code> | <code>string</code> | [Read] context:GetTask. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AgenticRetrieve">AgenticRetrieve</a></code> | <code>string</code> | [Read] context:AgenticRetrieve. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AgenticRetrieveStream">AgenticRetrieveStream</a></code> | <code>string</code> | [Read] context:AgenticRetrieveStream. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AllowVendedLogDeliveryForResource">AllowVendedLogDeliveryForResource</a></code> | <code>string</code> | [PermissionManagement] context:AllowVendedLogDeliveryForResource. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.AssociateCurationPolicy">AssociateCurationPolicy</a></code> | <code>string</code> | [Write] context:AssociateCurationPolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CancelOntologyInduction">CancelOntologyInduction</a></code> | <code>string</code> | [Write] context:CancelOntologyInduction. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CancelTask">CancelTask</a></code> | <code>string</code> | [Write] context:CancelTask. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CreateAgentContext">CreateAgentContext</a></code> | <code>string</code> | [Write] context:CreateAgentContext. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CreateChangeSet">CreateChangeSet</a></code> | <code>string</code> | [Write] context:CreateChangeSet. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CreateConnection">CreateConnection</a></code> | <code>string</code> | [Write] context:CreateConnection. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CreateCurationPolicy">CreateCurationPolicy</a></code> | <code>string</code> | [Write] context:CreateCurationPolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CreateCurationPolicyVersion">CreateCurationPolicyVersion</a></code> | <code>string</code> | [Write] context:CreateCurationPolicyVersion. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.CreateOntology">CreateOntology</a></code> | <code>string</code> | [Write] context:CreateOntology. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DeleteAgentContext">DeleteAgentContext</a></code> | <code>string</code> | [Write] context:DeleteAgentContext. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DeleteConnection">DeleteConnection</a></code> | <code>string</code> | [Write] context:DeleteConnection. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DeleteCurationPolicy">DeleteCurationPolicy</a></code> | <code>string</code> | [Write] context:DeleteCurationPolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DeleteEvaluation">DeleteEvaluation</a></code> | <code>string</code> | [Write] context:DeleteEvaluation. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DeleteOntology">DeleteOntology</a></code> | <code>string</code> | [Write] context:DeleteOntology. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DeleteOntologyInduction">DeleteOntologyInduction</a></code> | <code>string</code> | [Write] context:DeleteOntologyInduction. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DeleteResourcePolicy">DeleteResourcePolicy</a></code> | <code>string</code> | [PermissionManagement] context:DeleteResourcePolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.DisassociateCurationPolicy">DisassociateCurationPolicy</a></code> | <code>string</code> | [Write] context:DisassociateCurationPolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ExecuteSql">ExecuteSql</a></code> | <code>string</code> | [Read] context:ExecuteSql. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.IngestAgentContext">IngestAgentContext</a></code> | <code>string</code> | [Write] context:IngestAgentContext. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListAgentContexts">ListAgentContexts</a></code> | <code>string</code> | [List] context:ListAgentContexts. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListChangeSetOperations">ListChangeSetOperations</a></code> | <code>string</code> | [List] context:ListChangeSetOperations. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListChangeSets">ListChangeSets</a></code> | <code>string</code> | [List] context:ListChangeSets. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListConnections">ListConnections</a></code> | <code>string</code> | [List] context:ListConnections. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListCurationPolicies">ListCurationPolicies</a></code> | <code>string</code> | [List] context:ListCurationPolicies. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListCurationProposals">ListCurationProposals</a></code> | <code>string</code> | [List] context:ListCurationProposals. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListEvaluations">ListEvaluations</a></code> | <code>string</code> | [List] context:ListEvaluations. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListOntologies">ListOntologies</a></code> | <code>string</code> | [List] context:ListOntologies. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListOntologyInductions">ListOntologyInductions</a></code> | <code>string</code> | [List] context:ListOntologyInductions. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] context:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.ListTasks">ListTasks</a></code> | <code>string</code> | [List] context:ListTasks. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.PassConnection">PassConnection</a></code> | <code>string</code> | [Write] context:PassConnection. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.PutResourcePolicy">PutResourcePolicy</a></code> | <code>string</code> | [PermissionManagement] context:PutResourcePolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.PutTrace">PutTrace</a></code> | <code>string</code> | [Write] context:PutTrace. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.RejectCurationProposal">RejectCurationProposal</a></code> | <code>string</code> | [Write] context:RejectCurationProposal. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.SearchAgentContext">SearchAgentContext</a></code> | <code>string</code> | [Read] context:SearchAgentContext. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.StartEvaluation">StartEvaluation</a></code> | <code>string</code> | [Write] context:StartEvaluation. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.StartOntologyInduction">StartOntologyInduction</a></code> | <code>string</code> | [Write] context:StartOntologyInduction. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.StartSampleAgentContextJob">StartSampleAgentContextJob</a></code> | <code>string</code> | [Write] context:StartSampleAgentContextJob. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.StartTask">StartTask</a></code> | <code>string</code> | [Write] context:StartTask. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] context:TagResource. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.TraverseAgentContext">TraverseAgentContext</a></code> | <code>string</code> | [Read] context:TraverseAgentContext. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] context:UntagResource. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.UpdateAgentContext">UpdateAgentContext</a></code> | <code>string</code> | [Write] context:UpdateAgentContext. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.UpdateChangeSet">UpdateChangeSet</a></code> | <code>string</code> | [Write] context:UpdateChangeSet. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.UpdateConnection">UpdateConnection</a></code> | <code>string</code> | [Write] context:UpdateConnection. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.UpdateCurationPolicy">UpdateCurationPolicy</a></code> | <code>string</code> | [Write] context:UpdateCurationPolicy. |
| <code><a href="#@cdk_utils/iam.context.ContextActions.property.UpdateOntology">UpdateOntology</a></code> | <code>string</code> | [Write] context:UpdateOntology. |

---

##### `AcceptCurationProposal`<sup>Required</sup> <a name="AcceptCurationProposal" id="@cdk_utils/iam.context.ContextActions.property.AcceptCurationProposal"></a>

```typescript
public readonly AcceptCurationProposal: string;
```

- *Type:* string

[Write] context:AcceptCurationProposal.

---

##### `actionGetAgentContext`<sup>Required</sup> <a name="actionGetAgentContext" id="@cdk_utils/iam.context.ContextActions.property.actionGetAgentContext"></a>

```typescript
public readonly actionGetAgentContext: string;
```

- *Type:* string

[Read] context:GetAgentContext.

---

##### `actionGetAgentContextData`<sup>Required</sup> <a name="actionGetAgentContextData" id="@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextData"></a>

```typescript
public readonly actionGetAgentContextData: string;
```

- *Type:* string

[Read] context:GetAgentContextData.

---

##### `actionGetAgentContextGraph`<sup>Required</sup> <a name="actionGetAgentContextGraph" id="@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextGraph"></a>

```typescript
public readonly actionGetAgentContextGraph: string;
```

- *Type:* string

[Read] context:GetAgentContextGraph.

---

##### `actionGetAgentContextStatistics`<sup>Required</sup> <a name="actionGetAgentContextStatistics" id="@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextStatistics"></a>

```typescript
public readonly actionGetAgentContextStatistics: string;
```

- *Type:* string

[Read] context:GetAgentContextStatistics.

---

##### `actionGetAgentContextTraceStatistics`<sup>Required</sup> <a name="actionGetAgentContextTraceStatistics" id="@cdk_utils/iam.context.ContextActions.property.actionGetAgentContextTraceStatistics"></a>

```typescript
public readonly actionGetAgentContextTraceStatistics: string;
```

- *Type:* string

[Read] context:GetAgentContextTraceStatistics.

---

##### `actionGetChangeSet`<sup>Required</sup> <a name="actionGetChangeSet" id="@cdk_utils/iam.context.ContextActions.property.actionGetChangeSet"></a>

```typescript
public readonly actionGetChangeSet: string;
```

- *Type:* string

[Read] context:GetChangeSet.

---

##### `actionGetConnection`<sup>Required</sup> <a name="actionGetConnection" id="@cdk_utils/iam.context.ContextActions.property.actionGetConnection"></a>

```typescript
public readonly actionGetConnection: string;
```

- *Type:* string

[Read] context:GetConnection.

---

##### `actionGetCurationPolicy`<sup>Required</sup> <a name="actionGetCurationPolicy" id="@cdk_utils/iam.context.ContextActions.property.actionGetCurationPolicy"></a>

```typescript
public readonly actionGetCurationPolicy: string;
```

- *Type:* string

[Read] context:GetCurationPolicy.

---

##### `actionGetCurationProposal`<sup>Required</sup> <a name="actionGetCurationProposal" id="@cdk_utils/iam.context.ContextActions.property.actionGetCurationProposal"></a>

```typescript
public readonly actionGetCurationProposal: string;
```

- *Type:* string

[Read] context:GetCurationProposal.

---

##### `actionGetEvaluation`<sup>Required</sup> <a name="actionGetEvaluation" id="@cdk_utils/iam.context.ContextActions.property.actionGetEvaluation"></a>

```typescript
public readonly actionGetEvaluation: string;
```

- *Type:* string

[Read] context:GetEvaluation.

---

##### `actionGetOntology`<sup>Required</sup> <a name="actionGetOntology" id="@cdk_utils/iam.context.ContextActions.property.actionGetOntology"></a>

```typescript
public readonly actionGetOntology: string;
```

- *Type:* string

[Read] context:GetOntology.

---

##### `actionGetOntologyInduction`<sup>Required</sup> <a name="actionGetOntologyInduction" id="@cdk_utils/iam.context.ContextActions.property.actionGetOntologyInduction"></a>

```typescript
public readonly actionGetOntologyInduction: string;
```

- *Type:* string

[Read] context:GetOntologyInduction.

---

##### `actionGetResourcePolicy`<sup>Required</sup> <a name="actionGetResourcePolicy" id="@cdk_utils/iam.context.ContextActions.property.actionGetResourcePolicy"></a>

```typescript
public readonly actionGetResourcePolicy: string;
```

- *Type:* string

[Read] context:GetResourcePolicy.

---

##### `actionGetSampleAgentContextJob`<sup>Required</sup> <a name="actionGetSampleAgentContextJob" id="@cdk_utils/iam.context.ContextActions.property.actionGetSampleAgentContextJob"></a>

```typescript
public readonly actionGetSampleAgentContextJob: string;
```

- *Type:* string

[Read] context:GetSampleAgentContextJob.

---

##### `actionGetTask`<sup>Required</sup> <a name="actionGetTask" id="@cdk_utils/iam.context.ContextActions.property.actionGetTask"></a>

```typescript
public readonly actionGetTask: string;
```

- *Type:* string

[Read] context:GetTask.

---

##### `AgenticRetrieve`<sup>Required</sup> <a name="AgenticRetrieve" id="@cdk_utils/iam.context.ContextActions.property.AgenticRetrieve"></a>

```typescript
public readonly AgenticRetrieve: string;
```

- *Type:* string

[Read] context:AgenticRetrieve.

---

##### `AgenticRetrieveStream`<sup>Required</sup> <a name="AgenticRetrieveStream" id="@cdk_utils/iam.context.ContextActions.property.AgenticRetrieveStream"></a>

```typescript
public readonly AgenticRetrieveStream: string;
```

- *Type:* string

[Read] context:AgenticRetrieveStream.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.context.ContextActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllowVendedLogDeliveryForResource`<sup>Required</sup> <a name="AllowVendedLogDeliveryForResource" id="@cdk_utils/iam.context.ContextActions.property.AllowVendedLogDeliveryForResource"></a>

```typescript
public readonly AllowVendedLogDeliveryForResource: string;
```

- *Type:* string

[PermissionManagement] context:AllowVendedLogDeliveryForResource.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.context.ContextActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.context.ContextActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.context.ContextActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.context.ContextActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AssociateCurationPolicy`<sup>Required</sup> <a name="AssociateCurationPolicy" id="@cdk_utils/iam.context.ContextActions.property.AssociateCurationPolicy"></a>

```typescript
public readonly AssociateCurationPolicy: string;
```

- *Type:* string

[Write] context:AssociateCurationPolicy.

---

##### `CancelOntologyInduction`<sup>Required</sup> <a name="CancelOntologyInduction" id="@cdk_utils/iam.context.ContextActions.property.CancelOntologyInduction"></a>

```typescript
public readonly CancelOntologyInduction: string;
```

- *Type:* string

[Write] context:CancelOntologyInduction.

---

##### `CancelTask`<sup>Required</sup> <a name="CancelTask" id="@cdk_utils/iam.context.ContextActions.property.CancelTask"></a>

```typescript
public readonly CancelTask: string;
```

- *Type:* string

[Write] context:CancelTask.

---

##### `CreateAgentContext`<sup>Required</sup> <a name="CreateAgentContext" id="@cdk_utils/iam.context.ContextActions.property.CreateAgentContext"></a>

```typescript
public readonly CreateAgentContext: string;
```

- *Type:* string

[Write] context:CreateAgentContext.

---

##### `CreateChangeSet`<sup>Required</sup> <a name="CreateChangeSet" id="@cdk_utils/iam.context.ContextActions.property.CreateChangeSet"></a>

```typescript
public readonly CreateChangeSet: string;
```

- *Type:* string

[Write] context:CreateChangeSet.

---

##### `CreateConnection`<sup>Required</sup> <a name="CreateConnection" id="@cdk_utils/iam.context.ContextActions.property.CreateConnection"></a>

```typescript
public readonly CreateConnection: string;
```

- *Type:* string

[Write] context:CreateConnection.

---

##### `CreateCurationPolicy`<sup>Required</sup> <a name="CreateCurationPolicy" id="@cdk_utils/iam.context.ContextActions.property.CreateCurationPolicy"></a>

```typescript
public readonly CreateCurationPolicy: string;
```

- *Type:* string

[Write] context:CreateCurationPolicy.

---

##### `CreateCurationPolicyVersion`<sup>Required</sup> <a name="CreateCurationPolicyVersion" id="@cdk_utils/iam.context.ContextActions.property.CreateCurationPolicyVersion"></a>

```typescript
public readonly CreateCurationPolicyVersion: string;
```

- *Type:* string

[Write] context:CreateCurationPolicyVersion.

---

##### `CreateOntology`<sup>Required</sup> <a name="CreateOntology" id="@cdk_utils/iam.context.ContextActions.property.CreateOntology"></a>

```typescript
public readonly CreateOntology: string;
```

- *Type:* string

[Write] context:CreateOntology.

---

##### `DeleteAgentContext`<sup>Required</sup> <a name="DeleteAgentContext" id="@cdk_utils/iam.context.ContextActions.property.DeleteAgentContext"></a>

```typescript
public readonly DeleteAgentContext: string;
```

- *Type:* string

[Write] context:DeleteAgentContext.

---

##### `DeleteConnection`<sup>Required</sup> <a name="DeleteConnection" id="@cdk_utils/iam.context.ContextActions.property.DeleteConnection"></a>

```typescript
public readonly DeleteConnection: string;
```

- *Type:* string

[Write] context:DeleteConnection.

---

##### `DeleteCurationPolicy`<sup>Required</sup> <a name="DeleteCurationPolicy" id="@cdk_utils/iam.context.ContextActions.property.DeleteCurationPolicy"></a>

```typescript
public readonly DeleteCurationPolicy: string;
```

- *Type:* string

[Write] context:DeleteCurationPolicy.

---

##### `DeleteEvaluation`<sup>Required</sup> <a name="DeleteEvaluation" id="@cdk_utils/iam.context.ContextActions.property.DeleteEvaluation"></a>

```typescript
public readonly DeleteEvaluation: string;
```

- *Type:* string

[Write] context:DeleteEvaluation.

---

##### `DeleteOntology`<sup>Required</sup> <a name="DeleteOntology" id="@cdk_utils/iam.context.ContextActions.property.DeleteOntology"></a>

```typescript
public readonly DeleteOntology: string;
```

- *Type:* string

[Write] context:DeleteOntology.

---

##### `DeleteOntologyInduction`<sup>Required</sup> <a name="DeleteOntologyInduction" id="@cdk_utils/iam.context.ContextActions.property.DeleteOntologyInduction"></a>

```typescript
public readonly DeleteOntologyInduction: string;
```

- *Type:* string

[Write] context:DeleteOntologyInduction.

---

##### `DeleteResourcePolicy`<sup>Required</sup> <a name="DeleteResourcePolicy" id="@cdk_utils/iam.context.ContextActions.property.DeleteResourcePolicy"></a>

```typescript
public readonly DeleteResourcePolicy: string;
```

- *Type:* string

[PermissionManagement] context:DeleteResourcePolicy.

---

##### `DisassociateCurationPolicy`<sup>Required</sup> <a name="DisassociateCurationPolicy" id="@cdk_utils/iam.context.ContextActions.property.DisassociateCurationPolicy"></a>

```typescript
public readonly DisassociateCurationPolicy: string;
```

- *Type:* string

[Write] context:DisassociateCurationPolicy.

---

##### `ExecuteSql`<sup>Required</sup> <a name="ExecuteSql" id="@cdk_utils/iam.context.ContextActions.property.ExecuteSql"></a>

```typescript
public readonly ExecuteSql: string;
```

- *Type:* string

[Read] context:ExecuteSql.

---

##### `IngestAgentContext`<sup>Required</sup> <a name="IngestAgentContext" id="@cdk_utils/iam.context.ContextActions.property.IngestAgentContext"></a>

```typescript
public readonly IngestAgentContext: string;
```

- *Type:* string

[Write] context:IngestAgentContext.

---

##### `ListAgentContexts`<sup>Required</sup> <a name="ListAgentContexts" id="@cdk_utils/iam.context.ContextActions.property.ListAgentContexts"></a>

```typescript
public readonly ListAgentContexts: string;
```

- *Type:* string

[List] context:ListAgentContexts.

---

##### `ListChangeSetOperations`<sup>Required</sup> <a name="ListChangeSetOperations" id="@cdk_utils/iam.context.ContextActions.property.ListChangeSetOperations"></a>

```typescript
public readonly ListChangeSetOperations: string;
```

- *Type:* string

[List] context:ListChangeSetOperations.

---

##### `ListChangeSets`<sup>Required</sup> <a name="ListChangeSets" id="@cdk_utils/iam.context.ContextActions.property.ListChangeSets"></a>

```typescript
public readonly ListChangeSets: string;
```

- *Type:* string

[List] context:ListChangeSets.

---

##### `ListConnections`<sup>Required</sup> <a name="ListConnections" id="@cdk_utils/iam.context.ContextActions.property.ListConnections"></a>

```typescript
public readonly ListConnections: string;
```

- *Type:* string

[List] context:ListConnections.

---

##### `ListCurationPolicies`<sup>Required</sup> <a name="ListCurationPolicies" id="@cdk_utils/iam.context.ContextActions.property.ListCurationPolicies"></a>

```typescript
public readonly ListCurationPolicies: string;
```

- *Type:* string

[List] context:ListCurationPolicies.

---

##### `ListCurationProposals`<sup>Required</sup> <a name="ListCurationProposals" id="@cdk_utils/iam.context.ContextActions.property.ListCurationProposals"></a>

```typescript
public readonly ListCurationProposals: string;
```

- *Type:* string

[List] context:ListCurationProposals.

---

##### `ListEvaluations`<sup>Required</sup> <a name="ListEvaluations" id="@cdk_utils/iam.context.ContextActions.property.ListEvaluations"></a>

```typescript
public readonly ListEvaluations: string;
```

- *Type:* string

[List] context:ListEvaluations.

---

##### `ListOntologies`<sup>Required</sup> <a name="ListOntologies" id="@cdk_utils/iam.context.ContextActions.property.ListOntologies"></a>

```typescript
public readonly ListOntologies: string;
```

- *Type:* string

[List] context:ListOntologies.

---

##### `ListOntologyInductions`<sup>Required</sup> <a name="ListOntologyInductions" id="@cdk_utils/iam.context.ContextActions.property.ListOntologyInductions"></a>

```typescript
public readonly ListOntologyInductions: string;
```

- *Type:* string

[List] context:ListOntologyInductions.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.context.ContextActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] context:ListTagsForResource.

---

##### `ListTasks`<sup>Required</sup> <a name="ListTasks" id="@cdk_utils/iam.context.ContextActions.property.ListTasks"></a>

```typescript
public readonly ListTasks: string;
```

- *Type:* string

[List] context:ListTasks.

---

##### `PassConnection`<sup>Required</sup> <a name="PassConnection" id="@cdk_utils/iam.context.ContextActions.property.PassConnection"></a>

```typescript
public readonly PassConnection: string;
```

- *Type:* string

[Write] context:PassConnection.

---

##### `PutResourcePolicy`<sup>Required</sup> <a name="PutResourcePolicy" id="@cdk_utils/iam.context.ContextActions.property.PutResourcePolicy"></a>

```typescript
public readonly PutResourcePolicy: string;
```

- *Type:* string

[PermissionManagement] context:PutResourcePolicy.

---

##### `PutTrace`<sup>Required</sup> <a name="PutTrace" id="@cdk_utils/iam.context.ContextActions.property.PutTrace"></a>

```typescript
public readonly PutTrace: string;
```

- *Type:* string

[Write] context:PutTrace.

---

##### `RejectCurationProposal`<sup>Required</sup> <a name="RejectCurationProposal" id="@cdk_utils/iam.context.ContextActions.property.RejectCurationProposal"></a>

```typescript
public readonly RejectCurationProposal: string;
```

- *Type:* string

[Write] context:RejectCurationProposal.

---

##### `SearchAgentContext`<sup>Required</sup> <a name="SearchAgentContext" id="@cdk_utils/iam.context.ContextActions.property.SearchAgentContext"></a>

```typescript
public readonly SearchAgentContext: string;
```

- *Type:* string

[Read] context:SearchAgentContext.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.context.ContextActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `StartEvaluation`<sup>Required</sup> <a name="StartEvaluation" id="@cdk_utils/iam.context.ContextActions.property.StartEvaluation"></a>

```typescript
public readonly StartEvaluation: string;
```

- *Type:* string

[Write] context:StartEvaluation.

---

##### `StartOntologyInduction`<sup>Required</sup> <a name="StartOntologyInduction" id="@cdk_utils/iam.context.ContextActions.property.StartOntologyInduction"></a>

```typescript
public readonly StartOntologyInduction: string;
```

- *Type:* string

[Write] context:StartOntologyInduction.

---

##### `StartSampleAgentContextJob`<sup>Required</sup> <a name="StartSampleAgentContextJob" id="@cdk_utils/iam.context.ContextActions.property.StartSampleAgentContextJob"></a>

```typescript
public readonly StartSampleAgentContextJob: string;
```

- *Type:* string

[Write] context:StartSampleAgentContextJob.

---

##### `StartTask`<sup>Required</sup> <a name="StartTask" id="@cdk_utils/iam.context.ContextActions.property.StartTask"></a>

```typescript
public readonly StartTask: string;
```

- *Type:* string

[Write] context:StartTask.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.context.ContextActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] context:TagResource.

---

##### `TraverseAgentContext`<sup>Required</sup> <a name="TraverseAgentContext" id="@cdk_utils/iam.context.ContextActions.property.TraverseAgentContext"></a>

```typescript
public readonly TraverseAgentContext: string;
```

- *Type:* string

[Read] context:TraverseAgentContext.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.context.ContextActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] context:UntagResource.

---

##### `UpdateAgentContext`<sup>Required</sup> <a name="UpdateAgentContext" id="@cdk_utils/iam.context.ContextActions.property.UpdateAgentContext"></a>

```typescript
public readonly UpdateAgentContext: string;
```

- *Type:* string

[Write] context:UpdateAgentContext.

---

##### `UpdateChangeSet`<sup>Required</sup> <a name="UpdateChangeSet" id="@cdk_utils/iam.context.ContextActions.property.UpdateChangeSet"></a>

```typescript
public readonly UpdateChangeSet: string;
```

- *Type:* string

[Write] context:UpdateChangeSet.

---

##### `UpdateConnection`<sup>Required</sup> <a name="UpdateConnection" id="@cdk_utils/iam.context.ContextActions.property.UpdateConnection"></a>

```typescript
public readonly UpdateConnection: string;
```

- *Type:* string

[Write] context:UpdateConnection.

---

##### `UpdateCurationPolicy`<sup>Required</sup> <a name="UpdateCurationPolicy" id="@cdk_utils/iam.context.ContextActions.property.UpdateCurationPolicy"></a>

```typescript
public readonly UpdateCurationPolicy: string;
```

- *Type:* string

[Write] context:UpdateCurationPolicy.

---

##### `UpdateOntology`<sup>Required</sup> <a name="UpdateOntology" id="@cdk_utils/iam.context.ContextActions.property.UpdateOntology"></a>

```typescript
public readonly UpdateOntology: string;
```

- *Type:* string

[Write] context:UpdateOntology.

---

### ContextConditions <a name="ContextConditions" id="@cdk_utils/iam.context.ContextConditions"></a>

Condition key constants and builders for context.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.context.ContextConditions.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

new context.ContextConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.sourceARN">sourceARN</a></code> | Generates a condition block for `context:SourceArn`. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.context.ContextConditions.requestTag"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.context.ContextConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.context.ContextConditions.resourceTag"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.context.ContextConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `sourceARN` <a name="sourceARN" id="@cdk_utils/iam.context.ContextConditions.sourceARN"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextConditions.sourceARN(value: string)
```

Generates a condition block for `context:SourceArn`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.context.ContextConditions.sourceARN.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.context.ContextConditions.tagKeys"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.context.ContextConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.CreateAgentContextConditionKeys">CreateAgentContextConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateAgentContext action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.CreateConnectionConditionKeys">CreateConnectionConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateConnection action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.CreateCurationPolicyConditionKeys">CreateCurationPolicyConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateCurationPolicy action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.CreateOntologyConditionKeys">CreateOntologyConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateOntology action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.IngestAgentContextConditionKeys">IngestAgentContextConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the IngestAgentContext action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.PassConnectionConditionKeys">PassConnectionConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the PassConnection action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.SOURCE_ARN">SOURCE_ARN</a></code> | <code>string</code> | Condition key: context:SourceArn (ARN). |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.StartOntologyInductionConditionKeys">StartOntologyInductionConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the StartOntologyInduction action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.context.ContextConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.context.ContextConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.context.ContextConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.context.ContextConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `CreateAgentContextConditionKeys`<sup>Required</sup> <a name="CreateAgentContextConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.CreateAgentContextConditionKeys"></a>

```typescript
public readonly CreateAgentContextConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateAgentContext action.

---

##### `CreateConnectionConditionKeys`<sup>Required</sup> <a name="CreateConnectionConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.CreateConnectionConditionKeys"></a>

```typescript
public readonly CreateConnectionConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateConnection action.

---

##### `CreateCurationPolicyConditionKeys`<sup>Required</sup> <a name="CreateCurationPolicyConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.CreateCurationPolicyConditionKeys"></a>

```typescript
public readonly CreateCurationPolicyConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateCurationPolicy action.

---

##### `CreateOntologyConditionKeys`<sup>Required</sup> <a name="CreateOntologyConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.CreateOntologyConditionKeys"></a>

```typescript
public readonly CreateOntologyConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateOntology action.

---

##### `IngestAgentContextConditionKeys`<sup>Required</sup> <a name="IngestAgentContextConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.IngestAgentContextConditionKeys"></a>

```typescript
public readonly IngestAgentContextConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the IngestAgentContext action.

---

##### `PassConnectionConditionKeys`<sup>Required</sup> <a name="PassConnectionConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.PassConnectionConditionKeys"></a>

```typescript
public readonly PassConnectionConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the PassConnection action.

---

##### `SOURCE_ARN`<sup>Required</sup> <a name="SOURCE_ARN" id="@cdk_utils/iam.context.ContextConditions.property.SOURCE_ARN"></a>

```typescript
public readonly SOURCE_ARN: string;
```

- *Type:* string

Condition key: context:SourceArn (ARN).

---

##### `StartOntologyInductionConditionKeys`<sup>Required</sup> <a name="StartOntologyInductionConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.StartOntologyInductionConditionKeys"></a>

```typescript
public readonly StartOntologyInductionConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the StartOntologyInduction action.

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.context.ContextConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

### ContextOperations <a name="ContextOperations" id="@cdk_utils/iam.context.ContextOperations"></a>

API operation to required IAM actions mapping for context.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.context.ContextOperations.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

new context.ContextOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.AcceptCurationProposal">AcceptCurationProposal</a></code> | <code>string[]</code> | IAM actions required for the AcceptCurationProposal API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.AgenticRetrieve">AgenticRetrieve</a></code> | <code>string[]</code> | IAM actions required for the AgenticRetrieve API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.AgenticRetrieveStream">AgenticRetrieveStream</a></code> | <code>string[]</code> | IAM actions required for the AgenticRetrieveStream API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.AssociateCurationPolicy">AssociateCurationPolicy</a></code> | <code>string[]</code> | IAM actions required for the AssociateCurationPolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CancelOntologyInduction">CancelOntologyInduction</a></code> | <code>string[]</code> | IAM actions required for the CancelOntologyInduction API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CancelTask">CancelTask</a></code> | <code>string[]</code> | IAM actions required for the CancelTask API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CreateAgentContext">CreateAgentContext</a></code> | <code>string[]</code> | IAM actions required for the CreateAgentContext API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CreateChangeSet">CreateChangeSet</a></code> | <code>string[]</code> | IAM actions required for the CreateChangeSet API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CreateConnection">CreateConnection</a></code> | <code>string[]</code> | IAM actions required for the CreateConnection API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CreateCurationPolicy">CreateCurationPolicy</a></code> | <code>string[]</code> | IAM actions required for the CreateCurationPolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CreateCurationPolicyVersion">CreateCurationPolicyVersion</a></code> | <code>string[]</code> | IAM actions required for the CreateCurationPolicyVersion API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.CreateOntology">CreateOntology</a></code> | <code>string[]</code> | IAM actions required for the CreateOntology API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.DeleteAgentContext">DeleteAgentContext</a></code> | <code>string[]</code> | IAM actions required for the DeleteAgentContext API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.DeleteConnection">DeleteConnection</a></code> | <code>string[]</code> | IAM actions required for the DeleteConnection API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.DeleteCurationPolicy">DeleteCurationPolicy</a></code> | <code>string[]</code> | IAM actions required for the DeleteCurationPolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.DeleteOntology">DeleteOntology</a></code> | <code>string[]</code> | IAM actions required for the DeleteOntology API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.DeleteOntologyInduction">DeleteOntologyInduction</a></code> | <code>string[]</code> | IAM actions required for the DeleteOntologyInduction API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.DeleteResourcePolicy">DeleteResourcePolicy</a></code> | <code>string[]</code> | IAM actions required for the DeleteResourcePolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.DisassociateCurationPolicy">DisassociateCurationPolicy</a></code> | <code>string[]</code> | IAM actions required for the DisassociateCurationPolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ExecuteSql">ExecuteSql</a></code> | <code>string[]</code> | IAM actions required for the ExecuteSql API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListAgentContexts">ListAgentContexts</a></code> | <code>string[]</code> | IAM actions required for the ListAgentContexts API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListChangeSetOperations">ListChangeSetOperations</a></code> | <code>string[]</code> | IAM actions required for the ListChangeSetOperations API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListChangeSets">ListChangeSets</a></code> | <code>string[]</code> | IAM actions required for the ListChangeSets API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListConnections">ListConnections</a></code> | <code>string[]</code> | IAM actions required for the ListConnections API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListCurationPolicies">ListCurationPolicies</a></code> | <code>string[]</code> | IAM actions required for the ListCurationPolicies API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListCurationProposals">ListCurationProposals</a></code> | <code>string[]</code> | IAM actions required for the ListCurationProposals API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListOntologies">ListOntologies</a></code> | <code>string[]</code> | IAM actions required for the ListOntologies API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListOntologyInductions">ListOntologyInductions</a></code> | <code>string[]</code> | IAM actions required for the ListOntologyInductions API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.ListTasks">ListTasks</a></code> | <code>string[]</code> | IAM actions required for the ListTasks API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetAgentContext">opGetAgentContext</a></code> | <code>string[]</code> | IAM actions required for the GetAgentContext API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetChangeSet">opGetChangeSet</a></code> | <code>string[]</code> | IAM actions required for the GetChangeSet API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetConnection">opGetConnection</a></code> | <code>string[]</code> | IAM actions required for the GetConnection API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetCurationPolicy">opGetCurationPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetCurationPolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetCurationProposal">opGetCurationProposal</a></code> | <code>string[]</code> | IAM actions required for the GetCurationProposal API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetOntology">opGetOntology</a></code> | <code>string[]</code> | IAM actions required for the GetOntology API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetOntologyInduction">opGetOntologyInduction</a></code> | <code>string[]</code> | IAM actions required for the GetOntologyInduction API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetResourcePolicy">opGetResourcePolicy</a></code> | <code>string[]</code> | IAM actions required for the GetResourcePolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.opGetTask">opGetTask</a></code> | <code>string[]</code> | IAM actions required for the GetTask API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.PutResourcePolicy">PutResourcePolicy</a></code> | <code>string[]</code> | IAM actions required for the PutResourcePolicy API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.PutTrace">PutTrace</a></code> | <code>string[]</code> | IAM actions required for the PutTrace API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.RejectCurationProposal">RejectCurationProposal</a></code> | <code>string[]</code> | IAM actions required for the RejectCurationProposal API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.SearchAgentContext">SearchAgentContext</a></code> | <code>string[]</code> | IAM actions required for the SearchAgentContext API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.StartOntologyInduction">StartOntologyInduction</a></code> | <code>string[]</code> | IAM actions required for the StartOntologyInduction API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.StartTask">StartTask</a></code> | <code>string[]</code> | IAM actions required for the StartTask API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.TraverseAgentContext">TraverseAgentContext</a></code> | <code>string[]</code> | IAM actions required for the TraverseAgentContext API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.UpdateAgentContext">UpdateAgentContext</a></code> | <code>string[]</code> | IAM actions required for the UpdateAgentContext API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.UpdateChangeSet">UpdateChangeSet</a></code> | <code>string[]</code> | IAM actions required for the UpdateChangeSet API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.UpdateConnection">UpdateConnection</a></code> | <code>string[]</code> | IAM actions required for the UpdateConnection API call. |
| <code><a href="#@cdk_utils/iam.context.ContextOperations.property.UpdateCurationPolicy">UpdateCurationPolicy</a></code> | <code>string[]</code> | IAM actions required for the UpdateCurationPolicy API call. |

---

##### `AcceptCurationProposal`<sup>Required</sup> <a name="AcceptCurationProposal" id="@cdk_utils/iam.context.ContextOperations.property.AcceptCurationProposal"></a>

```typescript
public readonly AcceptCurationProposal: string[];
```

- *Type:* string[]

IAM actions required for the AcceptCurationProposal API call.

---

##### `AgenticRetrieve`<sup>Required</sup> <a name="AgenticRetrieve" id="@cdk_utils/iam.context.ContextOperations.property.AgenticRetrieve"></a>

```typescript
public readonly AgenticRetrieve: string[];
```

- *Type:* string[]

IAM actions required for the AgenticRetrieve API call.

---

##### `AgenticRetrieveStream`<sup>Required</sup> <a name="AgenticRetrieveStream" id="@cdk_utils/iam.context.ContextOperations.property.AgenticRetrieveStream"></a>

```typescript
public readonly AgenticRetrieveStream: string[];
```

- *Type:* string[]

IAM actions required for the AgenticRetrieveStream API call.

---

##### `AssociateCurationPolicy`<sup>Required</sup> <a name="AssociateCurationPolicy" id="@cdk_utils/iam.context.ContextOperations.property.AssociateCurationPolicy"></a>

```typescript
public readonly AssociateCurationPolicy: string[];
```

- *Type:* string[]

IAM actions required for the AssociateCurationPolicy API call.

---

##### `CancelOntologyInduction`<sup>Required</sup> <a name="CancelOntologyInduction" id="@cdk_utils/iam.context.ContextOperations.property.CancelOntologyInduction"></a>

```typescript
public readonly CancelOntologyInduction: string[];
```

- *Type:* string[]

IAM actions required for the CancelOntologyInduction API call.

---

##### `CancelTask`<sup>Required</sup> <a name="CancelTask" id="@cdk_utils/iam.context.ContextOperations.property.CancelTask"></a>

```typescript
public readonly CancelTask: string[];
```

- *Type:* string[]

IAM actions required for the CancelTask API call.

---

##### `CreateAgentContext`<sup>Required</sup> <a name="CreateAgentContext" id="@cdk_utils/iam.context.ContextOperations.property.CreateAgentContext"></a>

```typescript
public readonly CreateAgentContext: string[];
```

- *Type:* string[]

IAM actions required for the CreateAgentContext API call.

---

##### `CreateChangeSet`<sup>Required</sup> <a name="CreateChangeSet" id="@cdk_utils/iam.context.ContextOperations.property.CreateChangeSet"></a>

```typescript
public readonly CreateChangeSet: string[];
```

- *Type:* string[]

IAM actions required for the CreateChangeSet API call.

---

##### `CreateConnection`<sup>Required</sup> <a name="CreateConnection" id="@cdk_utils/iam.context.ContextOperations.property.CreateConnection"></a>

```typescript
public readonly CreateConnection: string[];
```

- *Type:* string[]

IAM actions required for the CreateConnection API call.

---

##### `CreateCurationPolicy`<sup>Required</sup> <a name="CreateCurationPolicy" id="@cdk_utils/iam.context.ContextOperations.property.CreateCurationPolicy"></a>

```typescript
public readonly CreateCurationPolicy: string[];
```

- *Type:* string[]

IAM actions required for the CreateCurationPolicy API call.

---

##### `CreateCurationPolicyVersion`<sup>Required</sup> <a name="CreateCurationPolicyVersion" id="@cdk_utils/iam.context.ContextOperations.property.CreateCurationPolicyVersion"></a>

```typescript
public readonly CreateCurationPolicyVersion: string[];
```

- *Type:* string[]

IAM actions required for the CreateCurationPolicyVersion API call.

---

##### `CreateOntology`<sup>Required</sup> <a name="CreateOntology" id="@cdk_utils/iam.context.ContextOperations.property.CreateOntology"></a>

```typescript
public readonly CreateOntology: string[];
```

- *Type:* string[]

IAM actions required for the CreateOntology API call.

---

##### `DeleteAgentContext`<sup>Required</sup> <a name="DeleteAgentContext" id="@cdk_utils/iam.context.ContextOperations.property.DeleteAgentContext"></a>

```typescript
public readonly DeleteAgentContext: string[];
```

- *Type:* string[]

IAM actions required for the DeleteAgentContext API call.

---

##### `DeleteConnection`<sup>Required</sup> <a name="DeleteConnection" id="@cdk_utils/iam.context.ContextOperations.property.DeleteConnection"></a>

```typescript
public readonly DeleteConnection: string[];
```

- *Type:* string[]

IAM actions required for the DeleteConnection API call.

---

##### `DeleteCurationPolicy`<sup>Required</sup> <a name="DeleteCurationPolicy" id="@cdk_utils/iam.context.ContextOperations.property.DeleteCurationPolicy"></a>

```typescript
public readonly DeleteCurationPolicy: string[];
```

- *Type:* string[]

IAM actions required for the DeleteCurationPolicy API call.

---

##### `DeleteOntology`<sup>Required</sup> <a name="DeleteOntology" id="@cdk_utils/iam.context.ContextOperations.property.DeleteOntology"></a>

```typescript
public readonly DeleteOntology: string[];
```

- *Type:* string[]

IAM actions required for the DeleteOntology API call.

---

##### `DeleteOntologyInduction`<sup>Required</sup> <a name="DeleteOntologyInduction" id="@cdk_utils/iam.context.ContextOperations.property.DeleteOntologyInduction"></a>

```typescript
public readonly DeleteOntologyInduction: string[];
```

- *Type:* string[]

IAM actions required for the DeleteOntologyInduction API call.

---

##### `DeleteResourcePolicy`<sup>Required</sup> <a name="DeleteResourcePolicy" id="@cdk_utils/iam.context.ContextOperations.property.DeleteResourcePolicy"></a>

```typescript
public readonly DeleteResourcePolicy: string[];
```

- *Type:* string[]

IAM actions required for the DeleteResourcePolicy API call.

---

##### `DisassociateCurationPolicy`<sup>Required</sup> <a name="DisassociateCurationPolicy" id="@cdk_utils/iam.context.ContextOperations.property.DisassociateCurationPolicy"></a>

```typescript
public readonly DisassociateCurationPolicy: string[];
```

- *Type:* string[]

IAM actions required for the DisassociateCurationPolicy API call.

---

##### `ExecuteSql`<sup>Required</sup> <a name="ExecuteSql" id="@cdk_utils/iam.context.ContextOperations.property.ExecuteSql"></a>

```typescript
public readonly ExecuteSql: string[];
```

- *Type:* string[]

IAM actions required for the ExecuteSql API call.

---

##### `ListAgentContexts`<sup>Required</sup> <a name="ListAgentContexts" id="@cdk_utils/iam.context.ContextOperations.property.ListAgentContexts"></a>

```typescript
public readonly ListAgentContexts: string[];
```

- *Type:* string[]

IAM actions required for the ListAgentContexts API call.

---

##### `ListChangeSetOperations`<sup>Required</sup> <a name="ListChangeSetOperations" id="@cdk_utils/iam.context.ContextOperations.property.ListChangeSetOperations"></a>

```typescript
public readonly ListChangeSetOperations: string[];
```

- *Type:* string[]

IAM actions required for the ListChangeSetOperations API call.

---

##### `ListChangeSets`<sup>Required</sup> <a name="ListChangeSets" id="@cdk_utils/iam.context.ContextOperations.property.ListChangeSets"></a>

```typescript
public readonly ListChangeSets: string[];
```

- *Type:* string[]

IAM actions required for the ListChangeSets API call.

---

##### `ListConnections`<sup>Required</sup> <a name="ListConnections" id="@cdk_utils/iam.context.ContextOperations.property.ListConnections"></a>

```typescript
public readonly ListConnections: string[];
```

- *Type:* string[]

IAM actions required for the ListConnections API call.

---

##### `ListCurationPolicies`<sup>Required</sup> <a name="ListCurationPolicies" id="@cdk_utils/iam.context.ContextOperations.property.ListCurationPolicies"></a>

```typescript
public readonly ListCurationPolicies: string[];
```

- *Type:* string[]

IAM actions required for the ListCurationPolicies API call.

---

##### `ListCurationProposals`<sup>Required</sup> <a name="ListCurationProposals" id="@cdk_utils/iam.context.ContextOperations.property.ListCurationProposals"></a>

```typescript
public readonly ListCurationProposals: string[];
```

- *Type:* string[]

IAM actions required for the ListCurationProposals API call.

---

##### `ListOntologies`<sup>Required</sup> <a name="ListOntologies" id="@cdk_utils/iam.context.ContextOperations.property.ListOntologies"></a>

```typescript
public readonly ListOntologies: string[];
```

- *Type:* string[]

IAM actions required for the ListOntologies API call.

---

##### `ListOntologyInductions`<sup>Required</sup> <a name="ListOntologyInductions" id="@cdk_utils/iam.context.ContextOperations.property.ListOntologyInductions"></a>

```typescript
public readonly ListOntologyInductions: string[];
```

- *Type:* string[]

IAM actions required for the ListOntologyInductions API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.context.ContextOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `ListTasks`<sup>Required</sup> <a name="ListTasks" id="@cdk_utils/iam.context.ContextOperations.property.ListTasks"></a>

```typescript
public readonly ListTasks: string[];
```

- *Type:* string[]

IAM actions required for the ListTasks API call.

---

##### `opGetAgentContext`<sup>Required</sup> <a name="opGetAgentContext" id="@cdk_utils/iam.context.ContextOperations.property.opGetAgentContext"></a>

```typescript
public readonly opGetAgentContext: string[];
```

- *Type:* string[]

IAM actions required for the GetAgentContext API call.

---

##### `opGetChangeSet`<sup>Required</sup> <a name="opGetChangeSet" id="@cdk_utils/iam.context.ContextOperations.property.opGetChangeSet"></a>

```typescript
public readonly opGetChangeSet: string[];
```

- *Type:* string[]

IAM actions required for the GetChangeSet API call.

---

##### `opGetConnection`<sup>Required</sup> <a name="opGetConnection" id="@cdk_utils/iam.context.ContextOperations.property.opGetConnection"></a>

```typescript
public readonly opGetConnection: string[];
```

- *Type:* string[]

IAM actions required for the GetConnection API call.

---

##### `opGetCurationPolicy`<sup>Required</sup> <a name="opGetCurationPolicy" id="@cdk_utils/iam.context.ContextOperations.property.opGetCurationPolicy"></a>

```typescript
public readonly opGetCurationPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetCurationPolicy API call.

---

##### `opGetCurationProposal`<sup>Required</sup> <a name="opGetCurationProposal" id="@cdk_utils/iam.context.ContextOperations.property.opGetCurationProposal"></a>

```typescript
public readonly opGetCurationProposal: string[];
```

- *Type:* string[]

IAM actions required for the GetCurationProposal API call.

---

##### `opGetOntology`<sup>Required</sup> <a name="opGetOntology" id="@cdk_utils/iam.context.ContextOperations.property.opGetOntology"></a>

```typescript
public readonly opGetOntology: string[];
```

- *Type:* string[]

IAM actions required for the GetOntology API call.

---

##### `opGetOntologyInduction`<sup>Required</sup> <a name="opGetOntologyInduction" id="@cdk_utils/iam.context.ContextOperations.property.opGetOntologyInduction"></a>

```typescript
public readonly opGetOntologyInduction: string[];
```

- *Type:* string[]

IAM actions required for the GetOntologyInduction API call.

---

##### `opGetResourcePolicy`<sup>Required</sup> <a name="opGetResourcePolicy" id="@cdk_utils/iam.context.ContextOperations.property.opGetResourcePolicy"></a>

```typescript
public readonly opGetResourcePolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetResourcePolicy API call.

---

##### `opGetTask`<sup>Required</sup> <a name="opGetTask" id="@cdk_utils/iam.context.ContextOperations.property.opGetTask"></a>

```typescript
public readonly opGetTask: string[];
```

- *Type:* string[]

IAM actions required for the GetTask API call.

---

##### `PutResourcePolicy`<sup>Required</sup> <a name="PutResourcePolicy" id="@cdk_utils/iam.context.ContextOperations.property.PutResourcePolicy"></a>

```typescript
public readonly PutResourcePolicy: string[];
```

- *Type:* string[]

IAM actions required for the PutResourcePolicy API call.

---

##### `PutTrace`<sup>Required</sup> <a name="PutTrace" id="@cdk_utils/iam.context.ContextOperations.property.PutTrace"></a>

```typescript
public readonly PutTrace: string[];
```

- *Type:* string[]

IAM actions required for the PutTrace API call.

---

##### `RejectCurationProposal`<sup>Required</sup> <a name="RejectCurationProposal" id="@cdk_utils/iam.context.ContextOperations.property.RejectCurationProposal"></a>

```typescript
public readonly RejectCurationProposal: string[];
```

- *Type:* string[]

IAM actions required for the RejectCurationProposal API call.

---

##### `SearchAgentContext`<sup>Required</sup> <a name="SearchAgentContext" id="@cdk_utils/iam.context.ContextOperations.property.SearchAgentContext"></a>

```typescript
public readonly SearchAgentContext: string[];
```

- *Type:* string[]

IAM actions required for the SearchAgentContext API call.

---

##### `StartOntologyInduction`<sup>Required</sup> <a name="StartOntologyInduction" id="@cdk_utils/iam.context.ContextOperations.property.StartOntologyInduction"></a>

```typescript
public readonly StartOntologyInduction: string[];
```

- *Type:* string[]

IAM actions required for the StartOntologyInduction API call.

---

##### `StartTask`<sup>Required</sup> <a name="StartTask" id="@cdk_utils/iam.context.ContextOperations.property.StartTask"></a>

```typescript
public readonly StartTask: string[];
```

- *Type:* string[]

IAM actions required for the StartTask API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.context.ContextOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `TraverseAgentContext`<sup>Required</sup> <a name="TraverseAgentContext" id="@cdk_utils/iam.context.ContextOperations.property.TraverseAgentContext"></a>

```typescript
public readonly TraverseAgentContext: string[];
```

- *Type:* string[]

IAM actions required for the TraverseAgentContext API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.context.ContextOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateAgentContext`<sup>Required</sup> <a name="UpdateAgentContext" id="@cdk_utils/iam.context.ContextOperations.property.UpdateAgentContext"></a>

```typescript
public readonly UpdateAgentContext: string[];
```

- *Type:* string[]

IAM actions required for the UpdateAgentContext API call.

---

##### `UpdateChangeSet`<sup>Required</sup> <a name="UpdateChangeSet" id="@cdk_utils/iam.context.ContextOperations.property.UpdateChangeSet"></a>

```typescript
public readonly UpdateChangeSet: string[];
```

- *Type:* string[]

IAM actions required for the UpdateChangeSet API call.

---

##### `UpdateConnection`<sup>Required</sup> <a name="UpdateConnection" id="@cdk_utils/iam.context.ContextOperations.property.UpdateConnection"></a>

```typescript
public readonly UpdateConnection: string[];
```

- *Type:* string[]

IAM actions required for the UpdateConnection API call.

---

##### `UpdateCurationPolicy`<sup>Required</sup> <a name="UpdateCurationPolicy" id="@cdk_utils/iam.context.ContextOperations.property.UpdateCurationPolicy"></a>

```typescript
public readonly UpdateCurationPolicy: string[];
```

- *Type:* string[]

IAM actions required for the UpdateCurationPolicy API call.

---

### ContextResources <a name="ContextResources" id="@cdk_utils/iam.context.ContextResources"></a>

ARN builders, validators, and parsers for context resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.context.ContextResources.Initializer"></a>

```typescript
import { context } from '@cdk_utils/iam'

new context.ContextResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.context.ContextResources.agentContext">agentContext</a></code> | Builds an ARN for the agent-context resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.connection">connection</a></code> | Builds an ARN for the connection resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.curationPolicy">curationPolicy</a></code> | Builds an ARN for the curation-policy resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.evaluation">evaluation</a></code> | Builds an ARN for the evaluation resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.isValidAgentContextArn">isValidAgentContextArn</a></code> | Validates whether a string is a valid ARN for the agent-context resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.isValidConnectionArn">isValidConnectionArn</a></code> | Validates whether a string is a valid ARN for the connection resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.isValidCurationPolicyArn">isValidCurationPolicyArn</a></code> | Validates whether a string is a valid ARN for the curation-policy resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.isValidEvaluationArn">isValidEvaluationArn</a></code> | Validates whether a string is a valid ARN for the evaluation resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.isValidOntologyArn">isValidOntologyArn</a></code> | Validates whether a string is a valid ARN for the ontology resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.isValidOntologyInductionArn">isValidOntologyInductionArn</a></code> | Validates whether a string is a valid ARN for the ontology-induction resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.isValidTaskArn">isValidTaskArn</a></code> | Validates whether a string is a valid ARN for the task resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.ontology">ontology</a></code> | Builds an ARN for the ontology resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.ontologyInduction">ontologyInduction</a></code> | Builds an ARN for the ontology-induction resource. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.parseAgentContextArn">parseAgentContextArn</a></code> | Parses a agent-context ARN into its components. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.parseConnectionArn">parseConnectionArn</a></code> | Parses a connection ARN into its components. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.parseCurationPolicyArn">parseCurationPolicyArn</a></code> | Parses a curation-policy ARN into its components. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.parseEvaluationArn">parseEvaluationArn</a></code> | Parses a evaluation ARN into its components. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.parseOntologyArn">parseOntologyArn</a></code> | Parses a ontology ARN into its components. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.parseOntologyInductionArn">parseOntologyInductionArn</a></code> | Parses a ontology-induction ARN into its components. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.parseTaskArn">parseTaskArn</a></code> | Parses a task ARN into its components. |
| <code><a href="#@cdk_utils/iam.context.ContextResources.task">task</a></code> | Builds an ARN for the task resource. |

---

##### `agentContext` <a name="agentContext" id="@cdk_utils/iam.context.ContextResources.agentContext"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.agentContext(props: ContextAgentContextArnProps)
```

Builds an ARN for the agent-context resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.context.ContextResources.agentContext.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.context.ContextAgentContextArnProps">ContextAgentContextArnProps</a>

---

##### `connection` <a name="connection" id="@cdk_utils/iam.context.ContextResources.connection"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.connection(props: ContextConnectionArnProps)
```

Builds an ARN for the connection resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.context.ContextResources.connection.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.context.ContextConnectionArnProps">ContextConnectionArnProps</a>

---

##### `curationPolicy` <a name="curationPolicy" id="@cdk_utils/iam.context.ContextResources.curationPolicy"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.curationPolicy(props: ContextCurationPolicyArnProps)
```

Builds an ARN for the curation-policy resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.context.ContextResources.curationPolicy.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.context.ContextCurationPolicyArnProps">ContextCurationPolicyArnProps</a>

---

##### `evaluation` <a name="evaluation" id="@cdk_utils/iam.context.ContextResources.evaluation"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.evaluation(props: ContextEvaluationArnProps)
```

Builds an ARN for the evaluation resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.context.ContextResources.evaluation.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.context.ContextEvaluationArnProps">ContextEvaluationArnProps</a>

---

##### `isValidAgentContextArn` <a name="isValidAgentContextArn" id="@cdk_utils/iam.context.ContextResources.isValidAgentContextArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.isValidAgentContextArn(arn: string)
```

Validates whether a string is a valid ARN for the agent-context resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.isValidAgentContextArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidConnectionArn` <a name="isValidConnectionArn" id="@cdk_utils/iam.context.ContextResources.isValidConnectionArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.isValidConnectionArn(arn: string)
```

Validates whether a string is a valid ARN for the connection resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.isValidConnectionArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidCurationPolicyArn` <a name="isValidCurationPolicyArn" id="@cdk_utils/iam.context.ContextResources.isValidCurationPolicyArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.isValidCurationPolicyArn(arn: string)
```

Validates whether a string is a valid ARN for the curation-policy resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.isValidCurationPolicyArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidEvaluationArn` <a name="isValidEvaluationArn" id="@cdk_utils/iam.context.ContextResources.isValidEvaluationArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.isValidEvaluationArn(arn: string)
```

Validates whether a string is a valid ARN for the evaluation resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.isValidEvaluationArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidOntologyArn` <a name="isValidOntologyArn" id="@cdk_utils/iam.context.ContextResources.isValidOntologyArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.isValidOntologyArn(arn: string)
```

Validates whether a string is a valid ARN for the ontology resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.isValidOntologyArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidOntologyInductionArn` <a name="isValidOntologyInductionArn" id="@cdk_utils/iam.context.ContextResources.isValidOntologyInductionArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.isValidOntologyInductionArn(arn: string)
```

Validates whether a string is a valid ARN for the ontology-induction resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.isValidOntologyInductionArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidTaskArn` <a name="isValidTaskArn" id="@cdk_utils/iam.context.ContextResources.isValidTaskArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.isValidTaskArn(arn: string)
```

Validates whether a string is a valid ARN for the task resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.isValidTaskArn.parameter.arn"></a>

- *Type:* string

---

##### `ontology` <a name="ontology" id="@cdk_utils/iam.context.ContextResources.ontology"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.ontology(props: ContextOntologyArnProps)
```

Builds an ARN for the ontology resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.context.ContextResources.ontology.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.context.ContextOntologyArnProps">ContextOntologyArnProps</a>

---

##### `ontologyInduction` <a name="ontologyInduction" id="@cdk_utils/iam.context.ContextResources.ontologyInduction"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.ontologyInduction(props: ContextOntologyInductionArnProps)
```

Builds an ARN for the ontology-induction resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.context.ContextResources.ontologyInduction.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.context.ContextOntologyInductionArnProps">ContextOntologyInductionArnProps</a>

---

##### `parseAgentContextArn` <a name="parseAgentContextArn" id="@cdk_utils/iam.context.ContextResources.parseAgentContextArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.parseAgentContextArn(arn: string)
```

Parses a agent-context ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.parseAgentContextArn.parameter.arn"></a>

- *Type:* string

---

##### `parseConnectionArn` <a name="parseConnectionArn" id="@cdk_utils/iam.context.ContextResources.parseConnectionArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.parseConnectionArn(arn: string)
```

Parses a connection ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.parseConnectionArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCurationPolicyArn` <a name="parseCurationPolicyArn" id="@cdk_utils/iam.context.ContextResources.parseCurationPolicyArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.parseCurationPolicyArn(arn: string)
```

Parses a curation-policy ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.parseCurationPolicyArn.parameter.arn"></a>

- *Type:* string

---

##### `parseEvaluationArn` <a name="parseEvaluationArn" id="@cdk_utils/iam.context.ContextResources.parseEvaluationArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.parseEvaluationArn(arn: string)
```

Parses a evaluation ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.parseEvaluationArn.parameter.arn"></a>

- *Type:* string

---

##### `parseOntologyArn` <a name="parseOntologyArn" id="@cdk_utils/iam.context.ContextResources.parseOntologyArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.parseOntologyArn(arn: string)
```

Parses a ontology ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.parseOntologyArn.parameter.arn"></a>

- *Type:* string

---

##### `parseOntologyInductionArn` <a name="parseOntologyInductionArn" id="@cdk_utils/iam.context.ContextResources.parseOntologyInductionArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.parseOntologyInductionArn(arn: string)
```

Parses a ontology-induction ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.parseOntologyInductionArn.parameter.arn"></a>

- *Type:* string

---

##### `parseTaskArn` <a name="parseTaskArn" id="@cdk_utils/iam.context.ContextResources.parseTaskArn"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.parseTaskArn(arn: string)
```

Parses a task ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.context.ContextResources.parseTaskArn.parameter.arn"></a>

- *Type:* string

---

##### `task` <a name="task" id="@cdk_utils/iam.context.ContextResources.task"></a>

```typescript
import { context } from '@cdk_utils/iam'

context.ContextResources.task(props: ContextTaskArnProps)
```

Builds an ARN for the task resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.context.ContextResources.task.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.context.ContextTaskArnProps">ContextTaskArnProps</a>

---




