# `continuum` Submodule <a name="`continuum` Submodule" id="@cdk_utils/iam.continuum"></a>


## Structs <a name="Structs" id="Structs"></a>

### ContinuumCodeFindingsArnComponents <a name="ContinuumCodeFindingsArnComponents" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents"></a>

Parsed components of a code-findings ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCodeFindingsArnComponents: continuum.ContinuumCodeFindingsArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.findingId">findingId</a></code> | <code>string</code> | The FindingId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component.

---

##### `findingId`<sup>Required</sup> <a name="findingId" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.findingId"></a>

```typescript
public readonly findingId: string;
```

- *Type:* string

The FindingId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumCodeFindingsArnProps <a name="ContinuumCodeFindingsArnProps" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps"></a>

Properties for building a code-findings ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCodeFindingsArnProps: continuum.ContinuumCodeFindingsArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.findingId">findingId</a></code> | <code>string</code> | The FindingId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component of the ARN.

---

##### `findingId`<sup>Required</sup> <a name="findingId" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.findingId"></a>

```typescript
public readonly findingId: string;
```

- *Type:* string

The FindingId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumCodeIssuesArnComponents <a name="ContinuumCodeIssuesArnComponents" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents"></a>

Parsed components of a code-issues ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCodeIssuesArnComponents: continuum.ContinuumCodeIssuesArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.issueId">issueId</a></code> | <code>string</code> | The IssueId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component.

---

##### `issueId`<sup>Required</sup> <a name="issueId" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.issueId"></a>

```typescript
public readonly issueId: string;
```

- *Type:* string

The IssueId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumCodeIssuesArnProps <a name="ContinuumCodeIssuesArnProps" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps"></a>

Properties for building a code-issues ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCodeIssuesArnProps: continuum.ContinuumCodeIssuesArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.issueId">issueId</a></code> | <code>string</code> | The IssueId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component of the ARN.

---

##### `issueId`<sup>Required</sup> <a name="issueId" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.issueId"></a>

```typescript
public readonly issueId: string;
```

- *Type:* string

The IssueId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumCodeScansArnComponents <a name="ContinuumCodeScansArnComponents" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents"></a>

Parsed components of a code-scans ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCodeScansArnComponents: continuum.ContinuumCodeScansArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.scanRunId">scanRunId</a></code> | <code>string</code> | The ScanRunId component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

##### `scanRunId`<sup>Required</sup> <a name="scanRunId" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnComponents.property.scanRunId"></a>

```typescript
public readonly scanRunId: string;
```

- *Type:* string

The ScanRunId component.

---

### ContinuumCodeScansArnProps <a name="ContinuumCodeScansArnProps" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnProps"></a>

Properties for building a code-scans ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCodeScansArnProps: continuum.ContinuumCodeScansArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.scanRunId">scanRunId</a></code> | <code>string</code> | The ScanRunId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component of the ARN.

---

##### `scanRunId`<sup>Required</sup> <a name="scanRunId" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.scanRunId"></a>

```typescript
public readonly scanRunId: string;
```

- *Type:* string

The ScanRunId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCodeScansArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumCollectorsArnComponents <a name="ContinuumCollectorsArnComponents" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents"></a>

Parsed components of a collectors ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCollectorsArnComponents: continuum.ContinuumCollectorsArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.collectorId">collectorId</a></code> | <code>string</code> | The CollectorId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `collectorId`<sup>Required</sup> <a name="collectorId" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.collectorId"></a>

```typescript
public readonly collectorId: string;
```

- *Type:* string

The CollectorId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumCollectorsArnProps <a name="ContinuumCollectorsArnProps" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnProps"></a>

Properties for building a collectors ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumCollectorsArnProps: continuum.ContinuumCollectorsArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.collectorId">collectorId</a></code> | <code>string</code> | The CollectorId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `collectorId`<sup>Required</sup> <a name="collectorId" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.collectorId"></a>

```typescript
public readonly collectorId: string;
```

- *Type:* string

The CollectorId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumCollectorsArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumEnvironmentsArnComponents <a name="ContinuumEnvironmentsArnComponents" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents"></a>

Parsed components of a environments ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumEnvironmentsArnComponents: continuum.ContinuumEnvironmentsArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumEnvironmentsArnProps <a name="ContinuumEnvironmentsArnProps" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps"></a>

Properties for building a environments ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumEnvironmentsArnProps: continuum.ContinuumEnvironmentsArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.environmentId">environmentId</a></code> | <code>string</code> | The EnvironmentId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `environmentId`<sup>Required</sup> <a name="environmentId" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.environmentId"></a>

```typescript
public readonly environmentId: string;
```

- *Type:* string

The EnvironmentId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumIntegrationsArnComponents <a name="ContinuumIntegrationsArnComponents" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents"></a>

Parsed components of a integrations ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumIntegrationsArnComponents: continuum.ContinuumIntegrationsArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.integrationId">integrationId</a></code> | <code>string</code> | The IntegrationId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `integrationId`<sup>Required</sup> <a name="integrationId" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.integrationId"></a>

```typescript
public readonly integrationId: string;
```

- *Type:* string

The IntegrationId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumIntegrationsArnProps <a name="ContinuumIntegrationsArnProps" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps"></a>

Properties for building a integrations ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumIntegrationsArnProps: continuum.ContinuumIntegrationsArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.integrationId">integrationId</a></code> | <code>string</code> | The IntegrationId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `integrationId`<sup>Required</sup> <a name="integrationId" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.integrationId"></a>

```typescript
public readonly integrationId: string;
```

- *Type:* string

The IntegrationId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumPrivateConnectionsArnComponents <a name="ContinuumPrivateConnectionsArnComponents" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents"></a>

Parsed components of a private-connections ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumPrivateConnectionsArnComponents: continuum.ContinuumPrivateConnectionsArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.privateConnectionId">privateConnectionId</a></code> | <code>string</code> | The PrivateConnectionId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `privateConnectionId`<sup>Required</sup> <a name="privateConnectionId" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.privateConnectionId"></a>

```typescript
public readonly privateConnectionId: string;
```

- *Type:* string

The PrivateConnectionId component.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumPrivateConnectionsArnProps <a name="ContinuumPrivateConnectionsArnProps" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps"></a>

Properties for building a private-connections ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumPrivateConnectionsArnProps: continuum.ContinuumPrivateConnectionsArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.privateConnectionId">privateConnectionId</a></code> | <code>string</code> | The PrivateConnectionId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `privateConnectionId`<sup>Required</sup> <a name="privateConnectionId" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.privateConnectionId"></a>

```typescript
public readonly privateConnectionId: string;
```

- *Type:* string

The PrivateConnectionId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumSupplyChainManagedPolicyArnComponents <a name="ContinuumSupplyChainManagedPolicyArnComponents" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents"></a>

Parsed components of a supply-chain-managed-policy ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumSupplyChainManagedPolicyArnComponents: continuum.ContinuumSupplyChainManagedPolicyArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.managedPolicyId">managedPolicyId</a></code> | <code>string</code> | The ManagedPolicyId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `managedPolicyId`<sup>Required</sup> <a name="managedPolicyId" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.managedPolicyId"></a>

```typescript
public readonly managedPolicyId: string;
```

- *Type:* string

The ManagedPolicyId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumSupplyChainManagedPolicyArnProps <a name="ContinuumSupplyChainManagedPolicyArnProps" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps"></a>

Properties for building a supply-chain-managed-policy ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumSupplyChainManagedPolicyArnProps: continuum.ContinuumSupplyChainManagedPolicyArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.managedPolicyId">managedPolicyId</a></code> | <code>string</code> | The ManagedPolicyId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `managedPolicyId`<sup>Required</sup> <a name="managedPolicyId" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.managedPolicyId"></a>

```typescript
public readonly managedPolicyId: string;
```

- *Type:* string

The ManagedPolicyId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumSupplyChainPolicyArnComponents <a name="ContinuumSupplyChainPolicyArnComponents" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents"></a>

Parsed components of a supply-chain-policy ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumSupplyChainPolicyArnComponents: continuum.ContinuumSupplyChainPolicyArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.policyId">policyId</a></code> | <code>string</code> | The PolicyId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `policyId`<sup>Required</sup> <a name="policyId" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.policyId"></a>

```typescript
public readonly policyId: string;
```

- *Type:* string

The PolicyId component.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumSupplyChainPolicyArnProps <a name="ContinuumSupplyChainPolicyArnProps" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps"></a>

Properties for building a supply-chain-policy ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumSupplyChainPolicyArnProps: continuum.ContinuumSupplyChainPolicyArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.policyId">policyId</a></code> | <code>string</code> | The PolicyId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `policyId`<sup>Required</sup> <a name="policyId" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.policyId"></a>

```typescript
public readonly policyId: string;
```

- *Type:* string

The PolicyId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumSupplyChainPolicyExceptionArnComponents <a name="ContinuumSupplyChainPolicyExceptionArnComponents" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents"></a>

Parsed components of a supply-chain-policy-exception ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumSupplyChainPolicyExceptionArnComponents: continuum.ContinuumSupplyChainPolicyExceptionArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.policyExceptionId">policyExceptionId</a></code> | <code>string</code> | The PolicyExceptionId component. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `policyExceptionId`<sup>Required</sup> <a name="policyExceptionId" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.policyExceptionId"></a>

```typescript
public readonly policyExceptionId: string;
```

- *Type:* string

The PolicyExceptionId component.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ContinuumSupplyChainPolicyExceptionArnProps <a name="ContinuumSupplyChainPolicyExceptionArnProps" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps"></a>

Properties for building a supply-chain-policy-exception ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumSupplyChainPolicyExceptionArnProps: continuum.ContinuumSupplyChainPolicyExceptionArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.policyExceptionId">policyExceptionId</a></code> | <code>string</code> | The PolicyExceptionId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `policyExceptionId`<sup>Required</sup> <a name="policyExceptionId" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.policyExceptionId"></a>

```typescript
public readonly policyExceptionId: string;
```

- *Type:* string

The PolicyExceptionId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ContinuumTargetDomainArnComponents <a name="ContinuumTargetDomainArnComponents" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents"></a>

Parsed components of a target-domain ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumTargetDomainArnComponents: continuum.ContinuumTargetDomainArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.targetDomainId">targetDomainId</a></code> | <code>string</code> | The TargetDomainId component. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

##### `targetDomainId`<sup>Required</sup> <a name="targetDomainId" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnComponents.property.targetDomainId"></a>

```typescript
public readonly targetDomainId: string;
```

- *Type:* string

The TargetDomainId component.

---

### ContinuumTargetDomainArnProps <a name="ContinuumTargetDomainArnProps" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps"></a>

Properties for building a target-domain ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

const continuumTargetDomainArnProps: continuum.ContinuumTargetDomainArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.targetDomainId">targetDomainId</a></code> | <code>string</code> | The TargetDomainId component of the ARN. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `targetDomainId`<sup>Required</sup> <a name="targetDomainId" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.targetDomainId"></a>

```typescript
public readonly targetDomainId: string;
```

- *Type:* string

The TargetDomainId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### ContinuumActions <a name="ContinuumActions" id="@cdk_utils/iam.continuum.ContinuumActions"></a>

IAM action constants for the continuum service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.continuum.ContinuumActions.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

