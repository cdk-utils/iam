# `s3files_endpoint` Submodule <a name="`s3files_endpoint` Submodule" id="@cdk_utils/iam.s3files_endpoint"></a>


## Structs <a name="Structs" id="Structs"></a>

### S3filesEndpointAccessPointArnComponents <a name="S3filesEndpointAccessPointArnComponents" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents"></a>

Parsed components of a access-point ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.Initializer"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

const s3filesEndpointAccessPointArnComponents: s3files_endpoint.S3filesEndpointAccessPointArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.accessPointId">accessPointId</a></code> | <code>string</code> | The AccessPointId component. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.fileSystemId">fileSystemId</a></code> | <code>string</code> | The FileSystemId component. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `accessPointId`<sup>Required</sup> <a name="accessPointId" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.accessPointId"></a>

```typescript
public readonly accessPointId: string;
```

- *Type:* string

The AccessPointId component.

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `fileSystemId`<sup>Required</sup> <a name="fileSystemId" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.fileSystemId"></a>

```typescript
public readonly fileSystemId: string;
```

- *Type:* string

The FileSystemId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### S3filesEndpointAccessPointArnProps <a name="S3filesEndpointAccessPointArnProps" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps"></a>

Properties for building a access-point ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.Initializer"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

const s3filesEndpointAccessPointArnProps: s3files_endpoint.S3filesEndpointAccessPointArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.accessPointId">accessPointId</a></code> | <code>string</code> | The AccessPointId component of the ARN. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.fileSystemId">fileSystemId</a></code> | <code>string</code> | The FileSystemId component of the ARN. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `accessPointId`<sup>Required</sup> <a name="accessPointId" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.accessPointId"></a>

```typescript
public readonly accessPointId: string;
```

- *Type:* string

The AccessPointId component of the ARN.

---

##### `fileSystemId`<sup>Required</sup> <a name="fileSystemId" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.fileSystemId"></a>

```typescript
public readonly fileSystemId: string;
```

- *Type:* string

The FileSystemId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

### S3filesEndpointFileSystemArnComponents <a name="S3filesEndpointFileSystemArnComponents" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents"></a>

Parsed components of a file-system ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.Initializer"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

const s3filesEndpointFileSystemArnComponents: s3files_endpoint.S3filesEndpointFileSystemArnComponents = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.fileSystemId">fileSystemId</a></code> | <code>string</code> | The FileSystemId component. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `account`<sup>Required</sup> <a name="account" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

---

##### `fileSystemId`<sup>Required</sup> <a name="fileSystemId" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.fileSystemId"></a>

```typescript
public readonly fileSystemId: string;
```

- *Type:* string

The FileSystemId component.

---

##### `partition`<sup>Required</sup> <a name="partition" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

---

##### `region`<sup>Required</sup> <a name="region" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnComponents.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

---

### S3filesEndpointFileSystemArnProps <a name="S3filesEndpointFileSystemArnProps" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps"></a>

Properties for building a file-system ARN.

#### Initializer <a name="Initializer" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.Initializer"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

const s3filesEndpointFileSystemArnProps: s3files_endpoint.S3filesEndpointFileSystemArnProps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.fileSystemId">fileSystemId</a></code> | <code>string</code> | The FileSystemId component of the ARN. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.account">account</a></code> | <code>string</code> | AWS account ID. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.partition">partition</a></code> | <code>string</code> | AWS partition. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.region">region</a></code> | <code>string</code> | AWS region. |

---

##### `fileSystemId`<sup>Required</sup> <a name="fileSystemId" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.fileSystemId"></a>

```typescript
public readonly fileSystemId: string;
```

- *Type:* string

The FileSystemId component of the ARN.

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.account"></a>

```typescript
public readonly account: string;
```

- *Type:* string

AWS account ID.

Defaults to "*".

---

##### `partition`<sup>Optional</sup> <a name="partition" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.partition"></a>

```typescript
public readonly partition: string;
```

- *Type:* string

AWS partition.

Defaults to "aws".

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

AWS region.

Defaults to "*".

---

## Classes <a name="Classes" id="Classes"></a>

### S3filesEndpointActions <a name="S3filesEndpointActions" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions"></a>

IAM action constants for the s3files-endpoint service.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.Initializer"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

new s3files_endpoint.S3filesEndpointActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllListActions">AllListActions</a></code> | <code>string[]</code> | All list-level actions. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllPermissionManagementActions">AllPermissionManagementActions</a></code> | <code>string[]</code> | All permission-management-level actions. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllReadActions">AllReadActions</a></code> | <code>string[]</code> | All read-level actions. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllTaggingActions">AllTaggingActions</a></code> | <code>string[]</code> | All tagging-level actions. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllWriteActions">AllWriteActions</a></code> | <code>string[]</code> | All write-level actions. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.ClientMount">ClientMount</a></code> | <code>string</code> | [Read] s3files-endpoint:ClientMount. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.ClientRootAccess">ClientRootAccess</a></code> | <code>string</code> | [Write] s3files-endpoint:ClientRootAccess. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.ClientWrite">ClientWrite</a></code> | <code>string</code> | [Write] s3files-endpoint:ClientWrite. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.SERVICE_PREFIX">SERVICE_PREFIX</a></code> | <code>string</code> | The IAM service prefix. |

