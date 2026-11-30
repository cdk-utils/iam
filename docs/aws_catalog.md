# `aws_catalog` Submodule <a name="`aws_catalog` Submodule" id="@cdk_utils/iam.aws_catalog"></a>



## Classes <a name="Classes" id="Classes"></a>

### AWSCatalogActions <a name="AWSCatalogActions" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions"></a>

IAM action constants for the aws-catalog service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.Initializer"></a>

```typescript
import { aws_catalog } from '@cdk_utils/iam'

new aws_catalog.AWSCatalogActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.actionGetCatalogDiscovery">actionGetCatalogDiscovery</a></code> | <code>string</code> | [Read] aws-catalog:GetCatalogDiscovery. |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.PutCatalogDiscovery">PutCatalogDiscovery</a></code> | <code>string</code> | [Write] aws-catalog:PutCatalogDiscovery. |
| <code><a href="#@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |

---

##### `actionGetCatalogDiscovery`<sup>Required</sup> <a name="actionGetCatalogDiscovery" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.actionGetCatalogDiscovery"></a>

```typescript
public readonly actionGetCatalogDiscovery: string;
```

- *Type:* string

[Read] aws-catalog:GetCatalogDiscovery.

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `PutCatalogDiscovery`<sup>Required</sup> <a name="PutCatalogDiscovery" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.PutCatalogDiscovery"></a>

```typescript
public readonly PutCatalogDiscovery: string;
```

- *Type:* string

[Write] aws-catalog:PutCatalogDiscovery.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.aws_catalog.AWSCatalogActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---