new continuum.ContinuumActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeFinding">actionGetCodeFinding</a></code> | <code>string</code> | [Read] continuum:GetCodeFinding. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeIssue">actionGetCodeIssue</a></code> | <code>string</code> | [Read] continuum:GetCodeIssue. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeIssueArtifact">actionGetCodeIssueArtifact</a></code> | <code>string</code> | [Read] continuum:GetCodeIssueArtifact. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeScan">actionGetCodeScan</a></code> | <code>string</code> | [Read] continuum:GetCodeScan. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCollector">actionGetCollector</a></code> | <code>string</code> | [Read] continuum:GetCollector. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCollectorDataAccessAuthorization">actionGetCollectorDataAccessAuthorization</a></code> | <code>string</code> | [Read] continuum:GetCollectorDataAccessAuthorization. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetEnvironment">actionGetEnvironment</a></code> | <code>string</code> | [Read] continuum:GetEnvironment. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetIntegration">actionGetIntegration</a></code> | <code>string</code> | [Read] continuum:GetIntegration. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetPackageDecision">actionGetPackageDecision</a></code> | <code>string</code> | [Read] continuum:GetPackageDecision. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetPentestEstimate">actionGetPentestEstimate</a></code> | <code>string</code> | [Read] continuum:GetPentestEstimate. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetPrivateConnection">actionGetPrivateConnection</a></code> | <code>string</code> | [Read] continuum:GetPrivateConnection. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetProviderRegistrationManifest">actionGetProviderRegistrationManifest</a></code> | <code>string</code> | [Read] continuum:GetProviderRegistrationManifest. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetResourcePolicy">actionGetResourcePolicy</a></code> | <code>string</code> | [Read] continuum:GetResourcePolicy. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetSupplyChainManagedPolicy">actionGetSupplyChainManagedPolicy</a></code> | <code>string</code> | [Read] continuum:GetSupplyChainManagedPolicy. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetSupplyChainPolicy">actionGetSupplyChainPolicy</a></code> | <code>string</code> | [Read] continuum:GetSupplyChainPolicy. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetSupplyChainPolicyException">actionGetSupplyChainPolicyException</a></code> | <code>string</code> | [Read] continuum:GetSupplyChainPolicyException. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.actionGetVulnerability">actionGetVulnerability</a></code> | <code>string</code> | [Read] continuum:GetVulnerability. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.AssociateCollector">AssociateCollector</a></code> | <code>string</code> | [Write] continuum:AssociateCollector. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchDeletePentests">BatchDeletePentests</a></code> | <code>string</code> | [Write] continuum:BatchDeletePentests. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestFindings">BatchGetPentestFindings</a></code> | <code>string</code> | [Read] continuum:BatchGetPentestFindings. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestJobContentMetadata">BatchGetPentestJobContentMetadata</a></code> | <code>string</code> | [Read] continuum:BatchGetPentestJobContentMetadata. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestJobs">BatchGetPentestJobs</a></code> | <code>string</code> | [Read] continuum:BatchGetPentestJobs. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestJobTasks">BatchGetPentestJobTasks</a></code> | <code>string</code> | [Read] continuum:BatchGetPentestJobTasks. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestLoginValidationRuns">BatchGetPentestLoginValidationRuns</a></code> | <code>string</code> | [Read] continuum:BatchGetPentestLoginValidationRuns. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentests">BatchGetPentests</a></code> | <code>string</code> | [Read] continuum:BatchGetPentests. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestThreatModelRuns">BatchGetPentestThreatModelRuns</a></code> | <code>string</code> | [Read] continuum:BatchGetPentestThreatModelRuns. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestThreats">BatchGetPentestThreats</a></code> | <code>string</code> | [Read] continuum:BatchGetPentestThreats. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetTargetDomains">BatchGetTargetDomains</a></code> | <code>string</code> | [Read] continuum:BatchGetTargetDomains. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateCodeFinding">CreateCodeFinding</a></code> | <code>string</code> | [Write] continuum:CreateCodeFinding. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateCodeScan">CreateCodeScan</a></code> | <code>string</code> | [Write] continuum:CreateCodeScan. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateCollector">CreateCollector</a></code> | <code>string</code> | [Write] continuum:CreateCollector. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateEnvironment">CreateEnvironment</a></code> | <code>string</code> | [Write] continuum:CreateEnvironment. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateIntegration">CreateIntegration</a></code> | <code>string</code> | [Write] continuum:CreateIntegration. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreatePackageDecision">CreatePackageDecision</a></code> | <code>string</code> | [Write] continuum:CreatePackageDecision. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreatePentest">CreatePentest</a></code> | <code>string</code> | [Write] continuum:CreatePentest. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreatePrivateConnection">CreatePrivateConnection</a></code> | <code>string</code> | [Write] continuum:CreatePrivateConnection. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateSupplyChainPolicy">CreateSupplyChainPolicy</a></code> | <code>string</code> | [Write] continuum:CreateSupplyChainPolicy. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateSupplyChainPolicyException">CreateSupplyChainPolicyException</a></code> | <code>string</code> | [Write] continuum:CreateSupplyChainPolicyException. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.CreateTargetDomain">CreateTargetDomain</a></code> | <code>string</code> | [Write] continuum:CreateTargetDomain. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DeleteCollector">DeleteCollector</a></code> | <code>string</code> | [Write] continuum:DeleteCollector. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DeleteEnvironment">DeleteEnvironment</a></code> | <code>string</code> | [Write] continuum:DeleteEnvironment. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DeleteIntegration">DeleteIntegration</a></code> | <code>string</code> | [Write] continuum:DeleteIntegration. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DeletePrivateConnection">DeletePrivateConnection</a></code> | <code>string</code> | [Write] continuum:DeletePrivateConnection. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DeleteSupplyChainPolicy">DeleteSupplyChainPolicy</a></code> | <code>string</code> | [Write] continuum:DeleteSupplyChainPolicy. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DeleteSupplyChainPolicyException">DeleteSupplyChainPolicyException</a></code> | <code>string</code> | [Write] continuum:DeleteSupplyChainPolicyException. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DeleteTargetDomain">DeleteTargetDomain</a></code> | <code>string</code> | [Write] continuum:DeleteTargetDomain. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.DisassociateCollector">DisassociateCollector</a></code> | <code>string</code> | [Write] continuum:DisassociateCollector. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListAssociatedCollectors">ListAssociatedCollectors</a></code> | <code>string</code> | [List] continuum:ListAssociatedCollectors. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListAssociatedEnvironments">ListAssociatedEnvironments</a></code> | <code>string</code> | [List] continuum:ListAssociatedEnvironments. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeFindings">ListCodeFindings</a></code> | <code>string</code> | [List] continuum:ListCodeFindings. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeIssueArtifacts">ListCodeIssueArtifacts</a></code> | <code>string</code> | [List] continuum:ListCodeIssueArtifacts. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeIssues">ListCodeIssues</a></code> | <code>string</code> | [List] continuum:ListCodeIssues. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeScans">ListCodeScans</a></code> | <code>string</code> | [List] continuum:ListCodeScans. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListCollectors">ListCollectors</a></code> | <code>string</code> | [List] continuum:ListCollectors. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListDecisionEvidence">ListDecisionEvidence</a></code> | <code>string</code> | [Read] continuum:ListDecisionEvidence. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListEnvironments">ListEnvironments</a></code> | <code>string</code> | [List] continuum:ListEnvironments. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListIntegrations">ListIntegrations</a></code> | <code>string</code> | [List] continuum:ListIntegrations. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPackageDecisions">ListPackageDecisions</a></code> | <code>string</code> | [Read] continuum:ListPackageDecisions. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestActorMessages">ListPentestActorMessages</a></code> | <code>string</code> | [List] continuum:ListPentestActorMessages. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestDiscoveredDomains">ListPentestDiscoveredDomains</a></code> | <code>string</code> | [List] continuum:ListPentestDiscoveredDomains. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestDiscoveredEndpoints">ListPentestDiscoveredEndpoints</a></code> | <code>string</code> | [List] continuum:ListPentestDiscoveredEndpoints. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestFindings">ListPentestFindings</a></code> | <code>string</code> | [List] continuum:ListPentestFindings. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestIntegratedResources">ListPentestIntegratedResources</a></code> | <code>string</code> | [List] continuum:ListPentestIntegratedResources. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestJobs">ListPentestJobs</a></code> | <code>string</code> | [List] continuum:ListPentestJobs. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestJobTasks">ListPentestJobTasks</a></code> | <code>string</code> | [List] continuum:ListPentestJobTasks. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestResourcesFromIntegration">ListPentestResourcesFromIntegration</a></code> | <code>string</code> | [List] continuum:ListPentestResourcesFromIntegration. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentests">ListPentests</a></code> | <code>string</code> | [List] continuum:ListPentests. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestThreatModelRuns">ListPentestThreatModelRuns</a></code> | <code>string</code> | [List] continuum:ListPentestThreatModelRuns. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestThreats">ListPentestThreats</a></code> | <code>string</code> | [List] continuum:ListPentestThreats. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListPrivateConnections">ListPrivateConnections</a></code> | <code>string</code> | [List] continuum:ListPrivateConnections. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListSupplyChainPolicies">ListSupplyChainPolicies</a></code> | <code>string</code> | [List] continuum:ListSupplyChainPolicies. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListSupplyChainPolicyExceptions">ListSupplyChainPolicyExceptions</a></code> | <code>string</code> | [List] continuum:ListSupplyChainPolicyExceptions. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string</code> | [Read] continuum:ListTagsForResource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ListTargetDomains">ListTargetDomains</a></code> | <code>string</code> | [List] continuum:ListTargetDomains. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.PutResourcePolicy">PutResourcePolicy</a></code> | <code>string</code> | [Write] continuum:PutResourcePolicy. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.ResumePentestJob">ResumePentestJob</a></code> | <code>string</code> | [Write] continuum:ResumePentestJob. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StartIntegrationAuthorization">StartIntegrationAuthorization</a></code> | <code>string</code> | [Write] continuum:StartIntegrationAuthorization. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestCodeRemediation">StartPentestCodeRemediation</a></code> | <code>string</code> | [Write] continuum:StartPentestCodeRemediation. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestEstimationRun">StartPentestEstimationRun</a></code> | <code>string</code> | [Write] continuum:StartPentestEstimationRun. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestJob">StartPentestJob</a></code> | <code>string</code> | [Write] continuum:StartPentestJob. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestLoginValidationRun">StartPentestLoginValidationRun</a></code> | <code>string</code> | [Write] continuum:StartPentestLoginValidationRun. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestThreatModelRun">StartPentestThreatModelRun</a></code> | <code>string</code> | [Write] continuum:StartPentestThreatModelRun. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StopPentestEstimationRun">StopPentestEstimationRun</a></code> | <code>string</code> | [Write] continuum:StopPentestEstimationRun. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StopPentestJob">StopPentestJob</a></code> | <code>string</code> | [Write] continuum:StopPentestJob. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.StopPentestThreatModelRun">StopPentestThreatModelRun</a></code> | <code>string</code> | [Write] continuum:StopPentestThreatModelRun. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.TagResource">TagResource</a></code> | <code>string</code> | [Tagging] continuum:TagResource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UntagResource">UntagResource</a></code> | <code>string</code> | [Tagging] continuum:UntagResource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdateCollector">UpdateCollector</a></code> | <code>string</code> | [Write] continuum:UpdateCollector. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdateEnvironment">UpdateEnvironment</a></code> | <code>string</code> | [Write] continuum:UpdateEnvironment. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdateIntegration">UpdateIntegration</a></code> | <code>string</code> | [Write] continuum:UpdateIntegration. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentest">UpdatePentest</a></code> | <code>string</code> | [Write] continuum:UpdatePentest. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentestDiscoveredDomains">UpdatePentestDiscoveredDomains</a></code> | <code>string</code> | [Write] continuum:UpdatePentestDiscoveredDomains. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentestFinding">UpdatePentestFinding</a></code> | <code>string</code> | [Write] continuum:UpdatePentestFinding. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentestIntegratedResources">UpdatePentestIntegratedResources</a></code> | <code>string</code> | [Write] continuum:UpdatePentestIntegratedResources. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePrivateConnectionCertificate">UpdatePrivateConnectionCertificate</a></code> | <code>string</code> | [Write] continuum:UpdatePrivateConnectionCertificate. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdateSupplyChainPolicy">UpdateSupplyChainPolicy</a></code> | <code>string</code> | [Write] continuum:UpdateSupplyChainPolicy. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdateSupplyChainPolicyException">UpdateSupplyChainPolicyException</a></code> | <code>string</code> | [Write] continuum:UpdateSupplyChainPolicyException. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.UpdateTargetDomain">UpdateTargetDomain</a></code> | <code>string</code> | [Write] continuum:UpdateTargetDomain. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumActions.property.VerifyTargetDomain">VerifyTargetDomain</a></code> | <code>string</code> | [Write] continuum:VerifyTargetDomain. |

---

##### `actionGetCodeFinding`<sup>Required</sup> <a name="actionGetCodeFinding" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeFinding"></a>

```typescript
public readonly actionGetCodeFinding: string;
```

- *Type:* string

[Read] continuum:GetCodeFinding.

---

##### `actionGetCodeIssue`<sup>Required</sup> <a name="actionGetCodeIssue" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeIssue"></a>

```typescript
public readonly actionGetCodeIssue: string;
```

- *Type:* string

[Read] continuum:GetCodeIssue.

---

##### `actionGetCodeIssueArtifact`<sup>Required</sup> <a name="actionGetCodeIssueArtifact" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeIssueArtifact"></a>

```typescript
public readonly actionGetCodeIssueArtifact: string;
```

- *Type:* string

[Read] continuum:GetCodeIssueArtifact.

---

##### `actionGetCodeScan`<sup>Required</sup> <a name="actionGetCodeScan" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCodeScan"></a>

```typescript
public readonly actionGetCodeScan: string;
```

- *Type:* string

[Read] continuum:GetCodeScan.

---

##### `actionGetCollector`<sup>Required</sup> <a name="actionGetCollector" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCollector"></a>

```typescript
public readonly actionGetCollector: string;
```

- *Type:* string

[Read] continuum:GetCollector.

---

##### `actionGetCollectorDataAccessAuthorization`<sup>Required</sup> <a name="actionGetCollectorDataAccessAuthorization" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetCollectorDataAccessAuthorization"></a>

```typescript
public readonly actionGetCollectorDataAccessAuthorization: string;
```

- *Type:* string

[Read] continuum:GetCollectorDataAccessAuthorization.

---

##### `actionGetEnvironment`<sup>Required</sup> <a name="actionGetEnvironment" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetEnvironment"></a>

```typescript
public readonly actionGetEnvironment: string;
```

- *Type:* string

[Read] continuum:GetEnvironment.

---

##### `actionGetIntegration`<sup>Required</sup> <a name="actionGetIntegration" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetIntegration"></a>

```typescript
public readonly actionGetIntegration: string;
```

- *Type:* string

[Read] continuum:GetIntegration.

---

##### `actionGetPackageDecision`<sup>Required</sup> <a name="actionGetPackageDecision" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetPackageDecision"></a>

```typescript
public readonly actionGetPackageDecision: string;
```

- *Type:* string

[Read] continuum:GetPackageDecision.

---

##### `actionGetPentestEstimate`<sup>Required</sup> <a name="actionGetPentestEstimate" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetPentestEstimate"></a>

```typescript
public readonly actionGetPentestEstimate: string;
```

- *Type:* string

[Read] continuum:GetPentestEstimate.

---

##### `actionGetPrivateConnection`<sup>Required</sup> <a name="actionGetPrivateConnection" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetPrivateConnection"></a>

```typescript
public readonly actionGetPrivateConnection: string;
```

- *Type:* string

[Read] continuum:GetPrivateConnection.

---

##### `actionGetProviderRegistrationManifest`<sup>Required</sup> <a name="actionGetProviderRegistrationManifest" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetProviderRegistrationManifest"></a>

```typescript
public readonly actionGetProviderRegistrationManifest: string;
```

- *Type:* string

[Read] continuum:GetProviderRegistrationManifest.

---

##### `actionGetResourcePolicy`<sup>Required</sup> <a name="actionGetResourcePolicy" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetResourcePolicy"></a>