---

##### `AllListActions`<sup>Required</sup> <a name="AllListActions" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllListActions"></a>

```typescript
public readonly AllListActions: string[];
```

- *Type:* string[]

All list-level actions.

---

##### `AllPermissionManagementActions`<sup>Required</sup> <a name="AllPermissionManagementActions" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllPermissionManagementActions"></a>

```typescript
public readonly AllPermissionManagementActions: string[];
```

- *Type:* string[]

All permission-management-level actions.

---

##### `AllReadActions`<sup>Required</sup> <a name="AllReadActions" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllReadActions"></a>

```typescript
public readonly AllReadActions: string[];
```

- *Type:* string[]

All read-level actions.

---

##### `AllTaggingActions`<sup>Required</sup> <a name="AllTaggingActions" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllTaggingActions"></a>

```typescript
public readonly AllTaggingActions: string[];
```

- *Type:* string[]

All tagging-level actions.

---

##### `AllWriteActions`<sup>Required</sup> <a name="AllWriteActions" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.AllWriteActions"></a>

```typescript
public readonly AllWriteActions: string[];
```

- *Type:* string[]

All write-level actions.

---

##### `ClientMount`<sup>Required</sup> <a name="ClientMount" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.ClientMount"></a>

```typescript
public readonly ClientMount: string;
```

- *Type:* string

[Read] s3files-endpoint:ClientMount.

---

##### `ClientRootAccess`<sup>Required</sup> <a name="ClientRootAccess" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.ClientRootAccess"></a>

```typescript
public readonly ClientRootAccess: string;
```

- *Type:* string

[Write] s3files-endpoint:ClientRootAccess.

---

##### `ClientWrite`<sup>Required</sup> <a name="ClientWrite" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.ClientWrite"></a>

```typescript
public readonly ClientWrite: string;
```

- *Type:* string

[Write] s3files-endpoint:ClientWrite.

---

##### `SERVICE_PREFIX`<sup>Required</sup> <a name="SERVICE_PREFIX" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointActions.property.SERVICE_PREFIX"></a>

```typescript
public readonly SERVICE_PREFIX: string;
```

- *Type:* string

The IAM service prefix.

---

### S3filesEndpointConditions <a name="S3filesEndpointConditions" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions"></a>

Condition key constants and builders for s3files-endpoint.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.Initializer"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

new s3files_endpoint.S3filesEndpointConditions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.resourceTag">resourceTag</a></code> | Generates a condition block for `aws:ResourceTag/${TagKey}`. |

---

##### `resourceTag` <a name="resourceTag" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.resourceTag"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

s3files_endpoint.S3filesEndpointConditions.resourceTag(value: string)
```

Generates a condition block for `aws:ResourceTag/${TagKey}`.

###### `value`<sup>Required</sup> <a name="value" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.resourceTag.parameter.value"></a>

- *Type:* string

---


#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ACCESS_POINT_ARN">ACCESS_POINT_ARN</a></code> | <code>string</code> | Condition key: s3files:AccessPointArn (ARN). |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ACCESSED_VIA_MOUNT_TARGET">ACCESSED_VIA_MOUNT_TARGET</a></code> | <code>string</code> | Condition key: s3files:AccessedViaMountTarget (Bool). |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ACCESSED_VIA_REGIONAL_ENDPOINT">ACCESSED_VIA_REGIONAL_ENDPOINT</a></code> | <code>string</code> | Condition key: s3files:AccessedViaRegionalEndpoint (Bool). |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.AWS_RESOURCE_TAG">AWS_RESOURCE_TAG</a></code> | <code>string</code> | Condition key: aws:ResourceTag/${TagKey} (String). |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ClientMountConditionKeys">ClientMountConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ClientMount action. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ClientRootAccessConditionKeys">ClientRootAccessConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ClientRootAccess action. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ClientWriteConditionKeys">ClientWriteConditionKeys</a></code> | <code>string[]</code> | Condition keys applicable to the ClientWrite action. |

---

##### `ACCESS_POINT_ARN`<sup>Required</sup> <a name="ACCESS_POINT_ARN" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ACCESS_POINT_ARN"></a>

```typescript
public readonly ACCESS_POINT_ARN: string;
```

- *Type:* string

Condition key: s3files:AccessPointArn (ARN).

---

##### `ACCESSED_VIA_MOUNT_TARGET`<sup>Required</sup> <a name="ACCESSED_VIA_MOUNT_TARGET" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ACCESSED_VIA_MOUNT_TARGET"></a>

```typescript
public readonly ACCESSED_VIA_MOUNT_TARGET: string;
```

- *Type:* string

Condition key: s3files:AccessedViaMountTarget (Bool).

---

##### `ACCESSED_VIA_REGIONAL_ENDPOINT`<sup>Required</sup> <a name="ACCESSED_VIA_REGIONAL_ENDPOINT" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ACCESSED_VIA_REGIONAL_ENDPOINT"></a>

```typescript
public readonly ACCESSED_VIA_REGIONAL_ENDPOINT: string;
```

- *Type:* string

Condition key: s3files:AccessedViaRegionalEndpoint (Bool).

---

##### `AWS_RESOURCE_TAG`<sup>Required</sup> <a name="AWS_RESOURCE_TAG" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.AWS_RESOURCE_TAG"></a>

```typescript
public readonly AWS_RESOURCE_TAG: string;
```

- *Type:* string

Condition key: aws:ResourceTag/${TagKey} (String).

---

##### `ClientMountConditionKeys`<sup>Required</sup> <a name="ClientMountConditionKeys" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ClientMountConditionKeys"></a>

```typescript
public readonly ClientMountConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ClientMount action.

