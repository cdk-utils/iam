# `elasticfilesystem_endpoint` Submodule <a name="`elasticfilesystem_endpoint` Submodule" id="@cdk_utils/iam.elasticfilesystem_endpoint"></a>


## Structs <a name="Structs" id="Structs"></a>

### ElasticfilesystemEndpointAccessPointArnComponents <a name="ElasticfilesystemEndpointAccessPointArnComponents" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents"></a>

Parsed components of a access-point ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.Initializer"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

const elasticfilesystemEndpointAccessPointArnComponents: elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.accessPointId">accessPointId</a></code> | <code>string</code> | The AccessPointId component. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `accessPointId`<sup>Required</sup> <a name="accessPointId" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.accessPointId"></a>

```typescript
public readonly accessPointId: string;
```

- *Type:* string

The AccessPointId component.

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ElasticfilesystemEndpointAccessPointArnProps <a name="ElasticfilesystemEndpointAccessPointArnProps" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps"></a>

Properties for building a access-point ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.Initializer"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

const elasticfilesystemEndpointAccessPointArnProps: elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.accessPointId">accessPointId</a></code> | <code>string</code> | The AccessPointId component of the ARN. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `accessPointId`<sup>Required</sup> <a name="accessPointId" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.accessPointId"></a>

```typescript
public readonly accessPointId: string;
```

- *Type:* string

The AccessPointId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### ElasticfilesystemEndpointFileSystemArnComponents <a name="ElasticfilesystemEndpointFileSystemArnComponents" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents"></a>

Parsed components of a file-system ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.Initializer"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

const elasticfilesystemEndpointFileSystemArnComponents: elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.fileSystemId">fileSystemId</a></code> | <code>string</code> | The FileSystemId component. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `fileSystemId`<sup>Required</sup> <a name="fileSystemId" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.fileSystemId"></a>

```typescript
public readonly fileSystemId: string;
```

- *Type:* string

The FileSystemId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### ElasticfilesystemEndpointFileSystemArnProps <a name="ElasticfilesystemEndpointFileSystemArnProps" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps"></a>

Properties for building a file-system ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.Initializer"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

const elasticfilesystemEndpointFileSystemArnProps: elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.fileSystemId">fileSystemId</a></code> | <code>string</code> | The FileSystemId component of the ARN. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `fileSystemId`<sup>Required</sup> <a name="fileSystemId" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.fileSystemId"></a>

```typescript
public readonly fileSystemId: string;
```

- *Type:* string

The FileSystemId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### ElasticfilesystemEndpointActions <a name="ElasticfilesystemEndpointActions" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions"></a>

IAM action constants for the elasticfilesystem-endpoint service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.Initializer"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

new elasticfilesystem_endpoint.ElasticfilesystemEndpointActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.ClientMount">ClientMount</a></code> | <code>string</code> | [Read] elasticfilesystem-endpoint:ClientMount. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.ClientRootAccess">ClientRootAccess</a></code> | <code>string</code> | [Write] elasticfilesystem-endpoint:ClientRootAccess. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.ClientWrite">ClientWrite</a></code> | <code>string</code> | [Write] elasticfilesystem-endpoint:ClientWrite. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `ClientMount`<sup>Required</sup> <a name="ClientMount" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.ClientMount"></a>

```typescript
public readonly ClientMount: string;
```

- *Type:* string

[Read] elasticfilesystem-endpoint:ClientMount.

---

##### `ClientRootAccess`<sup>Required</sup> <a name="ClientRootAccess" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.ClientRootAccess"></a>

```typescript
public readonly ClientRootAccess: string;
```

- *Type:* string

[Write] elasticfilesystem-endpoint:ClientRootAccess.

---

##### `ClientWrite`<sup>Required</sup> <a name="ClientWrite" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.ClientWrite"></a>

```typescript
public readonly ClientWrite: string;
```

- *Type:* string

[Write] elasticfilesystem-endpoint:ClientWrite.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

### ElasticfilesystemEndpointConditions <a name="ElasticfilesystemEndpointConditions" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions"></a>

Condition key constants and builders for elasticfilesystem-endpoint.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.Initializer"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

new elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.resourceTag"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.resourceTag.parameter.value"></a>

- *Type:* string

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ACCESS_POINT_ARN">ACCESS_POINT_ARN</a></code> | <code>string</code> | Condition key: elasticfilesystem:AccessPointArn (ARN). |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ACCESSED_VIA_MOUNT_TARGET">ACCESSED_VIA_MOUNT_TARGET</a></code> | <code>string</code> | Condition key: elasticfilesystem:AccessedViaMountTarget (Bool). |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ACCESSED_VIA_REGIONAL_ENDPOINT">ACCESSED_VIA_REGIONAL_ENDPOINT</a></code> | <code>string</code> | Condition key: elasticfilesystem:AccessedViaRegionalEndpoint (Bool). |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ClientMountConditionKeys">ClientMountConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ClientMount action. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ClientRootAccessConditionKeys">ClientRootAccessConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ClientRootAccess action. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ClientWriteConditionKeys">ClientWriteConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ClientWrite action. |