```typescript
public readonly actionGetResourcePolicy: string;
```

- *Type:* string

[Read] continuum:GetResourcePolicy.

---

##### `actionGetSupplyChainManagedPolicy`<sup>Required</sup> <a name="actionGetSupplyChainManagedPolicy" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetSupplyChainManagedPolicy"></a>

```typescript
public readonly actionGetSupplyChainManagedPolicy: string;
```

- *Type:* string

[Read] continuum:GetSupplyChainManagedPolicy.

---

##### `actionGetSupplyChainPolicy`<sup>Required</sup> <a name="actionGetSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetSupplyChainPolicy"></a>

```typescript
public readonly actionGetSupplyChainPolicy: string;
```

- *Type:* string

[Read] continuum:GetSupplyChainPolicy.

---

##### `actionGetSupplyChainPolicyException`<sup>Required</sup> <a name="actionGetSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetSupplyChainPolicyException"></a>

```typescript
public readonly actionGetSupplyChainPolicyException: string;
```

- *Type:* string

[Read] continuum:GetSupplyChainPolicyException.

---

##### `actionGetVulnerability`<sup>Required</sup> <a name="actionGetVulnerability" id="@cdk_utils/iam.continuum.ContinuumActions.property.actionGetVulnerability"></a>

```typescript
public readonly actionGetVulnerability: string;
```

- *Type:* string

[Read] continuum:GetVulnerability.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.continuum.ContinuumActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.continuum.ContinuumActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.continuum.ContinuumActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.continuum.ContinuumActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.continuum.ContinuumActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `AssociateCollector`<sup>Required</sup> <a name="AssociateCollector" id="@cdk_utils/iam.continuum.ContinuumActions.property.AssociateCollector"></a>

```typescript
public readonly AssociateCollector: string;
```

- *Type:* string

[Write] continuum:AssociateCollector.

---

##### `BatchDeletePentests`<sup>Required</sup> <a name="BatchDeletePentests" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchDeletePentests"></a>

```typescript
public readonly BatchDeletePentests: string;
```

- *Type:* string

[Write] continuum:BatchDeletePentests.

---

##### `BatchGetPentestFindings`<sup>Required</sup> <a name="BatchGetPentestFindings" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestFindings"></a>

```typescript
public readonly BatchGetPentestFindings: string;
```

- *Type:* string

[Read] continuum:BatchGetPentestFindings.

---

##### `BatchGetPentestJobContentMetadata`<sup>Required</sup> <a name="BatchGetPentestJobContentMetadata" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestJobContentMetadata"></a>

```typescript
public readonly BatchGetPentestJobContentMetadata: string;
```

- *Type:* string

[Read] continuum:BatchGetPentestJobContentMetadata.

---

##### `BatchGetPentestJobs`<sup>Required</sup> <a name="BatchGetPentestJobs" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestJobs"></a>

```typescript
public readonly BatchGetPentestJobs: string;
```

- *Type:* string

[Read] continuum:BatchGetPentestJobs.

---

##### `BatchGetPentestJobTasks`<sup>Required</sup> <a name="BatchGetPentestJobTasks" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestJobTasks"></a>

```typescript
public readonly BatchGetPentestJobTasks: string;
```

- *Type:* string

[Read] continuum:BatchGetPentestJobTasks.

---

##### `BatchGetPentestLoginValidationRuns`<sup>Required</sup> <a name="BatchGetPentestLoginValidationRuns" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestLoginValidationRuns"></a>

```typescript
public readonly BatchGetPentestLoginValidationRuns: string;
```

- *Type:* string

[Read] continuum:BatchGetPentestLoginValidationRuns.

---

##### `BatchGetPentests`<sup>Required</sup> <a name="BatchGetPentests" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentests"></a>

```typescript
public readonly BatchGetPentests: string;
```

- *Type:* string

[Read] continuum:BatchGetPentests.

---

##### `BatchGetPentestThreatModelRuns`<sup>Required</sup> <a name="BatchGetPentestThreatModelRuns" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestThreatModelRuns"></a>

```typescript
public readonly BatchGetPentestThreatModelRuns: string;
```

- *Type:* string

[Read] continuum:BatchGetPentestThreatModelRuns.

---

##### `BatchGetPentestThreats`<sup>Required</sup> <a name="BatchGetPentestThreats" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetPentestThreats"></a>

```typescript
public readonly BatchGetPentestThreats: string;
```

- *Type:* string

[Read] continuum:BatchGetPentestThreats.

---

##### `BatchGetTargetDomains`<sup>Required</sup> <a name="BatchGetTargetDomains" id="@cdk_utils/iam.continuum.ContinuumActions.property.BatchGetTargetDomains"></a>

```typescript
public readonly BatchGetTargetDomains: string;
```

- *Type:* string

[Read] continuum:BatchGetTargetDomains.

---

##### `CreateCodeFinding`<sup>Required</sup> <a name="CreateCodeFinding" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateCodeFinding"></a>

```typescript
public readonly CreateCodeFinding: string;
```

- *Type:* string

[Write] continuum:CreateCodeFinding.

---

##### `CreateCodeScan`<sup>Required</sup> <a name="CreateCodeScan" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateCodeScan"></a>

```typescript
public readonly CreateCodeScan: string;
```

- *Type:* string

[Write] continuum:CreateCodeScan.

---

##### `CreateCollector`<sup>Required</sup> <a name="CreateCollector" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateCollector"></a>

```typescript
public readonly CreateCollector: string;
```

- *Type:* string

[Write] continuum:CreateCollector.

---

##### `CreateEnvironment`<sup>Required</sup> <a name="CreateEnvironment" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateEnvironment"></a>

```typescript
public readonly CreateEnvironment: string;
```

- *Type:* string

[Write] continuum:CreateEnvironment.

---

##### `CreateIntegration`<sup>Required</sup> <a name="CreateIntegration" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateIntegration"></a>

```typescript
public readonly CreateIntegration: string;
```

- *Type:* string

[Write] continuum:CreateIntegration.

---

##### `CreatePackageDecision`<sup>Required</sup> <a name="CreatePackageDecision" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreatePackageDecision"></a>

```typescript
public readonly CreatePackageDecision: string;
```

- *Type:* string

[Write] continuum:CreatePackageDecision.

---

##### `CreatePentest`<sup>Required</sup> <a name="CreatePentest" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreatePentest"></a>

```typescript
public readonly CreatePentest: string;
```

- *Type:* string

[Write] continuum:CreatePentest.

---

##### `CreatePrivateConnection`<sup>Required</sup> <a name="CreatePrivateConnection" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreatePrivateConnection"></a>

```typescript
public readonly CreatePrivateConnection: string;
```

- *Type:* string

[Write] continuum:CreatePrivateConnection.

---

##### `CreateSupplyChainPolicy`<sup>Required</sup> <a name="CreateSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateSupplyChainPolicy"></a>

```typescript
public readonly CreateSupplyChainPolicy: string;
```

- *Type:* string

[Write] continuum:CreateSupplyChainPolicy.

---

##### `CreateSupplyChainPolicyException`<sup>Required</sup> <a name="CreateSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateSupplyChainPolicyException"></a>

```typescript
public readonly CreateSupplyChainPolicyException: string;
```

- *Type:* string

[Write] continuum:CreateSupplyChainPolicyException.

---

##### `CreateTargetDomain`<sup>Required</sup> <a name="CreateTargetDomain" id="@cdk_utils/iam.continuum.ContinuumActions.property.CreateTargetDomain"></a>

```typescript
public readonly CreateTargetDomain: string;
```

- *Type:* string

[Write] continuum:CreateTargetDomain.

---

##### `DeleteCollector`<sup>Required</sup> <a name="DeleteCollector" id="@cdk_utils/iam.continuum.ContinuumActions.property.DeleteCollector"></a>

```typescript
public readonly DeleteCollector: string;
```

- *Type:* string

[Write] continuum:DeleteCollector.

---

##### `DeleteEnvironment`<sup>Required</sup> <a name="DeleteEnvironment" id="@cdk_utils/iam.continuum.ContinuumActions.property.DeleteEnvironment"></a>

```typescript
public readonly DeleteEnvironment: string;
```

- *Type:* string

[Write] continuum:DeleteEnvironment.

---

##### `DeleteIntegration`<sup>Required</sup> <a name="DeleteIntegration" id="@cdk_utils/iam.continuum.ContinuumActions.property.DeleteIntegration"></a>

```typescript
public readonly DeleteIntegration: string;
```

- *Type:* string

[Write] continuum:DeleteIntegration.

---

##### `DeletePrivateConnection`<sup>Required</sup> <a name="DeletePrivateConnection" id="@cdk_utils/iam.continuum.ContinuumActions.property.DeletePrivateConnection"></a>

```typescript
public readonly DeletePrivateConnection: string;
```

- *Type:* string

[Write] continuum:DeletePrivateConnection.

---

##### `DeleteSupplyChainPolicy`<sup>Required</sup> <a name="DeleteSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumActions.property.DeleteSupplyChainPolicy"></a>

```typescript
public readonly DeleteSupplyChainPolicy: string;
```

- *Type:* string

[Write] continuum:DeleteSupplyChainPolicy.

---

##### `DeleteSupplyChainPolicyException`<sup>Required</sup> <a name="DeleteSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumActions.property.DeleteSupplyChainPolicyException"></a>

```typescript
public readonly DeleteSupplyChainPolicyException: string;
```

- *Type:* string

[Write] continuum:DeleteSupplyChainPolicyException.

---

##### `DeleteTargetDomain`<sup>Required</sup> <a name="DeleteTargetDomain" id="@cdk_utils/iam.continuum.ContinuumActions.property.DeleteTargetDomain"></a>

```typescript
public readonly DeleteTargetDomain: string;
```

- *Type:* string

[Write] continuum:DeleteTargetDomain.

---

##### `DisassociateCollector`<sup>Required</sup> <a name="DisassociateCollector" id="@cdk_utils/iam.continuum.ContinuumActions.property.DisassociateCollector"></a>

```typescript
public readonly DisassociateCollector: string;
```

- *Type:* string

[Write] continuum:DisassociateCollector.

---

##### `ListAssociatedCollectors`<sup>Required</sup> <a name="ListAssociatedCollectors" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListAssociatedCollectors"></a>

```typescript
public readonly ListAssociatedCollectors: string;
```

- *Type:* string

[List] continuum:ListAssociatedCollectors.

---

##### `ListAssociatedEnvironments`<sup>Required</sup> <a name="ListAssociatedEnvironments" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListAssociatedEnvironments"></a>

```typescript
public readonly ListAssociatedEnvironments: string;
```

- *Type:* string

[List] continuum:ListAssociatedEnvironments.

---

##### `ListCodeFindings`<sup>Required</sup> <a name="ListCodeFindings" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeFindings"></a>

```typescript
public readonly ListCodeFindings: string;
```

- *Type:* string

[List] continuum:ListCodeFindings.

---

##### `ListCodeIssueArtifacts`<sup>Required</sup> <a name="ListCodeIssueArtifacts" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeIssueArtifacts"></a>

```typescript
public readonly ListCodeIssueArtifacts: string;
```

- *Type:* string

[List] continuum:ListCodeIssueArtifacts.

---

##### `ListCodeIssues`<sup>Required</sup> <a name="ListCodeIssues" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeIssues"></a>

```typescript
public readonly ListCodeIssues: string;
```

- *Type:* string

[List] continuum:ListCodeIssues.

---

##### `ListCodeScans`<sup>Required</sup> <a name="ListCodeScans" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListCodeScans"></a>

```typescript
public readonly ListCodeScans: string;
```

- *Type:* string

[List] continuum:ListCodeScans.

---

##### `ListCollectors`<sup>Required</sup> <a name="ListCollectors" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListCollectors"></a>

```typescript
public readonly ListCollectors: string;
```

- *Type:* string

[List] continuum:ListCollectors.

---

##### `ListDecisionEvidence`<sup>Required</sup> <a name="ListDecisionEvidence" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListDecisionEvidence"></a>

```typescript
public readonly ListDecisionEvidence: string;
```

- *Type:* string

[Read] continuum:ListDecisionEvidence.

---

##### `ListEnvironments`<sup>Required</sup> <a name="ListEnvironments" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListEnvironments"></a>

```typescript
public readonly ListEnvironments: string;
```

- *Type:* string

[List] continuum:ListEnvironments.

---

##### `ListIntegrations`<sup>Required</sup> <a name="ListIntegrations" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListIntegrations"></a>

```typescript
public readonly ListIntegrations: string;
```

- *Type:* string

[List] continuum:ListIntegrations.

---

##### `ListPackageDecisions`<sup>Required</sup> <a name="ListPackageDecisions" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPackageDecisions"></a>

```typescript
public readonly ListPackageDecisions: string;
```

- *Type:* string

[Read] continuum:ListPackageDecisions.

---

##### `ListPentestActorMessages`<sup>Required</sup> <a name="ListPentestActorMessages" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestActorMessages"></a>

```typescript
public readonly ListPentestActorMessages: string;
```

- *Type:* string

[List] continuum:ListPentestActorMessages.

---

##### `ListPentestDiscoveredDomains`<sup>Required</sup> <a name="ListPentestDiscoveredDomains" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestDiscoveredDomains"></a>

```typescript
public readonly ListPentestDiscoveredDomains: string;
```

- *Type:* string

[List] continuum:ListPentestDiscoveredDomains.

---

##### `ListPentestDiscoveredEndpoints`<sup>Required</sup> <a name="ListPentestDiscoveredEndpoints" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestDiscoveredEndpoints"></a>

```typescript
public readonly ListPentestDiscoveredEndpoints: string;
```

- *Type:* string

[List] continuum:ListPentestDiscoveredEndpoints.

---

##### `ListPentestFindings`<sup>Required</sup> <a name="ListPentestFindings" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestFindings"></a>