---

##### `ClientRootAccessConditionKeys`<sup>Required</sup> <a name="ClientRootAccessConditionKeys" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ClientRootAccessConditionKeys"></a>

```typescript
public readonly ClientRootAccessConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ClientRootAccess action.

---

##### `ClientWriteConditionKeys`<sup>Required</sup> <a name="ClientWriteConditionKeys" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointConditions.property.ClientWriteConditionKeys"></a>

```typescript
public readonly ClientWriteConditionKeys: string[];
```

- *Type:* string[]

Condition keys applicable to the ClientWrite action.

---

### S3filesEndpointResources <a name="S3filesEndpointResources" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources"></a>

ARN builders, validators, and parsers for s3files-endpoint resources.

#### Initializers <a name="Initializers" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.Initializer"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

new s3files_endpoint.S3filesEndpointResources()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.accessPoint">accessPoint</a></code> | Builds an ARN for the access-point resource. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.fileSystem">fileSystem</a></code> | Builds an ARN for the file-system resource. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.isValidAccessPointArn">isValidAccessPointArn</a></code> | Validates whether a string is a valid ARN for the access-point resource. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.isValidFileSystemArn">isValidFileSystemArn</a></code> | Validates whether a string is a valid ARN for the file-system resource. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.parseAccessPointArn">parseAccessPointArn</a></code> | Parses a access-point ARN into its components. |
| <code><a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.parseFileSystemArn">parseFileSystemArn</a></code> | Parses a file-system ARN into its components. |

---

##### `accessPoint` <a name="accessPoint" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.accessPoint"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

s3files_endpoint.S3filesEndpointResources.accessPoint(props: S3filesEndpointAccessPointArnProps)
```

Builds an ARN for the access-point resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.accessPoint.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointAccessPointArnProps">S3filesEndpointAccessPointArnProps</a>

---

##### `fileSystem` <a name="fileSystem" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.fileSystem"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

s3files_endpoint.S3filesEndpointResources.fileSystem(props: S3filesEndpointFileSystemArnProps)
```

Builds an ARN for the file-system resource.

###### `props`<sup>Required</sup> <a name="props" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.fileSystem.parameter.props"></a>

- *Type:* <a href="#@cdk_utils/iam.s3files_endpoint.S3filesEndpointFileSystemArnProps">S3filesEndpointFileSystemArnProps</a>

---

##### `isValidAccessPointArn` <a name="isValidAccessPointArn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.isValidAccessPointArn"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

s3files_endpoint.S3filesEndpointResources.isValidAccessPointArn(arn: string)
```

Validates whether a string is a valid ARN for the access-point resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.isValidAccessPointArn.parameter.arn"></a>

- *Type:* string

---

##### `isValidFileSystemArn` <a name="isValidFileSystemArn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.isValidFileSystemArn"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

s3files_endpoint.S3filesEndpointResources.isValidFileSystemArn(arn: string)
```

Validates whether a string is a valid ARN for the file-system resource.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.isValidFileSystemArn.parameter.arn"></a>

- *Type:* string

---

##### `parseAccessPointArn` <a name="parseAccessPointArn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.parseAccessPointArn"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

s3files_endpoint.S3filesEndpointResources.parseAccessPointArn(arn: string)
```

Parses a access-point ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.parseAccessPointArn.parameter.arn"></a>

- *Type:* string

---

##### `parseFileSystemArn` <a name="parseFileSystemArn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.parseFileSystemArn"></a>

```typescript
import { s3files_endpoint } from '@cdk_utils/iam'

s3files_endpoint.S3filesEndpointResources.parseFileSystemArn(arn: string)
```

Parses a file-system ARN into its components.

###### `arn`<sup>Required</sup> <a name="arn" id="@cdk_utils/iam.s3files_endpoint.S3filesEndpointResources.parseFileSystemArn.parameter.arn"></a>

- *Type:* string

---