---

##### `ACCESS_POINT_ARN`<sup>Required</sup> <a name="ACCESS_POINT_ARN" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ACCESS_POINT_ARN"></a>

```typescript
public readonly ACCESS_POINT_ARN: string;
```

- *Type:* string

Condition key: elasticfilesystem:AccessPointArn (ARN).

---

##### `ACCESSED_VIA_MOUNT_TARGET`<sup>Required</sup> <a name="ACCESSED_VIA_MOUNT_TARGET" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ACCESSED_VIA_MOUNT_TARGET"></a>

```typescript
public readonly ACCESSED_VIA_MOUNT_TARGET: string;
```

- *Type:* string

Condition key: elasticfilesystem:AccessedViaMountTarget (Bool).

---

##### `ACCESSED_VIA_REGIONAL_ENDPOINT`<sup>Required</sup> <a name="ACCESSED_VIA_REGIONAL_ENDPOINT" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ACCESSED_VIA_REGIONAL_ENDPOINT"></a>

```typescript
public readonly ACCESSED_VIA_REGIONAL_ENDPOINT: string;
```

- *Type:* string

Condition key: elasticfilesystem:AccessedViaRegionalEndpoint (Bool).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `ClientMountConditionKeys`<sup>Required</sup> <a name="ClientMountConditionKeys" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ClientMountConditionKeys"></a>

```typescript
public readonly ClientMountConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ClientMount action.

---

##### `ClientRootAccessConditionKeys`<sup>Required</sup> <a name="ClientRootAccessConditionKeys" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ClientRootAccessConditionKeys"></a>

```typescript
public readonly ClientRootAccessConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ClientRootAccess action.

---

##### `ClientWriteConditionKeys`<sup>Required</sup> <a name="ClientWriteConditionKeys" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointConditions.property.ClientWriteConditionKeys"></a>

```typescript
public readonly ClientWriteConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ClientWrite action.

---

### ElasticfilesystemEndpointResources <a name="ElasticfilesystemEndpointResources" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources"></a>

ARN builders, validators, and parsers for elasticfilesystem-endpoint resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.Initializer"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

new elasticfilesystem_endpoint.ElasticfilesystemEndpointResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.accessPoint">accessPoint</a></code> | Builds an ARN for the access-point resource. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.fileSystem">fileSystem</a></code> | Builds an ARN for the file-system resource. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidAccessPointArn">isValidAccessPointArn</a></code> | Validates whether a string is a valid ARN for the access-point resource. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidFileSystemArn">isValidFileSystemArn</a></code> | Validates whether a string is a valid ARN for the file-system resource. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseAccessPointArn">parseAccessPointArn</a></code> | Parses a access-point ARN into its components. |
| <code><a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseFileSystemArn">parseFileSystemArn</a></code> | Parses a file-system ARN into its components. |

---

##### `accessPoint` <a name="accessPoint" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.accessPoint"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.accessPoint(props: ElasticfilesystemEndpointAccessPointArnProps)
```

Builds an ARN for the access-point resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.accessPoint.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointAccessPointArnProps">ElasticfilesystemEndpointAccessPointArnProps</a>

---

##### `fileSystem` <a name="fileSystem" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.fileSystem"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.fileSystem(props: ElasticfilesystemEndpointFileSystemArnProps)
```

Builds an ARN for the file-system resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.fileSystem.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointFileSystemArnProps">ElasticfilesystemEndpointFileSystemArnProps</a>

---

##### `isValidAccessPointArn` <a name="isValidAccessPointArn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidAccessPointArn"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidAccessPointArn(arn: string)
```

Validates whether a string is a valid ARN for the access-point resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidAccessPointArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidFileSystemArn` <a name="isValidFileSystemArn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidFileSystemArn"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidFileSystemArn(arn: string)
```

Validates whether a string is a valid ARN for the file-system resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.isValidFileSystemArn.parameter.arn"></a>

- *Type:* string

---

##### `parseAccessPointArn` <a name="parseAccessPointArn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseAccessPointArn"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseAccessPointArn(arn: string)
```

Parses a access-point ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseAccessPointArn.parameter.arn"></a>

- *Type:* string

---

##### `parseFileSystemArn` <a name="parseFileSystemArn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseFileSystemArn"></a>

```typescript
import { elasticfilesystem_endpoint } from '@cdk_utils/iam'

elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseFileSystemArn(arn: string)
```

Parses a file-system ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.elasticfilesystem_endpoint.ElasticfilesystemEndpointResources.parseFileSystemArn.parameter.arn"></a>

- *Type:* string

---