```typescript
public readonly ListPentestFindings: string;
```

- *Type:* string

[List] continuum:ListPentestFindings.

---

##### `ListPentestIntegratedResources`<sup>Required</sup> <a name="ListPentestIntegratedResources" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestIntegratedResources"></a>

```typescript
public readonly ListPentestIntegratedResources: string;
```

- *Type:* string

[List] continuum:ListPentestIntegratedResources.

---

##### `ListPentestJobs`<sup>Required</sup> <a name="ListPentestJobs" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestJobs"></a>

```typescript
public readonly ListPentestJobs: string;
```

- *Type:* string

[List] continuum:ListPentestJobs.

---

##### `ListPentestJobTasks`<sup>Required</sup> <a name="ListPentestJobTasks" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestJobTasks"></a>

```typescript
public readonly ListPentestJobTasks: string;
```

- *Type:* string

[List] continuum:ListPentestJobTasks.

---

##### `ListPentestResourcesFromIntegration`<sup>Required</sup> <a name="ListPentestResourcesFromIntegration" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestResourcesFromIntegration"></a>

```typescript
public readonly ListPentestResourcesFromIntegration: string;
```

- *Type:* string

[List] continuum:ListPentestResourcesFromIntegration.

---

##### `ListPentests`<sup>Required</sup> <a name="ListPentests" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentests"></a>

```typescript
public readonly ListPentests: string;
```

- *Type:* string

[List] continuum:ListPentests.

---

##### `ListPentestThreatModelRuns`<sup>Required</sup> <a name="ListPentestThreatModelRuns" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestThreatModelRuns"></a>

```typescript
public readonly ListPentestThreatModelRuns: string;
```

- *Type:* string

[List] continuum:ListPentestThreatModelRuns.

---

##### `ListPentestThreats`<sup>Required</sup> <a name="ListPentestThreats" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPentestThreats"></a>

```typescript
public readonly ListPentestThreats: string;
```

- *Type:* string

[List] continuum:ListPentestThreats.

---

##### `ListPrivateConnections`<sup>Required</sup> <a name="ListPrivateConnections" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListPrivateConnections"></a>

```typescript
public readonly ListPrivateConnections: string;
```

- *Type:* string

[List] continuum:ListPrivateConnections.

---

##### `ListSupplyChainPolicies`<sup>Required</sup> <a name="ListSupplyChainPolicies" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListSupplyChainPolicies"></a>

```typescript
public readonly ListSupplyChainPolicies: string;
```

- *Type:* string

[List] continuum:ListSupplyChainPolicies.

---

##### `ListSupplyChainPolicyExceptions`<sup>Required</sup> <a name="ListSupplyChainPolicyExceptions" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListSupplyChainPolicyExceptions"></a>

```typescript
public readonly ListSupplyChainPolicyExceptions: string;
```

- *Type:* string

[List] continuum:ListSupplyChainPolicyExceptions.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string;
```

- *Type:* string

[Read] continuum:ListTagsForResource.

---

##### `ListTargetDomains`<sup>Required</sup> <a name="ListTargetDomains" id="@cdk_utils/iam.continuum.ContinuumActions.property.ListTargetDomains"></a>

```typescript
public readonly ListTargetDomains: string;
```

- *Type:* string

[List] continuum:ListTargetDomains.

---

##### `PutResourcePolicy`<sup>Required</sup> <a name="PutResourcePolicy" id="@cdk_utils/iam.continuum.ContinuumActions.property.PutResourcePolicy"></a>

```typescript
public readonly PutResourcePolicy: string;
```

- *Type:* string

[Write] continuum:PutResourcePolicy.

---

##### `ResumePentestJob`<sup>Required</sup> <a name="ResumePentestJob" id="@cdk_utils/iam.continuum.ContinuumActions.property.ResumePentestJob"></a>

```typescript
public readonly ResumePentestJob: string;
```

- *Type:* string

[Write] continuum:ResumePentestJob.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.continuum.ContinuumActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

##### `StartIntegrationAuthorization`<sup>Required</sup> <a name="StartIntegrationAuthorization" id="@cdk_utils/iam.continuum.ContinuumActions.property.StartIntegrationAuthorization"></a>

```typescript
public readonly StartIntegrationAuthorization: string;
```

- *Type:* string

[Write] continuum:StartIntegrationAuthorization.

---

##### `StartPentestCodeRemediation`<sup>Required</sup> <a name="StartPentestCodeRemediation" id="@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestCodeRemediation"></a>

```typescript
public readonly StartPentestCodeRemediation: string;
```

- *Type:* string

[Write] continuum:StartPentestCodeRemediation.

---

##### `StartPentestEstimationRun`<sup>Required</sup> <a name="StartPentestEstimationRun" id="@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestEstimationRun"></a>

```typescript
public readonly StartPentestEstimationRun: string;
```

- *Type:* string

[Write] continuum:StartPentestEstimationRun.

---

##### `StartPentestJob`<sup>Required</sup> <a name="StartPentestJob" id="@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestJob"></a>

```typescript
public readonly StartPentestJob: string;
```

- *Type:* string

[Write] continuum:StartPentestJob.

---

##### `StartPentestLoginValidationRun`<sup>Required</sup> <a name="StartPentestLoginValidationRun" id="@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestLoginValidationRun"></a>

```typescript
public readonly StartPentestLoginValidationRun: string;
```

- *Type:* string

[Write] continuum:StartPentestLoginValidationRun.

---

##### `StartPentestThreatModelRun`<sup>Required</sup> <a name="StartPentestThreatModelRun" id="@cdk_utils/iam.continuum.ContinuumActions.property.StartPentestThreatModelRun"></a>

```typescript
public readonly StartPentestThreatModelRun: string;
```

- *Type:* string

[Write] continuum:StartPentestThreatModelRun.

---

##### `StopPentestEstimationRun`<sup>Required</sup> <a name="StopPentestEstimationRun" id="@cdk_utils/iam.continuum.ContinuumActions.property.StopPentestEstimationRun"></a>

```typescript
public readonly StopPentestEstimationRun: string;
```

- *Type:* string

[Write] continuum:StopPentestEstimationRun.

---

##### `StopPentestJob`<sup>Required</sup> <a name="StopPentestJob" id="@cdk_utils/iam.continuum.ContinuumActions.property.StopPentestJob"></a>

```typescript
public readonly StopPentestJob: string;
```

- *Type:* string

[Write] continuum:StopPentestJob.

---

##### `StopPentestThreatModelRun`<sup>Required</sup> <a name="StopPentestThreatModelRun" id="@cdk_utils/iam.continuum.ContinuumActions.property.StopPentestThreatModelRun"></a>

```typescript
public readonly StopPentestThreatModelRun: string;
```

- *Type:* string

[Write] continuum:StopPentestThreatModelRun.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.continuum.ContinuumActions.property.TagResource"></a>

```typescript
public readonly TagResource: string;
```

- *Type:* string

[Tagging] continuum:TagResource.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.continuum.ContinuumActions.property.UntagResource"></a>

```typescript
public readonly UntagResource: string;
```

- *Type:* string

[Tagging] continuum:UntagResource.

---

##### `UpdateCollector`<sup>Required</sup> <a name="UpdateCollector" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdateCollector"></a>

```typescript
public readonly UpdateCollector: string;
```

- *Type:* string

[Write] continuum:UpdateCollector.

---

##### `UpdateEnvironment`<sup>Required</sup> <a name="UpdateEnvironment" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdateEnvironment"></a>

```typescript
public readonly UpdateEnvironment: string;
```

- *Type:* string

[Write] continuum:UpdateEnvironment.

---

##### `UpdateIntegration`<sup>Required</sup> <a name="UpdateIntegration" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdateIntegration"></a>

```typescript
public readonly UpdateIntegration: string;
```

- *Type:* string

[Write] continuum:UpdateIntegration.

---

##### `UpdatePentest`<sup>Required</sup> <a name="UpdatePentest" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentest"></a>

```typescript
public readonly UpdatePentest: string;
```

- *Type:* string

[Write] continuum:UpdatePentest.

---

##### `UpdatePentestDiscoveredDomains`<sup>Required</sup> <a name="UpdatePentestDiscoveredDomains" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentestDiscoveredDomains"></a>

```typescript
public readonly UpdatePentestDiscoveredDomains: string;
```

- *Type:* string

[Write] continuum:UpdatePentestDiscoveredDomains.

---

##### `UpdatePentestFinding`<sup>Required</sup> <a name="UpdatePentestFinding" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentestFinding"></a>

```typescript
public readonly UpdatePentestFinding: string;
```

- *Type:* string

[Write] continuum:UpdatePentestFinding.

---

##### `UpdatePentestIntegratedResources`<sup>Required</sup> <a name="UpdatePentestIntegratedResources" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePentestIntegratedResources"></a>

```typescript
public readonly UpdatePentestIntegratedResources: string;
```

- *Type:* string

[Write] continuum:UpdatePentestIntegratedResources.

---

##### `UpdatePrivateConnectionCertificate`<sup>Required</sup> <a name="UpdatePrivateConnectionCertificate" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdatePrivateConnectionCertificate"></a>

```typescript
public readonly UpdatePrivateConnectionCertificate: string;
```

- *Type:* string

[Write] continuum:UpdatePrivateConnectionCertificate.

---

##### `UpdateSupplyChainPolicy`<sup>Required</sup> <a name="UpdateSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdateSupplyChainPolicy"></a>

```typescript
public readonly UpdateSupplyChainPolicy: string;
```

- *Type:* string

[Write] continuum:UpdateSupplyChainPolicy.

---

##### `UpdateSupplyChainPolicyException`<sup>Required</sup> <a name="UpdateSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdateSupplyChainPolicyException"></a>

```typescript
public readonly UpdateSupplyChainPolicyException: string;
```

- *Type:* string

[Write] continuum:UpdateSupplyChainPolicyException.

---

##### `UpdateTargetDomain`<sup>Required</sup> <a name="UpdateTargetDomain" id="@cdk_utils/iam.continuum.ContinuumActions.property.UpdateTargetDomain"></a>

```typescript
public readonly UpdateTargetDomain: string;
```

- *Type:* string

[Write] continuum:UpdateTargetDomain.

---

##### `VerifyTargetDomain`<sup>Required</sup> <a name="VerifyTargetDomain" id="@cdk_utils/iam.continuum.ContinuumActions.property.VerifyTargetDomain"></a>

```typescript
public readonly VerifyTargetDomain: string;
```

- *Type:* string

[Write] continuum:VerifyTargetDomain.

---

### ContinuumConditions <a name="ContinuumConditions" id="@cdk_utils/iam.continuum.ContinuumConditions"></a>

Condition key constants and builders for continuum.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.continuum.ContinuumConditions.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

new continuum.ContinuumConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.collectorARN">collectorARN</a></code> | Generates a condition block for `continuum:CollectorArn`. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.environmentARN">environmentARN</a></code> | Generates a condition block for `continuum:EnvironmentArn`. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.repositoryName">repositoryName</a></code> | Generates a condition block for `continuum:RepositoryName`. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.requestTag">requestTag</a></code> | Generates a condition block for `aws:RequestTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.s3BucketName">s3BucketName</a></code> | Generates a condition block for `continuum:S3BucketName`. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.tagKeys">tagKeys</a></code> | Generates a condition block for `aws:TagKeys`. |

---

##### `collectorARN` <a name="collectorARN" id="@cdk_utils/iam.continuum.ContinuumConditions.collectorARN"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumConditions.collectorARN(values: string[])
```

Generates a condition block for `continuum:CollectorArn`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.continuum.ContinuumConditions.collectorARN.parameter.values"></a>

- *Type:* string[]

---

##### `environmentARN` <a name="environmentARN" id="@cdk_utils/iam.continuum.ContinuumConditions.environmentARN"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumConditions.environmentARN(value: string)
```

Generates a condition block for `continuum:EnvironmentArn`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.continuum.ContinuumConditions.environmentARN.parameter.value"></a>

- *Type:* string

---

##### `repositoryName` <a name="repositoryName" id="@cdk_utils/iam.continuum.ContinuumConditions.repositoryName"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumConditions.repositoryName(values: string[])
```

Generates a condition block for `continuum:RepositoryName`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.continuum.ContinuumConditions.repositoryName.parameter.values"></a>

- *Type:* string[]

---

##### `requestTag` <a name="requestTag" id="@cdk_utils/iam.continuum.ContinuumConditions.requestTag"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumConditions.requestTag(value: string)
```

Generates a condition block for `aws:RequestTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.continuum.ContinuumConditions.requestTag.parameter.value"></a>

- *Type:* string

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.continuum.ContinuumConditions.resourceTag"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.continuum.ContinuumConditions.resourceTag.parameter.value"></a>

- *Type:* string

---

##### `s3BucketName` <a name="s3BucketName" id="@cdk_utils/iam.continuum.ContinuumConditions.s3BucketName"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumConditions.s3BucketName(value: string)
```

Generates a condition block for `continuum:S3BucketName`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.continuum.ContinuumConditions.s3BucketName.parameter.value"></a>

- *Type:* string

---

##### `tagKeys` <a name="tagKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.tagKeys"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumConditions.tagKeys(values: string[])
```

Generates a condition block for `aws:TagKeys`.

###### `values`<sup>Required</sup> <a name="values" id="@cdk_utils/iam.continuum.ContinuumConditions.tagKeys.parameter.values"></a>

- *Type:* string[]

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.actionGetCollectorDataAccessAuthorizationConditionKeys">actionGetCollectorDataAccessAuthorizationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the GetCollectorDataAccessAuthorization action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.AssociateCollectorConditionKeys">AssociateCollectorConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the AssociateCollector action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.AWS_REQUEST_TAG">AWS_REQUEST_TAG</a></code> | <code>string</code> | Condition key: aws:RequestTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.AWS_TAG_KEYS">AWS_TAG_KEYS</a></code> | <code>string</code> | Condition key: aws:TagKeys (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.COLLECTOR_ARN">COLLECTOR_ARN</a></code> | <code>string</code> | Condition key: continuum:CollectorArn (ArrayOfARN). |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.CreateCollectorConditionKeys">CreateCollectorConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateCollector action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.CreateEnvironmentConditionKeys">CreateEnvironmentConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateEnvironment action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.CreateIntegrationConditionKeys">CreateIntegrationConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateIntegration action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.CreatePrivateConnectionConditionKeys">CreatePrivateConnectionConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreatePrivateConnection action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.CreateSupplyChainPolicyConditionKeys">CreateSupplyChainPolicyConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateSupplyChainPolicy action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.CreateSupplyChainPolicyExceptionConditionKeys">CreateSupplyChainPolicyExceptionConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateSupplyChainPolicyException action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.CreateTargetDomainConditionKeys">CreateTargetDomainConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the CreateTargetDomain action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.DisassociateCollectorConditionKeys">DisassociateCollectorConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the DisassociateCollector action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.ENVIRONMENT_ARN">ENVIRONMENT_ARN</a></code> | <code>string</code> | Condition key: continuum:EnvironmentArn (ARN). |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.REPOSITORY_NAME">REPOSITORY_NAME</a></code> | <code>string</code> | Condition key: continuum:RepositoryName (ArrayOfString). |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.S3_BUCKET_NAME">S3_BUCKET_NAME</a></code> | <code>string</code> | Condition key: continuum:S3BucketName (String). |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.TagResourceConditionKeys">TagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the TagResource action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.UntagResourceConditionKeys">UntagResourceConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UntagResource action. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumConditions.property.UpdateEnvironmentConditionKeys">UpdateEnvironmentConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the UpdateEnvironment action. |

---

##### `actionGetCollectorDataAccessAuthorizationConditionKeys`<sup>Required</sup> <a name="actionGetCollectorDataAccessAuthorizationConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.actionGetCollectorDataAccessAuthorizationConditionKeys"></a>

```typescript
public readonly actionGetCollectorDataAccessAuthorizationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the GetCollectorDataAccessAuthorization action.

---

##### `AssociateCollectorConditionKeys`<sup>Required</sup> <a name="AssociateCollectorConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.AssociateCollectorConditionKeys"></a>

```typescript
public readonly AssociateCollectorConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the AssociateCollector action.

---

##### `AWS_REQUEST_TAG`<sup>Required</sup> <a name="AWS_REQUEST_TAG" id="@cdk_utils/iam.continuum.ContinuumConditions.property.AWS_REQUEST_TAG"></a>

```typescript
public readonly AWS_REQUEST_TAG: string;
```

- *Type:* string

Condition key: aws:RequestTag/${TagKey} (String).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.continuum.ContinuumConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `AWS_TAG_KEYS`<sup>Required</sup> <a name="AWS_TAG_KEYS" id="@cdk_utils/iam.continuum.ContinuumConditions.property.AWS_TAG_KEYS"></a>

```typescript
public readonly AWS_TAG_KEYS: string;
```

- *Type:* string

Condition key: aws:TagKeys (ArrayOfString).

---

##### `COLLECTOR_ARN`<sup>Required</sup> <a name="COLLECTOR_ARN" id="@cdk_utils/iam.continuum.ContinuumConditions.property.COLLECTOR_ARN"></a>

```typescript
public readonly COLLECTOR_ARN: string;
```

- *Type:* string

Condition key: continuum:CollectorArn (ArrayOfARN).

---

##### `CreateCollectorConditionKeys`<sup>Required</sup> <a name="CreateCollectorConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.CreateCollectorConditionKeys"></a>

```typescript
public readonly CreateCollectorConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateCollector action.

---

##### `CreateEnvironmentConditionKeys`<sup>Required</sup> <a name="CreateEnvironmentConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.CreateEnvironmentConditionKeys"></a>

```typescript
public readonly CreateEnvironmentConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateEnvironment action.

---

##### `CreateIntegrationConditionKeys`<sup>Required</sup> <a name="CreateIntegrationConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.CreateIntegrationConditionKeys"></a>

```typescript
public readonly CreateIntegrationConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateIntegration action.

---

##### `CreatePrivateConnectionConditionKeys`<sup>Required</sup> <a name="CreatePrivateConnectionConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.CreatePrivateConnectionConditionKeys"></a>

```typescript
public readonly CreatePrivateConnectionConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreatePrivateConnection action.

---

##### `CreateSupplyChainPolicyConditionKeys`<sup>Required</sup> <a name="CreateSupplyChainPolicyConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.CreateSupplyChainPolicyConditionKeys"></a>

```typescript
public readonly CreateSupplyChainPolicyConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateSupplyChainPolicy action.

---

##### `CreateSupplyChainPolicyExceptionConditionKeys`<sup>Required</sup> <a name="CreateSupplyChainPolicyExceptionConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.CreateSupplyChainPolicyExceptionConditionKeys"></a>

```typescript
public readonly CreateSupplyChainPolicyExceptionConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateSupplyChainPolicyException action.

---

##### `CreateTargetDomainConditionKeys`<sup>Required</sup> <a name="CreateTargetDomainConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.CreateTargetDomainConditionKeys"></a>

```typescript
public readonly CreateTargetDomainConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the CreateTargetDomain action.

---

##### `DisassociateCollectorConditionKeys`<sup>Required</sup> <a name="DisassociateCollectorConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.DisassociateCollectorConditionKeys"></a>

```typescript
public readonly DisassociateCollectorConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the DisassociateCollector action.

---

##### `ENVIRONMENT_ARN`<sup>Required</sup> <a name="ENVIRONMENT_ARN" id="@cdk_utils/iam.continuum.ContinuumConditions.property.ENVIRONMENT_ARN"></a>

```typescript
public readonly ENVIRONMENT_ARN: string;
```

- *Type:* string

Condition key: continuum:EnvironmentArn (ARN).

---

##### `REPOSITORY_NAME`<sup>Required</sup> <a name="REPOSITORY_NAME" id="@cdk_utils/iam.continuum.ContinuumConditions.property.REPOSITORY_NAME"></a>

```typescript
public readonly REPOSITORY_NAME: string;
```

- *Type:* string

Condition key: continuum:RepositoryName (ArrayOfString).

---

##### `S3_BUCKET_NAME`<sup>Required</sup> <a name="S3_BUCKET_NAME" id="@cdk_utils/iam.continuum.ContinuumConditions.property.S3_BUCKET_NAME"></a>

```typescript
public readonly S3_BUCKET_NAME: string;
```

- *Type:* string

Condition key: continuum:S3BucketName (String).

---

##### `TagResourceConditionKeys`<sup>Required</sup> <a name="TagResourceConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.TagResourceConditionKeys"></a>

```typescript
public readonly TagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the TagResource action.

---

##### `UntagResourceConditionKeys`<sup>Required</sup> <a name="UntagResourceConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.UntagResourceConditionKeys"></a>

```typescript
public readonly UntagResourceConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UntagResource action.

---

##### `UpdateEnvironmentConditionKeys`<sup>Required</sup> <a name="UpdateEnvironmentConditionKeys" id="@cdk_utils/iam.continuum.ContinuumConditions.property.UpdateEnvironmentConditionKeys"></a>

```typescript
public readonly UpdateEnvironmentConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the UpdateEnvironment action.

---

### ContinuumOperations <a name="ContinuumOperations" id="@cdk_utils/iam.continuum.ContinuumOperations"></a>

API operation to required IAM actions mapping for continuum.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.continuum.ContinuumOperations.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

new continuum.ContinuumOperations()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.AssociateCollector">AssociateCollector</a></code> | <code>string[]</code> | IAM actions required for the AssociateCollector API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchDeletePentests">BatchDeletePentests</a></code> | <code>string[]</code> | IAM actions required for the BatchDeletePentests API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestFindings">BatchGetPentestFindings</a></code> | <code>string[]</code> | IAM actions required for the BatchGetPentestFindings API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestJobs">BatchGetPentestJobs</a></code> | <code>string[]</code> | IAM actions required for the BatchGetPentestJobs API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestJobTasks">BatchGetPentestJobTasks</a></code> | <code>string[]</code> | IAM actions required for the BatchGetPentestJobTasks API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentests">BatchGetPentests</a></code> | <code>string[]</code> | IAM actions required for the BatchGetPentests API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestThreatModelRuns">BatchGetPentestThreatModelRuns</a></code> | <code>string[]</code> | IAM actions required for the BatchGetPentestThreatModelRuns API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestThreats">BatchGetPentestThreats</a></code> | <code>string[]</code> | IAM actions required for the BatchGetPentestThreats API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetTargetDomains">BatchGetTargetDomains</a></code> | <code>string[]</code> | IAM actions required for the BatchGetTargetDomains API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateCodeFinding">CreateCodeFinding</a></code> | <code>string[]</code> | IAM actions required for the CreateCodeFinding API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateCodeScan">CreateCodeScan</a></code> | <code>string[]</code> | IAM actions required for the CreateCodeScan API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateCollector">CreateCollector</a></code> | <code>string[]</code> | IAM actions required for the CreateCollector API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateEnvironment">CreateEnvironment</a></code> | <code>string[]</code> | IAM actions required for the CreateEnvironment API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateIntegration">CreateIntegration</a></code> | <code>string[]</code> | IAM actions required for the CreateIntegration API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreatePackageDecision">CreatePackageDecision</a></code> | <code>string[]</code> | IAM actions required for the CreatePackageDecision API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreatePentest">CreatePentest</a></code> | <code>string[]</code> | IAM actions required for the CreatePentest API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateSupplyChainPolicy">CreateSupplyChainPolicy</a></code> | <code>string[]</code> | IAM actions required for the CreateSupplyChainPolicy API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateSupplyChainPolicyException">CreateSupplyChainPolicyException</a></code> | <code>string[]</code> | IAM actions required for the CreateSupplyChainPolicyException API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.CreateTargetDomain">CreateTargetDomain</a></code> | <code>string[]</code> | IAM actions required for the CreateTargetDomain API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteCollector">DeleteCollector</a></code> | <code>string[]</code> | IAM actions required for the DeleteCollector API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteEnvironment">DeleteEnvironment</a></code> | <code>string[]</code> | IAM actions required for the DeleteEnvironment API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteIntegration">DeleteIntegration</a></code> | <code>string[]</code> | IAM actions required for the DeleteIntegration API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteSupplyChainPolicy">DeleteSupplyChainPolicy</a></code> | <code>string[]</code> | IAM actions required for the DeleteSupplyChainPolicy API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteSupplyChainPolicyException">DeleteSupplyChainPolicyException</a></code> | <code>string[]</code> | IAM actions required for the DeleteSupplyChainPolicyException API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteTargetDomain">DeleteTargetDomain</a></code> | <code>string[]</code> | IAM actions required for the DeleteTargetDomain API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.DisassociateCollector">DisassociateCollector</a></code> | <code>string[]</code> | IAM actions required for the DisassociateCollector API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListAssociatedCollectors">ListAssociatedCollectors</a></code> | <code>string[]</code> | IAM actions required for the ListAssociatedCollectors API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListAssociatedEnvironments">ListAssociatedEnvironments</a></code> | <code>string[]</code> | IAM actions required for the ListAssociatedEnvironments API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeFindings">ListCodeFindings</a></code> | <code>string[]</code> | IAM actions required for the ListCodeFindings API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeIssueArtifacts">ListCodeIssueArtifacts</a></code> | <code>string[]</code> | IAM actions required for the ListCodeIssueArtifacts API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeIssues">ListCodeIssues</a></code> | <code>string[]</code> | IAM actions required for the ListCodeIssues API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeScans">ListCodeScans</a></code> | <code>string[]</code> | IAM actions required for the ListCodeScans API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListCollectors">ListCollectors</a></code> | <code>string[]</code> | IAM actions required for the ListCollectors API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListDecisionEvidence">ListDecisionEvidence</a></code> | <code>string[]</code> | IAM actions required for the ListDecisionEvidence API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListEnvironments">ListEnvironments</a></code> | <code>string[]</code> | IAM actions required for the ListEnvironments API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListIntegrations">ListIntegrations</a></code> | <code>string[]</code> | IAM actions required for the ListIntegrations API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPackageDecisions">ListPackageDecisions</a></code> | <code>string[]</code> | IAM actions required for the ListPackageDecisions API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestActorMessages">ListPentestActorMessages</a></code> | <code>string[]</code> | IAM actions required for the ListPentestActorMessages API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestDiscoveredEndpoints">ListPentestDiscoveredEndpoints</a></code> | <code>string[]</code> | IAM actions required for the ListPentestDiscoveredEndpoints API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestFindings">ListPentestFindings</a></code> | <code>string[]</code> | IAM actions required for the ListPentestFindings API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestIntegratedResources">ListPentestIntegratedResources</a></code> | <code>string[]</code> | IAM actions required for the ListPentestIntegratedResources API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestJobs">ListPentestJobs</a></code> | <code>string[]</code> | IAM actions required for the ListPentestJobs API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestJobTasks">ListPentestJobTasks</a></code> | <code>string[]</code> | IAM actions required for the ListPentestJobTasks API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentests">ListPentests</a></code> | <code>string[]</code> | IAM actions required for the ListPentests API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestThreatModelRuns">ListPentestThreatModelRuns</a></code> | <code>string[]</code> | IAM actions required for the ListPentestThreatModelRuns API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestThreats">ListPentestThreats</a></code> | <code>string[]</code> | IAM actions required for the ListPentestThreats API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListSupplyChainPolicies">ListSupplyChainPolicies</a></code> | <code>string[]</code> | IAM actions required for the ListSupplyChainPolicies API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListSupplyChainPolicyExceptions">ListSupplyChainPolicyExceptions</a></code> | <code>string[]</code> | IAM actions required for the ListSupplyChainPolicyExceptions API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListTagsForResource">ListTagsForResource</a></code> | <code>string[]</code> | IAM actions required for the ListTagsForResource API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.ListTargetDomains">ListTargetDomains</a></code> | <code>string[]</code> | IAM actions required for the ListTargetDomains API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeFinding">opGetCodeFinding</a></code> | <code>string[]</code> | IAM actions required for the GetCodeFinding API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeIssue">opGetCodeIssue</a></code> | <code>string[]</code> | IAM actions required for the GetCodeIssue API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeIssueArtifact">opGetCodeIssueArtifact</a></code> | <code>string[]</code> | IAM actions required for the GetCodeIssueArtifact API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeScan">opGetCodeScan</a></code> | <code>string[]</code> | IAM actions required for the GetCodeScan API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCollector">opGetCollector</a></code> | <code>string[]</code> | IAM actions required for the GetCollector API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCollectorDataAccessAuthorization">opGetCollectorDataAccessAuthorization</a></code> | <code>string[]</code> | IAM actions required for the GetCollectorDataAccessAuthorization API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetEnvironment">opGetEnvironment</a></code> | <code>string[]</code> | IAM actions required for the GetEnvironment API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetIntegration">opGetIntegration</a></code> | <code>string[]</code> | IAM actions required for the GetIntegration API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetPackageDecision">opGetPackageDecision</a></code> | <code>string[]</code> | IAM actions required for the GetPackageDecision API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetResourcePolicy">opGetResourcePolicy</a></code> | <code>string[]</code> | IAM actions required for the GetResourcePolicy API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetSupplyChainManagedPolicy">opGetSupplyChainManagedPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetSupplyChainManagedPolicy API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetSupplyChainPolicy">opGetSupplyChainPolicy</a></code> | <code>string[]</code> | IAM actions required for the GetSupplyChainPolicy API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetSupplyChainPolicyException">opGetSupplyChainPolicyException</a></code> | <code>string[]</code> | IAM actions required for the GetSupplyChainPolicyException API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.opGetVulnerability">opGetVulnerability</a></code> | <code>string[]</code> | IAM actions required for the GetVulnerability API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.PutResourcePolicy">PutResourcePolicy</a></code> | <code>string[]</code> | IAM actions required for the PutResourcePolicy API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.StartIntegrationAuthorization">StartIntegrationAuthorization</a></code> | <code>string[]</code> | IAM actions required for the StartIntegrationAuthorization API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.StartPentestCodeRemediation">StartPentestCodeRemediation</a></code> | <code>string[]</code> | IAM actions required for the StartPentestCodeRemediation API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.StartPentestJob">StartPentestJob</a></code> | <code>string[]</code> | IAM actions required for the StartPentestJob API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.StartPentestThreatModelRun">StartPentestThreatModelRun</a></code> | <code>string[]</code> | IAM actions required for the StartPentestThreatModelRun API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.StopPentestJob">StopPentestJob</a></code> | <code>string[]</code> | IAM actions required for the StopPentestJob API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.StopPentestThreatModelRun">StopPentestThreatModelRun</a></code> | <code>string[]</code> | IAM actions required for the StopPentestThreatModelRun API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.TagResource">TagResource</a></code> | <code>string[]</code> | IAM actions required for the TagResource API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UntagResource">UntagResource</a></code> | <code>string[]</code> | IAM actions required for the UntagResource API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateCollector">UpdateCollector</a></code> | <code>string[]</code> | IAM actions required for the UpdateCollector API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateEnvironment">UpdateEnvironment</a></code> | <code>string[]</code> | IAM actions required for the UpdateEnvironment API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateIntegration">UpdateIntegration</a></code> | <code>string[]</code> | IAM actions required for the UpdateIntegration API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdatePentest">UpdatePentest</a></code> | <code>string[]</code> | IAM actions required for the UpdatePentest API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdatePentestFinding">UpdatePentestFinding</a></code> | <code>string[]</code> | IAM actions required for the UpdatePentestFinding API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdatePentestIntegratedResources">UpdatePentestIntegratedResources</a></code> | <code>string[]</code> | IAM actions required for the UpdatePentestIntegratedResources API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateSupplyChainPolicy">UpdateSupplyChainPolicy</a></code> | <code>string[]</code> | IAM actions required for the UpdateSupplyChainPolicy API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateSupplyChainPolicyException">UpdateSupplyChainPolicyException</a></code> | <code>string[]</code> | IAM actions required for the UpdateSupplyChainPolicyException API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateTargetDomain">UpdateTargetDomain</a></code> | <code>string[]</code> | IAM actions required for the UpdateTargetDomain API call. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumOperations.property.VerifyTargetDomain">VerifyTargetDomain</a></code> | <code>string[]</code> | IAM actions required for the VerifyTargetDomain API call. |

---

##### `AssociateCollector`<sup>Required</sup> <a name="AssociateCollector" id="@cdk_utils/iam.continuum.ContinuumOperations.property.AssociateCollector"></a>

```typescript
public readonly AssociateCollector: string[];
```

- *Type:* string[]

IAM actions required for the AssociateCollector API call.

---

##### `BatchDeletePentests`<sup>Required</sup> <a name="BatchDeletePentests" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchDeletePentests"></a>

```typescript
public readonly BatchDeletePentests: string[];
```

- *Type:* string[]

IAM actions required for the BatchDeletePentests API call.

---

##### `BatchGetPentestFindings`<sup>Required</sup> <a name="BatchGetPentestFindings" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestFindings"></a>

```typescript
public readonly BatchGetPentestFindings: string[];
```

- *Type:* string[]

IAM actions required for the BatchGetPentestFindings API call.

---

##### `BatchGetPentestJobs`<sup>Required</sup> <a name="BatchGetPentestJobs" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestJobs"></a>

```typescript
public readonly BatchGetPentestJobs: string[];
```

- *Type:* string[]

IAM actions required for the BatchGetPentestJobs API call.

---

##### `BatchGetPentestJobTasks`<sup>Required</sup> <a name="BatchGetPentestJobTasks" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestJobTasks"></a>

```typescript
public readonly BatchGetPentestJobTasks: string[];
```

- *Type:* string[]

IAM actions required for the BatchGetPentestJobTasks API call.

---

##### `BatchGetPentests`<sup>Required</sup> <a name="BatchGetPentests" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentests"></a>

```typescript
public readonly BatchGetPentests: string[];
```

- *Type:* string[]

IAM actions required for the BatchGetPentests API call.

---

##### `BatchGetPentestThreatModelRuns`<sup>Required</sup> <a name="BatchGetPentestThreatModelRuns" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestThreatModelRuns"></a>

```typescript
public readonly BatchGetPentestThreatModelRuns: string[];
```

- *Type:* string[]

IAM actions required for the BatchGetPentestThreatModelRuns API call.

---

##### `BatchGetPentestThreats`<sup>Required</sup> <a name="BatchGetPentestThreats" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetPentestThreats"></a>

```typescript
public readonly BatchGetPentestThreats: string[];
```

- *Type:* string[]

IAM actions required for the BatchGetPentestThreats API call.

---

##### `BatchGetTargetDomains`<sup>Required</sup> <a name="BatchGetTargetDomains" id="@cdk_utils/iam.continuum.ContinuumOperations.property.BatchGetTargetDomains"></a>

```typescript
public readonly BatchGetTargetDomains: string[];
```

- *Type:* string[]

IAM actions required for the BatchGetTargetDomains API call.

---

##### `CreateCodeFinding`<sup>Required</sup> <a name="CreateCodeFinding" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateCodeFinding"></a>

```typescript
public readonly CreateCodeFinding: string[];
```

- *Type:* string[]

IAM actions required for the CreateCodeFinding API call.

---

##### `CreateCodeScan`<sup>Required</sup> <a name="CreateCodeScan" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateCodeScan"></a>

```typescript
public readonly CreateCodeScan: string[];
```

- *Type:* string[]

IAM actions required for the CreateCodeScan API call.

---

##### `CreateCollector`<sup>Required</sup> <a name="CreateCollector" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateCollector"></a>

```typescript
public readonly CreateCollector: string[];
```

- *Type:* string[]

IAM actions required for the CreateCollector API call.

---

##### `CreateEnvironment`<sup>Required</sup> <a name="CreateEnvironment" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateEnvironment"></a>

```typescript
public readonly CreateEnvironment: string[];
```

- *Type:* string[]

IAM actions required for the CreateEnvironment API call.

---

##### `CreateIntegration`<sup>Required</sup> <a name="CreateIntegration" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateIntegration"></a>

```typescript
public readonly CreateIntegration: string[];
```

- *Type:* string[]

IAM actions required for the CreateIntegration API call.

---

##### `CreatePackageDecision`<sup>Required</sup> <a name="CreatePackageDecision" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreatePackageDecision"></a>

```typescript
public readonly CreatePackageDecision: string[];
```

- *Type:* string[]

IAM actions required for the CreatePackageDecision API call.

---

##### `CreatePentest`<sup>Required</sup> <a name="CreatePentest" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreatePentest"></a>

```typescript
public readonly CreatePentest: string[];
```

- *Type:* string[]

IAM actions required for the CreatePentest API call.

---

##### `CreateSupplyChainPolicy`<sup>Required</sup> <a name="CreateSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateSupplyChainPolicy"></a>

```typescript
public readonly CreateSupplyChainPolicy: string[];
```

- *Type:* string[]

IAM actions required for the CreateSupplyChainPolicy API call.

---

##### `CreateSupplyChainPolicyException`<sup>Required</sup> <a name="CreateSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateSupplyChainPolicyException"></a>

```typescript
public readonly CreateSupplyChainPolicyException: string[];
```

- *Type:* string[]

IAM actions required for the CreateSupplyChainPolicyException API call.

---

##### `CreateTargetDomain`<sup>Required</sup> <a name="CreateTargetDomain" id="@cdk_utils/iam.continuum.ContinuumOperations.property.CreateTargetDomain"></a>

```typescript
public readonly CreateTargetDomain: string[];
```

- *Type:* string[]

IAM actions required for the CreateTargetDomain API call.

---

##### `DeleteCollector`<sup>Required</sup> <a name="DeleteCollector" id="@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteCollector"></a>

```typescript
public readonly DeleteCollector: string[];
```

- *Type:* string[]

IAM actions required for the DeleteCollector API call.

---

##### `DeleteEnvironment`<sup>Required</sup> <a name="DeleteEnvironment" id="@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteEnvironment"></a>

```typescript
public readonly DeleteEnvironment: string[];
```

- *Type:* string[]

IAM actions required for the DeleteEnvironment API call.

---

##### `DeleteIntegration`<sup>Required</sup> <a name="DeleteIntegration" id="@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteIntegration"></a>

```typescript
public readonly DeleteIntegration: string[];
```

- *Type:* string[]

IAM actions required for the DeleteIntegration API call.

---

##### `DeleteSupplyChainPolicy`<sup>Required</sup> <a name="DeleteSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteSupplyChainPolicy"></a>

```typescript
public readonly DeleteSupplyChainPolicy: string[];
```

- *Type:* string[]

IAM actions required for the DeleteSupplyChainPolicy API call.

---

##### `DeleteSupplyChainPolicyException`<sup>Required</sup> <a name="DeleteSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteSupplyChainPolicyException"></a>

```typescript
public readonly DeleteSupplyChainPolicyException: string[];
```

- *Type:* string[]

IAM actions required for the DeleteSupplyChainPolicyException API call.

---

##### `DeleteTargetDomain`<sup>Required</sup> <a name="DeleteTargetDomain" id="@cdk_utils/iam.continuum.ContinuumOperations.property.DeleteTargetDomain"></a>

```typescript
public readonly DeleteTargetDomain: string[];
```

- *Type:* string[]

IAM actions required for the DeleteTargetDomain API call.

---

##### `DisassociateCollector`<sup>Required</sup> <a name="DisassociateCollector" id="@cdk_utils/iam.continuum.ContinuumOperations.property.DisassociateCollector"></a>

```typescript
public readonly DisassociateCollector: string[];
```

- *Type:* string[]

IAM actions required for the DisassociateCollector API call.

---

##### `ListAssociatedCollectors`<sup>Required</sup> <a name="ListAssociatedCollectors" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListAssociatedCollectors"></a>

```typescript
public readonly ListAssociatedCollectors: string[];
```

- *Type:* string[]

IAM actions required for the ListAssociatedCollectors API call.

---

##### `ListAssociatedEnvironments`<sup>Required</sup> <a name="ListAssociatedEnvironments" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListAssociatedEnvironments"></a>

```typescript
public readonly ListAssociatedEnvironments: string[];
```

- *Type:* string[]

IAM actions required for the ListAssociatedEnvironments API call.

---

##### `ListCodeFindings`<sup>Required</sup> <a name="ListCodeFindings" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeFindings"></a>

```typescript
public readonly ListCodeFindings: string[];
```

- *Type:* string[]

IAM actions required for the ListCodeFindings API call.

---

##### `ListCodeIssueArtifacts`<sup>Required</sup> <a name="ListCodeIssueArtifacts" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeIssueArtifacts"></a>

```typescript
public readonly ListCodeIssueArtifacts: string[];
```

- *Type:* string[]

IAM actions required for the ListCodeIssueArtifacts API call.

---

##### `ListCodeIssues`<sup>Required</sup> <a name="ListCodeIssues" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeIssues"></a>

```typescript
public readonly ListCodeIssues: string[];
```

- *Type:* string[]

IAM actions required for the ListCodeIssues API call.

---

##### `ListCodeScans`<sup>Required</sup> <a name="ListCodeScans" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListCodeScans"></a>

```typescript
public readonly ListCodeScans: string[];
```

- *Type:* string[]

IAM actions required for the ListCodeScans API call.

---

##### `ListCollectors`<sup>Required</sup> <a name="ListCollectors" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListCollectors"></a>

```typescript
public readonly ListCollectors: string[];
```

- *Type:* string[]

IAM actions required for the ListCollectors API call.

---

##### `ListDecisionEvidence`<sup>Required</sup> <a name="ListDecisionEvidence" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListDecisionEvidence"></a>

```typescript
public readonly ListDecisionEvidence: string[];
```

- *Type:* string[]

IAM actions required for the ListDecisionEvidence API call.

---

##### `ListEnvironments`<sup>Required</sup> <a name="ListEnvironments" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListEnvironments"></a>

```typescript
public readonly ListEnvironments: string[];
```

- *Type:* string[]

IAM actions required for the ListEnvironments API call.

---

##### `ListIntegrations`<sup>Required</sup> <a name="ListIntegrations" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListIntegrations"></a>

```typescript
public readonly ListIntegrations: string[];
```

- *Type:* string[]

IAM actions required for the ListIntegrations API call.

---

##### `ListPackageDecisions`<sup>Required</sup> <a name="ListPackageDecisions" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPackageDecisions"></a>

```typescript
public readonly ListPackageDecisions: string[];
```

- *Type:* string[]

IAM actions required for the ListPackageDecisions API call.

---

##### `ListPentestActorMessages`<sup>Required</sup> <a name="ListPentestActorMessages" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestActorMessages"></a>

```typescript
public readonly ListPentestActorMessages: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestActorMessages API call.

---

##### `ListPentestDiscoveredEndpoints`<sup>Required</sup> <a name="ListPentestDiscoveredEndpoints" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestDiscoveredEndpoints"></a>

```typescript
public readonly ListPentestDiscoveredEndpoints: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestDiscoveredEndpoints API call.

---

##### `ListPentestFindings`<sup>Required</sup> <a name="ListPentestFindings" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestFindings"></a>

```typescript
public readonly ListPentestFindings: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestFindings API call.

---

##### `ListPentestIntegratedResources`<sup>Required</sup> <a name="ListPentestIntegratedResources" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestIntegratedResources"></a>

```typescript
public readonly ListPentestIntegratedResources: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestIntegratedResources API call.

---

##### `ListPentestJobs`<sup>Required</sup> <a name="ListPentestJobs" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestJobs"></a>

```typescript
public readonly ListPentestJobs: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestJobs API call.

---

##### `ListPentestJobTasks`<sup>Required</sup> <a name="ListPentestJobTasks" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestJobTasks"></a>

```typescript
public readonly ListPentestJobTasks: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestJobTasks API call.

---

##### `ListPentests`<sup>Required</sup> <a name="ListPentests" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentests"></a>

```typescript
public readonly ListPentests: string[];
```

- *Type:* string[]

IAM actions required for the ListPentests API call.

---

##### `ListPentestThreatModelRuns`<sup>Required</sup> <a name="ListPentestThreatModelRuns" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestThreatModelRuns"></a>

```typescript
public readonly ListPentestThreatModelRuns: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestThreatModelRuns API call.

---

##### `ListPentestThreats`<sup>Required</sup> <a name="ListPentestThreats" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListPentestThreats"></a>

```typescript
public readonly ListPentestThreats: string[];
```

- *Type:* string[]

IAM actions required for the ListPentestThreats API call.

---

##### `ListSupplyChainPolicies`<sup>Required</sup> <a name="ListSupplyChainPolicies" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListSupplyChainPolicies"></a>

```typescript
public readonly ListSupplyChainPolicies: string[];
```

- *Type:* string[]

IAM actions required for the ListSupplyChainPolicies API call.

---

##### `ListSupplyChainPolicyExceptions`<sup>Required</sup> <a name="ListSupplyChainPolicyExceptions" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListSupplyChainPolicyExceptions"></a>

```typescript
public readonly ListSupplyChainPolicyExceptions: string[];
```

- *Type:* string[]

IAM actions required for the ListSupplyChainPolicyExceptions API call.

---

##### `ListTagsForResource`<sup>Required</sup> <a name="ListTagsForResource" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListTagsForResource"></a>

```typescript
public readonly ListTagsForResource: string[];
```

- *Type:* string[]

IAM actions required for the ListTagsForResource API call.

---

##### `ListTargetDomains`<sup>Required</sup> <a name="ListTargetDomains" id="@cdk_utils/iam.continuum.ContinuumOperations.property.ListTargetDomains"></a>

```typescript
public readonly ListTargetDomains: string[];
```

- *Type:* string[]

IAM actions required for the ListTargetDomains API call.

---

##### `opGetCodeFinding`<sup>Required</sup> <a name="opGetCodeFinding" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeFinding"></a>

```typescript
public readonly opGetCodeFinding: string[];
```

- *Type:* string[]

IAM actions required for the GetCodeFinding API call.

---

##### `opGetCodeIssue`<sup>Required</sup> <a name="opGetCodeIssue" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeIssue"></a>

```typescript
public readonly opGetCodeIssue: string[];
```

- *Type:* string[]

IAM actions required for the GetCodeIssue API call.

---

##### `opGetCodeIssueArtifact`<sup>Required</sup> <a name="opGetCodeIssueArtifact" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeIssueArtifact"></a>

```typescript
public readonly opGetCodeIssueArtifact: string[];
```

- *Type:* string[]

IAM actions required for the GetCodeIssueArtifact API call.

---

##### `opGetCodeScan`<sup>Required</sup> <a name="opGetCodeScan" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCodeScan"></a>

```typescript
public readonly opGetCodeScan: string[];
```

- *Type:* string[]

IAM actions required for the GetCodeScan API call.

---

##### `opGetCollector`<sup>Required</sup> <a name="opGetCollector" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCollector"></a>

```typescript
public readonly opGetCollector: string[];
```

- *Type:* string[]

IAM actions required for the GetCollector API call.

---

##### `opGetCollectorDataAccessAuthorization`<sup>Required</sup> <a name="opGetCollectorDataAccessAuthorization" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetCollectorDataAccessAuthorization"></a>

```typescript
public readonly opGetCollectorDataAccessAuthorization: string[];
```

- *Type:* string[]

IAM actions required for the GetCollectorDataAccessAuthorization API call.

---

##### `opGetEnvironment`<sup>Required</sup> <a name="opGetEnvironment" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetEnvironment"></a>

```typescript
public readonly opGetEnvironment: string[];
```

- *Type:* string[]

IAM actions required for the GetEnvironment API call.

---

##### `opGetIntegration`<sup>Required</sup> <a name="opGetIntegration" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetIntegration"></a>

```typescript
public readonly opGetIntegration: string[];
```

- *Type:* string[]

IAM actions required for the GetIntegration API call.

---

##### `opGetPackageDecision`<sup>Required</sup> <a name="opGetPackageDecision" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetPackageDecision"></a>

```typescript
public readonly opGetPackageDecision: string[];
```

- *Type:* string[]

IAM actions required for the GetPackageDecision API call.

---

##### `opGetResourcePolicy`<sup>Required</sup> <a name="opGetResourcePolicy" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetResourcePolicy"></a>

```typescript
public readonly opGetResourcePolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetResourcePolicy API call.

---

##### `opGetSupplyChainManagedPolicy`<sup>Required</sup> <a name="opGetSupplyChainManagedPolicy" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetSupplyChainManagedPolicy"></a>

```typescript
public readonly opGetSupplyChainManagedPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetSupplyChainManagedPolicy API call.

---

##### `opGetSupplyChainPolicy`<sup>Required</sup> <a name="opGetSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetSupplyChainPolicy"></a>

```typescript
public readonly opGetSupplyChainPolicy: string[];
```

- *Type:* string[]

IAM actions required for the GetSupplyChainPolicy API call.

---

##### `opGetSupplyChainPolicyException`<sup>Required</sup> <a name="opGetSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetSupplyChainPolicyException"></a>

```typescript
public readonly opGetSupplyChainPolicyException: string[];
```

- *Type:* string[]

IAM actions required for the GetSupplyChainPolicyException API call.

---

##### `opGetVulnerability`<sup>Required</sup> <a name="opGetVulnerability" id="@cdk_utils/iam.continuum.ContinuumOperations.property.opGetVulnerability"></a>

```typescript
public readonly opGetVulnerability: string[];
```

- *Type:* string[]

IAM actions required for the GetVulnerability API call.

---

##### `PutResourcePolicy`<sup>Required</sup> <a name="PutResourcePolicy" id="@cdk_utils/iam.continuum.ContinuumOperations.property.PutResourcePolicy"></a>

```typescript
public readonly PutResourcePolicy: string[];
```

- *Type:* string[]

IAM actions required for the PutResourcePolicy API call.

---

##### `StartIntegrationAuthorization`<sup>Required</sup> <a name="StartIntegrationAuthorization" id="@cdk_utils/iam.continuum.ContinuumOperations.property.StartIntegrationAuthorization"></a>

```typescript
public readonly StartIntegrationAuthorization: string[];
```

- *Type:* string[]

IAM actions required for the StartIntegrationAuthorization API call.

---

##### `StartPentestCodeRemediation`<sup>Required</sup> <a name="StartPentestCodeRemediation" id="@cdk_utils/iam.continuum.ContinuumOperations.property.StartPentestCodeRemediation"></a>

```typescript
public readonly StartPentestCodeRemediation: string[];
```

- *Type:* string[]

IAM actions required for the StartPentestCodeRemediation API call.

---

##### `StartPentestJob`<sup>Required</sup> <a name="StartPentestJob" id="@cdk_utils/iam.continuum.ContinuumOperations.property.StartPentestJob"></a>

```typescript
public readonly StartPentestJob: string[];
```

- *Type:* string[]

IAM actions required for the StartPentestJob API call.

---

##### `StartPentestThreatModelRun`<sup>Required</sup> <a name="StartPentestThreatModelRun" id="@cdk_utils/iam.continuum.ContinuumOperations.property.StartPentestThreatModelRun"></a>

```typescript
public readonly StartPentestThreatModelRun: string[];
```

- *Type:* string[]

IAM actions required for the StartPentestThreatModelRun API call.

---

##### `StopPentestJob`<sup>Required</sup> <a name="StopPentestJob" id="@cdk_utils/iam.continuum.ContinuumOperations.property.StopPentestJob"></a>

```typescript
public readonly StopPentestJob: string[];
```

- *Type:* string[]

IAM actions required for the StopPentestJob API call.

---

##### `StopPentestThreatModelRun`<sup>Required</sup> <a name="StopPentestThreatModelRun" id="@cdk_utils/iam.continuum.ContinuumOperations.property.StopPentestThreatModelRun"></a>

```typescript
public readonly StopPentestThreatModelRun: string[];
```

- *Type:* string[]

IAM actions required for the StopPentestThreatModelRun API call.

---

##### `TagResource`<sup>Required</sup> <a name="TagResource" id="@cdk_utils/iam.continuum.ContinuumOperations.property.TagResource"></a>

```typescript
public readonly TagResource: string[];
```

- *Type:* string[]

IAM actions required for the TagResource API call.

---

##### `UntagResource`<sup>Required</sup> <a name="UntagResource" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UntagResource"></a>

```typescript
public readonly UntagResource: string[];
```

- *Type:* string[]

IAM actions required for the UntagResource API call.

---

##### `UpdateCollector`<sup>Required</sup> <a name="UpdateCollector" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateCollector"></a>

```typescript
public readonly UpdateCollector: string[];
```

- *Type:* string[]

IAM actions required for the UpdateCollector API call.

---

##### `UpdateEnvironment`<sup>Required</sup> <a name="UpdateEnvironment" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateEnvironment"></a>

```typescript
public readonly UpdateEnvironment: string[];
```

- *Type:* string[]

IAM actions required for the UpdateEnvironment API call.

---

##### `UpdateIntegration`<sup>Required</sup> <a name="UpdateIntegration" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateIntegration"></a>

```typescript
public readonly UpdateIntegration: string[];
```

- *Type:* string[]

IAM actions required for the UpdateIntegration API call.

---

##### `UpdatePentest`<sup>Required</sup> <a name="UpdatePentest" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdatePentest"></a>

```typescript
public readonly UpdatePentest: string[];
```

- *Type:* string[]

IAM actions required for the UpdatePentest API call.

---

##### `UpdatePentestFinding`<sup>Required</sup> <a name="UpdatePentestFinding" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdatePentestFinding"></a>

```typescript
public readonly UpdatePentestFinding: string[];
```

- *Type:* string[]

IAM actions required for the UpdatePentestFinding API call.

---

##### `UpdatePentestIntegratedResources`<sup>Required</sup> <a name="UpdatePentestIntegratedResources" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdatePentestIntegratedResources"></a>

```typescript
public readonly UpdatePentestIntegratedResources: string[];
```

- *Type:* string[]

IAM actions required for the UpdatePentestIntegratedResources API call.

---

##### `UpdateSupplyChainPolicy`<sup>Required</sup> <a name="UpdateSupplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateSupplyChainPolicy"></a>

```typescript
public readonly UpdateSupplyChainPolicy: string[];
```

- *Type:* string[]

IAM actions required for the UpdateSupplyChainPolicy API call.

---

##### `UpdateSupplyChainPolicyException`<sup>Required</sup> <a name="UpdateSupplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateSupplyChainPolicyException"></a>

```typescript
public readonly UpdateSupplyChainPolicyException: string[];
```

- *Type:* string[]

IAM actions required for the UpdateSupplyChainPolicyException API call.

---

##### `UpdateTargetDomain`<sup>Required</sup> <a name="UpdateTargetDomain" id="@cdk_utils/iam.continuum.ContinuumOperations.property.UpdateTargetDomain"></a>

```typescript
public readonly UpdateTargetDomain: string[];
```

- *Type:* string[]

IAM actions required for the UpdateTargetDomain API call.

---

##### `VerifyTargetDomain`<sup>Required</sup> <a name="VerifyTargetDomain" id="@cdk_utils/iam.continuum.ContinuumOperations.property.VerifyTargetDomain"></a>

```typescript
public readonly VerifyTargetDomain: string[];
```

- *Type:* string[]

IAM actions required for the VerifyTargetDomain API call.

---

### ContinuumResources <a name="ContinuumResources" id="@cdk_utils/iam.continuum.ContinuumResources"></a>

ARN builders, validators, and parsers for continuum resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.continuum.ContinuumResources.Initializer"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

new continuum.ContinuumResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.codeFindings">codeFindings</a></code> | Builds an ARN for the code-findings resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.codeIssues">codeIssues</a></code> | Builds an ARN for the code-issues resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.codeScans">codeScans</a></code> | Builds an ARN for the code-scans resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.collectors">collectors</a></code> | Builds an ARN for the collectors resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.environments">environments</a></code> | Builds an ARN for the environments resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.integrations">integrations</a></code> | Builds an ARN for the integrations resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidCodeFindingsArn">isValidCodeFindingsArn</a></code> | Validates whether a string is a valid ARN for the code-findings resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidCodeIssuesArn">isValidCodeIssuesArn</a></code> | Validates whether a string is a valid ARN for the code-issues resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidCodeScansArn">isValidCodeScansArn</a></code> | Validates whether a string is a valid ARN for the code-scans resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidCollectorsArn">isValidCollectorsArn</a></code> | Validates whether a string is a valid ARN for the collectors resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidEnvironmentsArn">isValidEnvironmentsArn</a></code> | Validates whether a string is a valid ARN for the environments resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidIntegrationsArn">isValidIntegrationsArn</a></code> | Validates whether a string is a valid ARN for the integrations resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidPrivateConnectionsArn">isValidPrivateConnectionsArn</a></code> | Validates whether a string is a valid ARN for the private-connections resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainManagedPolicyArn">isValidSupplyChainManagedPolicyArn</a></code> | Validates whether a string is a valid ARN for the supply-chain-managed-policy resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainPolicyArn">isValidSupplyChainPolicyArn</a></code> | Validates whether a string is a valid ARN for the supply-chain-policy resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainPolicyExceptionArn">isValidSupplyChainPolicyExceptionArn</a></code> | Validates whether a string is a valid ARN for the supply-chain-policy-exception resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.isValidTargetDomainArn">isValidTargetDomainArn</a></code> | Validates whether a string is a valid ARN for the target-domain resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseCodeFindingsArn">parseCodeFindingsArn</a></code> | Parses a code-findings ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseCodeIssuesArn">parseCodeIssuesArn</a></code> | Parses a code-issues ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseCodeScansArn">parseCodeScansArn</a></code> | Parses a code-scans ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseCollectorsArn">parseCollectorsArn</a></code> | Parses a collectors ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseEnvironmentsArn">parseEnvironmentsArn</a></code> | Parses a environments ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseIntegrationsArn">parseIntegrationsArn</a></code> | Parses a integrations ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parsePrivateConnectionsArn">parsePrivateConnectionsArn</a></code> | Parses a private-connections ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainManagedPolicyArn">parseSupplyChainManagedPolicyArn</a></code> | Parses a supply-chain-managed-policy ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainPolicyArn">parseSupplyChainPolicyArn</a></code> | Parses a supply-chain-policy ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainPolicyExceptionArn">parseSupplyChainPolicyExceptionArn</a></code> | Parses a supply-chain-policy-exception ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.parseTargetDomainArn">parseTargetDomainArn</a></code> | Parses a target-domain ARN into its components. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.privateConnections">privateConnections</a></code> | Builds an ARN for the private-connections resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.supplyChainManagedPolicy">supplyChainManagedPolicy</a></code> | Builds an ARN for the supply-chain-managed-policy resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.supplyChainPolicy">supplyChainPolicy</a></code> | Builds an ARN for the supply-chain-policy resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.supplyChainPolicyException">supplyChainPolicyException</a></code> | Builds an ARN for the supply-chain-policy-exception resource. |
| <code><a href="#@cdk_utils/iam.continuum.ContinuumResources.targetDomain">targetDomain</a></code> | Builds an ARN for the target-domain resource. |

---

##### `codeFindings` <a name="codeFindings" id="@cdk_utils/iam.continuum.ContinuumResources.codeFindings"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.codeFindings(props: ContinuumCodeFindingsArnProps)
```

Builds an ARN for the code-findings resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.codeFindings.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumCodeFindingsArnProps">ContinuumCodeFindingsArnProps</a>

---

##### `codeIssues` <a name="codeIssues" id="@cdk_utils/iam.continuum.ContinuumResources.codeIssues"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.codeIssues(props: ContinuumCodeIssuesArnProps)
```

Builds an ARN for the code-issues resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.codeIssues.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumCodeIssuesArnProps">ContinuumCodeIssuesArnProps</a>

---

##### `codeScans` <a name="codeScans" id="@cdk_utils/iam.continuum.ContinuumResources.codeScans"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.codeScans(props: ContinuumCodeScansArnProps)
```

Builds an ARN for the code-scans resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.codeScans.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumCodeScansArnProps">ContinuumCodeScansArnProps</a>

---

##### `collectors` <a name="collectors" id="@cdk_utils/iam.continuum.ContinuumResources.collectors"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.collectors(props: ContinuumCollectorsArnProps)
```

Builds an ARN for the collectors resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.collectors.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumCollectorsArnProps">ContinuumCollectorsArnProps</a>

---

##### `environments` <a name="environments" id="@cdk_utils/iam.continuum.ContinuumResources.environments"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.environments(props: ContinuumEnvironmentsArnProps)
```

Builds an ARN for the environments resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.environments.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumEnvironmentsArnProps">ContinuumEnvironmentsArnProps</a>

---

##### `integrations` <a name="integrations" id="@cdk_utils/iam.continuum.ContinuumResources.integrations"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.integrations(props: ContinuumIntegrationsArnProps)
```

Builds an ARN for the integrations resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.integrations.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumIntegrationsArnProps">ContinuumIntegrationsArnProps</a>

---

##### `isValidCodeFindingsArn` <a name="isValidCodeFindingsArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCodeFindingsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidCodeFindingsArn(arn: string)
```

Validates whether a string is a valid ARN for the code-findings resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCodeFindingsArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidCodeIssuesArn` <a name="isValidCodeIssuesArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCodeIssuesArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidCodeIssuesArn(arn: string)
```

Validates whether a string is a valid ARN for the code-issues resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCodeIssuesArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidCodeScansArn` <a name="isValidCodeScansArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCodeScansArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidCodeScansArn(arn: string)
```

Validates whether a string is a valid ARN for the code-scans resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCodeScansArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidCollectorsArn` <a name="isValidCollectorsArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCollectorsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidCollectorsArn(arn: string)
```

Validates whether a string is a valid ARN for the collectors resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidCollectorsArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidEnvironmentsArn` <a name="isValidEnvironmentsArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidEnvironmentsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidEnvironmentsArn(arn: string)
```

Validates whether a string is a valid ARN for the environments resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidEnvironmentsArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidIntegrationsArn` <a name="isValidIntegrationsArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidIntegrationsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidIntegrationsArn(arn: string)
```

Validates whether a string is a valid ARN for the integrations resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidIntegrationsArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidPrivateConnectionsArn` <a name="isValidPrivateConnectionsArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidPrivateConnectionsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidPrivateConnectionsArn(arn: string)
```

Validates whether a string is a valid ARN for the private-connections resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidPrivateConnectionsArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidSupplyChainManagedPolicyArn` <a name="isValidSupplyChainManagedPolicyArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainManagedPolicyArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidSupplyChainManagedPolicyArn(arn: string)
```

Validates whether a string is a valid ARN for the supply-chain-managed-policy resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainManagedPolicyArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidSupplyChainPolicyArn` <a name="isValidSupplyChainPolicyArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainPolicyArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidSupplyChainPolicyArn(arn: string)
```

Validates whether a string is a valid ARN for the supply-chain-policy resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainPolicyArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidSupplyChainPolicyExceptionArn` <a name="isValidSupplyChainPolicyExceptionArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainPolicyExceptionArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidSupplyChainPolicyExceptionArn(arn: string)
```

Validates whether a string is a valid ARN for the supply-chain-policy-exception resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidSupplyChainPolicyExceptionArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidTargetDomainArn` <a name="isValidTargetDomainArn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidTargetDomainArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.isValidTargetDomainArn(arn: string)
```

Validates whether a string is a valid ARN for the target-domain resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.isValidTargetDomainArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCodeFindingsArn` <a name="parseCodeFindingsArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCodeFindingsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseCodeFindingsArn(arn: string)
```

Parses a code-findings ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCodeFindingsArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCodeIssuesArn` <a name="parseCodeIssuesArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCodeIssuesArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseCodeIssuesArn(arn: string)
```

Parses a code-issues ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCodeIssuesArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCodeScansArn` <a name="parseCodeScansArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCodeScansArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseCodeScansArn(arn: string)
```

Parses a code-scans ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCodeScansArn.parameter.arn"></a>

- *Type:* string

---

##### `parseCollectorsArn` <a name="parseCollectorsArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCollectorsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseCollectorsArn(arn: string)
```

Parses a collectors ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseCollectorsArn.parameter.arn"></a>

- *Type:* string

---

##### `parseEnvironmentsArn` <a name="parseEnvironmentsArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseEnvironmentsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseEnvironmentsArn(arn: string)
```

Parses a environments ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseEnvironmentsArn.parameter.arn"></a>

- *Type:* string

---

##### `parseIntegrationsArn` <a name="parseIntegrationsArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseIntegrationsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseIntegrationsArn(arn: string)
```

Parses a integrations ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseIntegrationsArn.parameter.arn"></a>

- *Type:* string

---

##### `parsePrivateConnectionsArn` <a name="parsePrivateConnectionsArn" id="@cdk_utils/iam.continuum.ContinuumResources.parsePrivateConnectionsArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parsePrivateConnectionsArn(arn: string)
```

Parses a private-connections ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parsePrivateConnectionsArn.parameter.arn"></a>

- *Type:* string

---

##### `parseSupplyChainManagedPolicyArn` <a name="parseSupplyChainManagedPolicyArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainManagedPolicyArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseSupplyChainManagedPolicyArn(arn: string)
```

Parses a supply-chain-managed-policy ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainManagedPolicyArn.parameter.arn"></a>

- *Type:* string

---

##### `parseSupplyChainPolicyArn` <a name="parseSupplyChainPolicyArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainPolicyArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseSupplyChainPolicyArn(arn: string)
```

Parses a supply-chain-policy ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainPolicyArn.parameter.arn"></a>

- *Type:* string

---

##### `parseSupplyChainPolicyExceptionArn` <a name="parseSupplyChainPolicyExceptionArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainPolicyExceptionArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseSupplyChainPolicyExceptionArn(arn: string)
```

Parses a supply-chain-policy-exception ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseSupplyChainPolicyExceptionArn.parameter.arn"></a>

- *Type:* string

---

##### `parseTargetDomainArn` <a name="parseTargetDomainArn" id="@cdk_utils/iam.continuum.ContinuumResources.parseTargetDomainArn"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.parseTargetDomainArn(arn: string)
```

Parses a target-domain ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.continuum.ContinuumResources.parseTargetDomainArn.parameter.arn"></a>

- *Type:* string

---

##### `privateConnections` <a name="privateConnections" id="@cdk_utils/iam.continuum.ContinuumResources.privateConnections"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.privateConnections(props: ContinuumPrivateConnectionsArnProps)
```

Builds an ARN for the private-connections resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.privateConnections.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumPrivateConnectionsArnProps">ContinuumPrivateConnectionsArnProps</a>

---

##### `supplyChainManagedPolicy` <a name="supplyChainManagedPolicy" id="@cdk_utils/iam.continuum.ContinuumResources.supplyChainManagedPolicy"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.supplyChainManagedPolicy(props: ContinuumSupplyChainManagedPolicyArnProps)
```

Builds an ARN for the supply-chain-managed-policy resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.supplyChainManagedPolicy.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainManagedPolicyArnProps">ContinuumSupplyChainManagedPolicyArnProps</a>

---

##### `supplyChainPolicy` <a name="supplyChainPolicy" id="@cdk_utils/iam.continuum.ContinuumResources.supplyChainPolicy"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.supplyChainPolicy(props: ContinuumSupplyChainPolicyArnProps)
```

Builds an ARN for the supply-chain-policy resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.supplyChainPolicy.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyArnProps">ContinuumSupplyChainPolicyArnProps</a>

---

##### `supplyChainPolicyException` <a name="supplyChainPolicyException" id="@cdk_utils/iam.continuum.ContinuumResources.supplyChainPolicyException"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.supplyChainPolicyException(props: ContinuumSupplyChainPolicyExceptionArnProps)
```

Builds an ARN for the supply-chain-policy-exception resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.supplyChainPolicyException.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumSupplyChainPolicyExceptionArnProps">ContinuumSupplyChainPolicyExceptionArnProps</a>

---

##### `targetDomain` <a name="targetDomain" id="@cdk_utils/iam.continuum.ContinuumResources.targetDomain"></a>

```typescript
import { continuum } from '@cdk_utils/iam'

continuum.ContinuumResources.targetDomain(props: ContinuumTargetDomainArnProps)
```

Builds an ARN for the target-domain resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.continuum.ContinuumResources.targetDomain.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.continuum.ContinuumTargetDomainArnProps">ContinuumTargetDomainArnProps</a>

---




