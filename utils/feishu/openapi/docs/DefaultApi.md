# DefaultApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**openApisAuthV3AppAccessTokenInternalPost**](#openapisauthv3appaccesstokeninternalpost) | **POST** /open-apis/auth/v3/app_access_token/internal | 自建应用获取 app_access_token|
|[**openApisAuthV3AppAccessTokenPost**](#openapisauthv3appaccesstokenpost) | **POST** /open-apis/auth/v3/app_access_token | 商店应用获取 app_access_token|
|[**openApisAuthV3AppTicketResendPost**](#openapisauthv3appticketresendpost) | **POST** /open-apis/auth/v3/app_ticket/resend | 重新获取 app_ticket|
|[**openApisAuthV3TenantAccessTokenInternalPost**](#openapisauthv3tenantaccesstokeninternalpost) | **POST** /open-apis/auth/v3/tenant_access_token/internal | 自建应用获取 tenant_access_token|
|[**openApisAuthV3TenantAccessTokenPost**](#openapisauthv3tenantaccesstokenpost) | **POST** /open-apis/auth/v3/tenant_access_token | 商店应用获取 tenant_access_token|
|[**openApisAuthenV1AccessTokenPost**](#openapisauthenv1accesstokenpost) | **POST** /open-apis/authen/v1/access_token | 获取 user_access_token|
|[**openApisAuthenV1RefreshAccessTokenPost**](#openapisauthenv1refreshaccesstokenpost) | **POST** /open-apis/authen/v1/refresh_access_token | 刷新 user_access_token|
|[**openApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch**](#openapisdocxv1documentsdocumentidblocksbatchupdatepatch) | **PATCH** /open-apis/docx/v1/documents/{document_id}/blocks/batch_update | 批量更新块|
|[**openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDelete**](#openapisdocxv1documentsdocumentidblocksblockidchildrenbatchdeletedelete) | **DELETE** /open-apis/docx/v1/documents/{document_id}/blocks/{block_id}/children/batch_delete | 删除块|
|[**openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet**](#openapisdocxv1documentsdocumentidblocksblockidchildrenget) | **GET** /open-apis/docx/v1/documents/{document_id}/blocks/{block_id}/children | 获取所有子块|
|[**openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost**](#openapisdocxv1documentsdocumentidblocksblockidchildrenpost) | **POST** /open-apis/docx/v1/documents/{document_id}/blocks/{block_id}/children | 创建块|
|[**openApisDocxV1DocumentsDocumentIdBlocksBlockIdGet**](#openapisdocxv1documentsdocumentidblocksblockidget) | **GET** /open-apis/docx/v1/documents/{document_id}/blocks/{block_id} | 获取块|
|[**openApisDocxV1DocumentsDocumentIdBlocksBlockIdPatch**](#openapisdocxv1documentsdocumentidblocksblockidpatch) | **PATCH** /open-apis/docx/v1/documents/{document_id}/blocks/{block_id} | 更新块|
|[**openApisDocxV1DocumentsDocumentIdBlocksGet**](#openapisdocxv1documentsdocumentidblocksget) | **GET** /open-apis/docx/v1/documents/{document_id}/blocks | 获取文档所有块|
|[**openApisDocxV1DocumentsDocumentIdGet**](#openapisdocxv1documentsdocumentidget) | **GET** /open-apis/docx/v1/documents/{document_id} | 获取文档基本信息|
|[**openApisDocxV1DocumentsDocumentIdRawContentGet**](#openapisdocxv1documentsdocumentidrawcontentget) | **GET** /open-apis/docx/v1/documents/{document_id}/raw_content | 获取文档纯文本内容|
|[**openApisDocxV1DocumentsPost**](#openapisdocxv1documentspost) | **POST** /open-apis/docx/v1/documents | 创建文档|
|[**openApisWikiV2SpacesGet**](#openapiswikiv2spacesget) | **GET** /open-apis/wiki/v2/spaces | 获取知识空间列表|
|[**openApisWikiV2SpacesGetNodeGet**](#openapiswikiv2spacesgetnodeget) | **GET** /open-apis/wiki/v2/spaces/get_node | 获取知识空间节点信息|
|[**openApisWikiV2SpacesGetNodeGet_0**](#openapiswikiv2spacesgetnodeget_0) | **GET** /open-apis/wiki/v2/spaces/get_node | 获取知识空间节点信息|
|[**openApisWikiV2SpacesGetNodeGet_1**](#openapiswikiv2spacesgetnodeget_1) | **GET** /open-apis/wiki/v2/spaces/get_node | 获取知识空间节点信息|
|[**openApisWikiV2SpacesGet_0**](#openapiswikiv2spacesget_0) | **GET** /open-apis/wiki/v2/spaces | 获取知识空间列表|
|[**openApisWikiV2SpacesGet_1**](#openapiswikiv2spacesget_1) | **GET** /open-apis/wiki/v2/spaces | 获取知识空间列表|
|[**openApisWikiV2SpacesPost**](#openapiswikiv2spacespost) | **POST** /open-apis/wiki/v2/spaces | 创建知识空间|
|[**openApisWikiV2SpacesPost_0**](#openapiswikiv2spacespost_0) | **POST** /open-apis/wiki/v2/spaces | 创建知识空间|
|[**openApisWikiV2SpacesPost_1**](#openapiswikiv2spacespost_1) | **POST** /open-apis/wiki/v2/spaces | 创建知识空间|
|[**openApisWikiV2SpacesSpaceIdGet**](#openapiswikiv2spacesspaceidget) | **GET** /open-apis/wiki/v2/spaces/{space_id} | 获取知识空间信息|
|[**openApisWikiV2SpacesSpaceIdGet_0**](#openapiswikiv2spacesspaceidget_0) | **GET** /open-apis/wiki/v2/spaces/{space_id} | 获取知识空间信息|
|[**openApisWikiV2SpacesSpaceIdGet_1**](#openapiswikiv2spacesspaceidget_1) | **GET** /open-apis/wiki/v2/spaces/{space_id} | 获取知识空间信息|
|[**openApisWikiV2SpacesSpaceIdNodesGet**](#openapiswikiv2spacesspaceidnodesget) | **GET** /open-apis/wiki/v2/spaces/{space_id}/nodes | 获取知识空间子节点列表|
|[**openApisWikiV2SpacesSpaceIdNodesGet_0**](#openapiswikiv2spacesspaceidnodesget_0) | **GET** /open-apis/wiki/v2/spaces/{space_id}/nodes | 获取知识空间子节点列表|
|[**openApisWikiV2SpacesSpaceIdNodesGet_1**](#openapiswikiv2spacesspaceidnodesget_1) | **GET** /open-apis/wiki/v2/spaces/{space_id}/nodes | 获取知识空间子节点列表|
|[**openApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost**](#openapiswikiv2spacesspaceidnodesnodetokencopypost) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes/{node_token}/copy | 创建知识空间节点副本|
|[**openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost**](#openapiswikiv2spacesspaceidnodesnodetokenmovepost) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes/{node_token}/move | 移动知识空间节点|
|[**openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_0**](#openapiswikiv2spacesspaceidnodesnodetokenmovepost_0) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes/{node_token}/move | 移动知识空间节点|
|[**openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_1**](#openapiswikiv2spacesspaceidnodesnodetokenmovepost_1) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes/{node_token}/move | 移动知识空间节点|
|[**openApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePost**](#openapiswikiv2spacesspaceidnodesnodetokenupdatetitlepost) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes/{node_token}/update_title | 更新知识空间节点标题|
|[**openApisWikiV2SpacesSpaceIdNodesPost**](#openapiswikiv2spacesspaceidnodespost) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes | 创建知识空间节点|
|[**openApisWikiV2SpacesSpaceIdNodesPost_0**](#openapiswikiv2spacesspaceidnodespost_0) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes | 创建知识空间节点|
|[**openApisWikiV2SpacesSpaceIdNodesPost_1**](#openapiswikiv2spacesspaceidnodespost_1) | **POST** /open-apis/wiki/v2/spaces/{space_id}/nodes | 创建知识空间节点|

# **openApisAuthV3AppAccessTokenInternalPost**
> OpenApisAuthV3AppAccessTokenInternalPost200Response openApisAuthV3AppAccessTokenInternalPost()

自建应用通过此接口获取`app_access_token`。  **说明：** `app_access_token` 的最大有效期是 2 小时。如果在有效期小于 30 分钟的情况下，调用本接口，会返回一个新的 `app_access_token`，这会同时存在两个有效的 `app_access_token`。  ### 错误码  有关错误码的详细介绍，请参考[通用错误码](https://open.feishu.cn/document/ukTMukTMukTM/ugjM14COyUjL4ITN)介绍。

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisAuthV3AppAccessTokenInternalPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisAuthV3AppAccessTokenInternalPostRequest: OpenApisAuthV3AppAccessTokenInternalPostRequest; // (optional)

const { status, data } = await apiInstance.openApisAuthV3AppAccessTokenInternalPost(
    authorization,
    contentType,
    openApisAuthV3AppAccessTokenInternalPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisAuthV3AppAccessTokenInternalPostRequest** | **OpenApisAuthV3AppAccessTokenInternalPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisAuthV3AppAccessTokenInternalPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisAuthV3AppAccessTokenPost**
> OpenApisAuthV3AppAccessTokenInternalPost200Response openApisAuthV3AppAccessTokenPost()

商店应用通过此接口获取`app_access_token`。  **说明：** `app_access_token` 的最大有效期是 2 小时。如果在有效期小于 30 分钟的情况下，调用本接口，会返回一个新的 `app_access_token`，这会同时存在两个有效的 `app_access_token`。  ### 错误码  有关错误码的详细介绍，请参考[通用错误码](https://open.feishu.cn/document/ukTMukTMukTM/ugjM14COyUjL4ITN)介绍。

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisAuthV3AppAccessTokenPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisAuthV3AppAccessTokenPostRequest: OpenApisAuthV3AppAccessTokenPostRequest; // (optional)

const { status, data } = await apiInstance.openApisAuthV3AppAccessTokenPost(
    authorization,
    contentType,
    openApisAuthV3AppAccessTokenPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisAuthV3AppAccessTokenPostRequest** | **OpenApisAuthV3AppAccessTokenPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisAuthV3AppAccessTokenInternalPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisAuthV3AppTicketResendPost**
> OpenApisAuthV3AppTicketResendPost200Response openApisAuthV3AppTicketResendPost()

飞书开放平台每隔 1 小时会给应用推送一次最新的 `app_ticket`，应用也可以主动调用此接口，触发飞书开放平台进行即时推送。  ### 错误码  有关错误码的详细介绍，请参考[通用错误码](https://open.feishu.cn/document/ukTMukTMukTM/ugjM14COyUjL4ITN)介绍。

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisAuthV3AppTicketResendPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisAuthV3AppTicketResendPostRequest: OpenApisAuthV3AppTicketResendPostRequest; // (optional)

const { status, data } = await apiInstance.openApisAuthV3AppTicketResendPost(
    authorization,
    contentType,
    openApisAuthV3AppTicketResendPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisAuthV3AppTicketResendPostRequest** | **OpenApisAuthV3AppTicketResendPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisAuthV3AppTicketResendPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisAuthV3TenantAccessTokenInternalPost**
> OpenApisAuthV3TenantAccessTokenInternalPost200Response openApisAuthV3TenantAccessTokenInternalPost()

### 错误码  有关错误码的详细介绍，请参考[通用错误码](https://open.feishu.cn/document/ukTMukTMukTM/ugjM14COyUjL4ITN)介绍。

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisAuthV3TenantAccessTokenInternalPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisAuthV3TenantAccessTokenInternalPostRequest: OpenApisAuthV3TenantAccessTokenInternalPostRequest; // (optional)

const { status, data } = await apiInstance.openApisAuthV3TenantAccessTokenInternalPost(
    authorization,
    contentType,
    openApisAuthV3TenantAccessTokenInternalPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisAuthV3TenantAccessTokenInternalPostRequest** | **OpenApisAuthV3TenantAccessTokenInternalPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisAuthV3TenantAccessTokenInternalPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisAuthV3TenantAccessTokenPost**
> OpenApisAuthV3TenantAccessTokenInternalPost200Response openApisAuthV3TenantAccessTokenPost()

商店应用通过此接口获取`tenant_access_token`。  **说明** **：** `tenant_access_token` 的最大有效期是 2 小时。如果在有效期小于 30 分钟的情况下，调用本接口，会返回一个新的 `tenant_access_token`，这会同时存在两个有效的 `tenant_access_token`。  ### 错误码  有关错误码的详细介绍，请参考[通用错误码](https://open.feishu.cn/document/ukTMukTMukTM/ugjM14COyUjL4ITN)介绍。

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisAuthV3TenantAccessTokenPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisAuthV3TenantAccessTokenPostRequest: OpenApisAuthV3TenantAccessTokenPostRequest; // (optional)

const { status, data } = await apiInstance.openApisAuthV3TenantAccessTokenPost(
    authorization,
    contentType,
    openApisAuthV3TenantAccessTokenPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisAuthV3TenantAccessTokenPostRequest** | **OpenApisAuthV3TenantAccessTokenPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisAuthV3TenantAccessTokenInternalPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisAuthenV1AccessTokenPost**
> OpenApisAuthenV1AccessTokenPost200Response openApisAuthenV1AccessTokenPost()

根据[登录预授权码](https://open.feishu.cn/document/ukTMukTMukTM/ukzN4UjL5cDO14SO3gTN) code 获取 `user_access_token`。  本接口用于网页应用免登录应用场景，小程序应用获取 user_access_token 的方法，请参考小程序应用提供的 [code2session](https://open.feishu.cn/document/uYjL24iN/ukjM04SOyQjL5IDN) 接口。  字段权限要求：该接口返回体中存在下列敏感字段，仅当开启对应的权限后才会返回；如果无需获取这些字段，则不建议申请  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisAuthenV1AccessTokenPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisAuthenV1AccessTokenPostRequest: OpenApisAuthenV1AccessTokenPostRequest; // (optional)

const { status, data } = await apiInstance.openApisAuthenV1AccessTokenPost(
    authorization,
    contentType,
    openApisAuthenV1AccessTokenPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisAuthenV1AccessTokenPostRequest** | **OpenApisAuthenV1AccessTokenPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisAuthenV1AccessTokenPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisAuthenV1RefreshAccessTokenPost**
> OpenApisAuthenV1RefreshAccessTokenPost200Response openApisAuthenV1RefreshAccessTokenPost()

`user_access_token` 的最大有效期是 6900 秒。当 `user_access_token` 过期时，可以调用本接口获取新的 `user_access_token`。  字段权限要求 ：该接口返回体中存在下列敏感字段，仅当开启对应的权限后才会返回；如果无需获取这些字段，则不建议申请  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisAuthenV1RefreshAccessTokenPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisAuthenV1RefreshAccessTokenPostRequest: OpenApisAuthenV1RefreshAccessTokenPostRequest; // (optional)

const { status, data } = await apiInstance.openApisAuthenV1RefreshAccessTokenPost(
    authorization,
    contentType,
    openApisAuthenV1RefreshAccessTokenPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisAuthenV1RefreshAccessTokenPostRequest** | **OpenApisAuthenV1RefreshAccessTokenPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisAuthenV1RefreshAccessTokenPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch**
> OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200Response openApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch()

批量更新块的富文本内容。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcnMiwAKCiE6oQEkPyhvmmQEe)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 3 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 400        | 1770035 | resource count exceed limit          | 当前请求中资源的数目超限，请拆分成多次请求。各类资源上限为：ChatCard 200 张，File 200 个，MentionDoc 200 个，MentionUser 200 个，Image 20 张，ISV 20 个，Sheet 5 篇，Bitable 5 篇。 | | 400        | 1770038 | resource not found                   | 未查询到插入的资源或资源无权限插入，请检查资源标识是否正确。 | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatchRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let documentRevisionId: string; //操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 (optional) (default to undefined)
let clientToken: string; //操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。 (optional) (default to undefined)
let userIdType: string; //  用户 ID 类型  示例值：\"open_id\"  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID (optional) (default to undefined)
let openApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatchRequest: OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatchRequest; // (optional)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch(
    documentId,
    authorization,
    contentType,
    documentRevisionId,
    clientToken,
    userIdType,
    openApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatchRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatchRequest** | **OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatchRequest**|  | |
| **documentId** | [**string**] | 文档的唯一标识 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **documentRevisionId** | [**string**] | 操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 | (optional) defaults to undefined|
| **clientToken** | [**string**] | 操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。 | (optional) defaults to undefined|
| **userIdType** | [**string**] |   用户 ID 类型  示例值：\&quot;open_id\&quot;  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDelete**
> OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDelete200Response openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDelete()

指定需要操作的块，删除其指定范围的子块。如果操作成功，接口将返回应用删除操作后的文档版本号。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcngCsscGk0WacO258mYDgM6b)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 3 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDeleteRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识 (default to undefined)
let blockId: string; //父 Block 的唯一标识 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let documentRevisionId: string; //操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 (optional) (default to undefined)
let clientToken: string; //操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。  示例值：\"fe599b60-450f-46ff-b2ef-9f6675625b97\" (optional) (default to undefined)
let openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDeleteRequest: OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDeleteRequest; // (optional)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDelete(
    documentId,
    blockId,
    authorization,
    contentType,
    documentRevisionId,
    clientToken,
    openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDeleteRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDeleteRequest** | **OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDeleteRequest**|  | |
| **documentId** | [**string**] | 文档的唯一标识 | defaults to undefined|
| **blockId** | [**string**] | 父 Block 的唯一标识 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **documentRevisionId** | [**string**] | 操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 | (optional) defaults to undefined|
| **clientToken** | [**string**] | 操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。  示例值：\&quot;fe599b60-450f-46ff-b2ef-9f6675625b97\&quot; | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenBatchDeleteDelete200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet**
> OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet200Response openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet()

给定一个指定版本的文档，并指定需要操作的块，分页遍历其所有子块富文本内容 。如果不指定版本，则会默认查询最新版本。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcnE2UK2yY0gEGK8nBMPtB0vd)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 5 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |    

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识 (default to undefined)
let blockId: string; //Block 的唯一标识 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let documentRevisionId: string; //  操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 (optional) (default to undefined)
let pageSize: string; //  分页大小  示例值：500  默认值：500  数据校验规则：  最大值：500 (optional) (default to undefined)
let userIdType: string; //  用户 ID 类型  示例值：\"open_id\"  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID (optional) (default to undefined)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet(
    documentId,
    blockId,
    authorization,
    contentType,
    documentRevisionId,
    pageToken,
    pageSize,
    userIdType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **documentId** | [**string**] | 文档的唯一标识 | defaults to undefined|
| **blockId** | [**string**] | Block 的唯一标识 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **documentRevisionId** | [**string**] |   操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 | (optional) defaults to undefined|
| **pageSize** | [**string**] |   分页大小  示例值：500  默认值：500  数据校验规则：  最大值：500 | (optional) defaults to undefined|
| **userIdType** | [**string**] |   用户 ID 类型  示例值：\&quot;open_id\&quot;  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost**
> OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost200Response openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost()

指定需要操作的块，为其创建一批子块，并插入到指定位置。如果操作成功，接口将返回新创建子块的富文本内容。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcnm0ooUe0s20GwwVB3a05rtb)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 3 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 400        | 1770035 | resource count exceed limit          | 当前请求中资源的数目超限，请拆分成多次请求。各类资源上限为：ChatCard 200 张，File 200 个，MentionDoc 200 个，MentionUser 200 个，Image 20 张，ISV 20 个，Sheet 5 篇，Bitable 5 篇。 | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           | | 400        | 1770038 | resource not found                   | 未查询到插入的资源或资源无权限插入，请检查资源标识是否正确。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识 (default to undefined)
let blockId: string; //Block 的唯一标识 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let documentRevisionId: string; //操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 (optional) (default to undefined)
let clientToken: string; //操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。 (optional) (default to undefined)
let userIdType: string; //  用户 ID 类型  示例值：\"open_id\"  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID (optional) (default to undefined)
let openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest: OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest; // (optional)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost(
    documentId,
    blockId,
    authorization,
    contentType,
    documentRevisionId,
    clientToken,
    userIdType,
    openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest** | **OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest**|  | |
| **documentId** | [**string**] | 文档的唯一标识 | defaults to undefined|
| **blockId** | [**string**] | Block 的唯一标识 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **documentRevisionId** | [**string**] | 操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 | (optional) defaults to undefined|
| **clientToken** | [**string**] | 操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。 | (optional) defaults to undefined|
| **userIdType** | [**string**] |   用户 ID 类型  示例值：\&quot;open_id\&quot;  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdBlocksBlockIdGet**
> OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdGet200Response openApisDocxV1DocumentsDocumentIdBlocksBlockIdGet()

获取指定块的富文本内容。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnamKaccZKqIMopnREJCZUMe#doxcnWEMWYAg2YMkEq0SZXHzaih)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 5 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |    

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识 (default to undefined)
let blockId: string; //Block 的唯一标识 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let documentRevisionId: number; //查询的文档版本，-1表示文档最新版本。若此时查询的版本为文档最新版本，则需要持有文档的阅读权限；若此时查询的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 (optional) (default to undefined)
let userIdType: string; //用户 ID 类型  示例值：\"open_id\"  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID (optional) (default to undefined)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdBlocksBlockIdGet(
    documentId,
    blockId,
    authorization,
    contentType,
    documentRevisionId,
    userIdType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **documentId** | [**string**] | 文档的唯一标识 | defaults to undefined|
| **blockId** | [**string**] | Block 的唯一标识 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **documentRevisionId** | [**number**] | 查询的文档版本，-1表示文档最新版本。若此时查询的版本为文档最新版本，则需要持有文档的阅读权限；若此时查询的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 | (optional) defaults to undefined|
| **userIdType** | [**string**] | 用户 ID 类型  示例值：\&quot;open_id\&quot;  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdBlocksBlockIdPatch**
> OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatch200Response openApisDocxV1DocumentsDocumentIdBlocksBlockIdPatch()

更新指定的块。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcnEeyS0I8MMqoieIMpK7jm8g)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 3 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 400        | 1770035 | resource count exceed limit          | 当前请求中资源的数目超限，请拆分成多次请求。各类资源上限为：ChatCard 200 张，File 200 个，MentionDoc 200 个，MentionUser 200 个，Image 20 张，ISV 20 个，Sheet 5 篇，Bitable 5 篇。 | | 400        | 1770038 | resource not found                   | 未查询到插入的资源或资源无权限插入，请检查资源标识是否正确。 | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识 (default to undefined)
let blockId: string; //Block 的唯一标识 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let documentRevisionId: string; //操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 (optional) (default to undefined)
let clientToken: string; //操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。  示例值：\"0e2633a3-aa1a-4171-af9e-0768ff863566\" (optional) (default to undefined)
let userIdType: string; //用户 ID 类型  示例值：\"open_id\"  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID (optional) (default to undefined)
let openApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequest: OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequest; // (optional)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdBlocksBlockIdPatch(
    documentId,
    blockId,
    authorization,
    contentType,
    documentRevisionId,
    clientToken,
    userIdType,
    openApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequest** | **OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequest**|  | |
| **documentId** | [**string**] | 文档的唯一标识 | defaults to undefined|
| **blockId** | [**string**] | Block 的唯一标识 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **documentRevisionId** | [**string**] | 操作的文档版本，-1表示文档最新版本。若此时操作的版本为文档最新版本，则需要持有文档的阅读权限；若此时操作的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 | (optional) defaults to undefined|
| **clientToken** | [**string**] | 操作的唯一标识，与接口返回值的 client_token 相对应，用于幂等的进行更新操作。此值为空表示将发起一次新的请求，此值非空表示幂等的进行更新操作。  示例值：\&quot;0e2633a3-aa1a-4171-af9e-0768ff863566\&quot; | (optional) defaults to undefined|
| **userIdType** | [**string**] | 用户 ID 类型  示例值：\&quot;open_id\&quot;  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatch200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdBlocksGet**
> OpenApisDocxV1DocumentsDocumentIdBlocksGet200Response openApisDocxV1DocumentsDocumentIdBlocksGet()

获取文档所有块的富文本内容并分页返回。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnamKaccZKqIMopnREJCZUMe#doxcn6AkCE2AUUm2WwxID7lS7Xc)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 5 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           | 

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let pageSize: string; //  分页大小  示例值：500  默认值：500  数据校验规则：  最大值：500 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\"aw7DoMKBFMOGwqHCrcO8w6jCmMOvw6ILeADCvsKNw57Di8O5XGV3LG4_w5HCqhFxSnDCrCzCn0BgZcOYUg85EMOYcEAcwqYOw4ojw5QFwofCu8KoIMO3K8Ktw4IuNMOBBHNYw4bCgCV3U1zDu8K-J8KSR8Kgw7Y0fsKZdsKvW3d9w53DnkHDrcO5bDkYwrvDisOEPcOtVFJ-I03CnsOILMOoAmLDknd6dsKqG1bClAjDuS3CvcOTwo7Dg8OrwovDsRdqIcKxw5HDohTDtXN9w5rCkWo\" (optional) (default to undefined)
let documentRevisionId: string; //  查询的文档版本，-1表示文档最新版本。若此时查询的版本为文档最新版本，则需要持有文档的阅读权限；若此时查询的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 (optional) (default to undefined)
let userIdType: string; //  用户 ID 类型  示例值：\"open_id\"  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID (optional) (default to undefined)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdBlocksGet(
    documentId,
    authorization,
    contentType,
    pageSize,
    pageToken,
    documentRevisionId,
    userIdType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **documentId** | [**string**] | 文档的唯一标识 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **pageSize** | [**string**] |   分页大小  示例值：500  默认值：500  数据校验规则：  最大值：500 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\&quot;aw7DoMKBFMOGwqHCrcO8w6jCmMOvw6ILeADCvsKNw57Di8O5XGV3LG4_w5HCqhFxSnDCrCzCn0BgZcOYUg85EMOYcEAcwqYOw4ojw5QFwofCu8KoIMO3K8Ktw4IuNMOBBHNYw4bCgCV3U1zDu8K-J8KSR8Kgw7Y0fsKZdsKvW3d9w53DnkHDrcO5bDkYwrvDisOEPcOtVFJ-I03CnsOILMOoAmLDknd6dsKqG1bClAjDuS3CvcOTwo7Dg8OrwovDsRdqIcKxw5HDohTDtXN9w5rCkWo\&quot; | (optional) defaults to undefined|
| **documentRevisionId** | [**string**] |   查询的文档版本，-1表示文档最新版本。若此时查询的版本为文档最新版本，则需要持有文档的阅读权限；若此时查询的版本为文档的历史版本，则需要持有文档的编辑权限。  示例值：-1  默认值：-1  数据校验规则：  最小值：-1 | (optional) defaults to undefined|
| **userIdType** | [**string**] |   用户 ID 类型  示例值：\&quot;open_id\&quot;  可选值有：  open_id：标识一个用户在某个应用中的身份。同一个用户在不同应用中的 Open ID 不同。了解更多：如何获取 Open ID union_id：标识一个用户在某个应用开发商下的身份。同一用户在同一开发商下的应用中的 Union ID 是相同的，在不同开发商下的应用中的 Union ID 是不同的。通过 Union ID，应用开发商可以把同个用户在多个应用中的身份关联起来。了解更多：如何获取 Union ID？ user_id：标识一个用户在某个租户内的身份。同一个用户在租户 A 和租户 B 内的 User ID 是不同的。在同一个租户内，一个用户的 User ID 在所有应用（包括商店应用）中都保持一致。User ID 主要用于在不同的应用间打通用户数据。了解更多：如何获取 User ID？ 默认值：open_id  当值为 user_id，字段权限要求：  获取用户 user ID | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdBlocksGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdGet**
> OpenApisDocxV1DocumentsDocumentIdGet200Response openApisDocxV1DocumentsDocumentIdGet()

获取文档最新版本号、标题等  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcnWKAE4aSaIU4GcdLInSaVde)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 5 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //文档的唯一标识  示例值：\"doxcnePuYufKa49ISjhD8Ih0ikh\"  数据校验规则：  长度范围：27 ～ 27 字符 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdGet(
    documentId,
    authorization,
    contentType
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **documentId** | [**string**] | 文档的唯一标识  示例值：\&quot;doxcnePuYufKa49ISjhD8Ih0ikh\&quot;  数据校验规则：  长度范围：27 ～ 27 字符 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsDocumentIdRawContentGet**
> OpenApisDocxV1DocumentsDocumentIdRawContentGet200Response openApisDocxV1DocumentsDocumentIdRawContentGet()

获取文档的纯文本内容。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcnQeqI4wiKIMis6GNvCOBuqg)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 5 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let documentId: string; //  文档的唯一标识  示例值：\"doxbcmEtbFrbbq10nPNu8gO1F3b\"  数据校验规则：  长度范围：27 ～ 27 字符 (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let lang: string; //  语言（用于 MentionUser 语言的选取）  示例值：0  可选值有：  0：中文 1：英文 2：日文 默认值：0 (optional) (default to undefined)

const { status, data } = await apiInstance.openApisDocxV1DocumentsDocumentIdRawContentGet(
    documentId,
    authorization,
    contentType,
    lang
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **documentId** | [**string**] |   文档的唯一标识  示例值：\&quot;doxbcmEtbFrbbq10nPNu8gO1F3b\&quot;  数据校验规则：  长度范围：27 ～ 27 字符 | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|
| **lang** | [**string**] |   语言（用于 MentionUser 语言的选取）  示例值：0  可选值有：  0：中文 1：英文 2：日文 默认值：0 | (optional) defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsDocumentIdRawContentGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisDocxV1DocumentsPost**
> OpenApisDocxV1DocumentsPost200Response openApisDocxV1DocumentsPost()

创建新版文档，文档标题和目录可选。  在调用此接口前，请仔细阅读[新版文档 OpenAPI 接口校验规则](https://bytedance.feishu.cn/docx/doxcnby5Y0yoACL3PdfZqrJEm6f#doxcnyoyCgwS8ywWwMtQr9yjZ2f)，了解相关规则及约束。  频率限制：单个应用调用频率上限为每秒 3 次。  ### 错误码  | HTTP状态码 | 错误码  | 描述                                 | 排查建议                                                     | | ---------- | ------- | ------------------------------------ | ------------------------------------------------------------ | | 400        | 1770001 | invalid param                        | 确认传入的参数是否合法                                       | | 404        | 1770002 | not found                            | 确认文档是否已被删除                                         | | 400        | 1770003 | resource deleted                     | 确认资源是否已被删除                                         | | 400        | 1770004 | too many blocks in document          | 确认文档 Block 数量是否超上限                                | | 400        | 1770005 | too deep level in document           | 确认文档 Block 层级是否超上限                                | | 400        | 1770006 | schema mismatch                      | 确认文档结构是否合法                                         | | 400        | 1770007 | too many children in block           | 确认指定 Block 的 Children 数量是否超上限                    | | 400        | 1770008 | too big file size                    | 确认上传的文件尺寸是否超上限                                 | | 400        | 1770010 | too many table column                | 确认表格列数是否超上限                                       | | 400        | 1770011 | too many table cell                  | 确认表格单元格数量是否超上限                                 | | 400        | 1770012 | too many grid column                 | 确认 Grid 列数量是否超上限                                   | | 400        | 1770013 | relation mismatch                    | 确认图片、文件等资源的关联关系是否正确，插入图片、文件需先上传素材 | | 400        | 1770014 | parent children relation mismatch    | 确认 Block 父子关系是否正确                                  | | 400        | 1770015 | single edit with multi document      | 确认 Block 所属文档与指定的 Document 是否相同                | | 400        | 1770019 | repeated blockID in document         | 确认 Document 中的 BlockID 是否有重复                        | | 400        | 1770020 | operation denied on copying document | 确认 Document 是否正在创建副本中                             | | 400        | 1770021 | too old document                     | 确认指定的 Document 版本过旧                                 | | 400        | 1770022 | invalid page token                   | 确认 DocumentID 是否合法                                     | | 400        | 1770024 | invalid operation                    | 确认操作是否合法                                             | | 400        | 1770025 | operation and block not match        | 确认指定 Block 应用对应操作是否合法                          | | 400        | 1770026 | row operation over range             | 确认行操作下标是否越界                                       | | 400        | 1770027 | column operation over range          | 确认列操作下标是否越界                                       | | 400        | 1770028 | block not support create children    | 确认指定 Block 添加 Children 是否合法                        | | 400        | 1770029 | block not support to create          | 确认指定 Block 是否支持创建                                  | | 400        | 1770030 | invalid parent children relation     | 确认指定操作其父子关系是否合法                               | | 400        | 1770031 | block not support to delete children | 确认指定 Block 是否支持删除 Children                         | | 400        | 1770033 | raw content size exceed limited      | 纯文本内容大小超过限制                                       | | 400        | 1770039 | folder not found                     | 当前文件夹不存在，请检查 folder token 是否填写正确           | | 403        | 1770040 | no folder permission                 | 无权限在此文件夹下创建文档                                   | | 400        | 1770034 | operation count exceed limited       | 当前请求中涉及单元格个数过多，请拆分成多次请求               | | 400        | 1770036 | folder locked                        | 不支持在同一文件夹下并发创建文档，同一文件夹下请串行调用该接口 | | 400        | 1770037 | folder size exceeded limit           | 云空间目录下挂载数量超过限制                                 | | 403        | 1770032 | forbidden                            | 确认是否拥有合法权限                                         | | 500        | 1771001 | server internal error                | 服务器内部错误                                               | | 500        | 1771006 | mount folder failed                  | 挂载文档到云空间目录失败                                     | | 500        | 1771002 | gateway server internal error        | 网关服务内部错误                                             | | 500        | 1771003 | gateway marshal error                | 网关服务解析错误                                             | | 500        | 1771004 | gateway unmarshal error              | 网关服务反解析错误                                           | | 503        | 1771005 | system under maintenance             | 系统服务正在维护中                                           |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisDocxV1DocumentsPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisDocxV1DocumentsPostRequest: OpenApisDocxV1DocumentsPostRequest; // (optional)

const { status, data } = await apiInstance.openApisDocxV1DocumentsPost(
    authorization,
    contentType,
    openApisDocxV1DocumentsPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisDocxV1DocumentsPostRequest** | **OpenApisDocxV1DocumentsPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisDocxV1DocumentsPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesGet**
> OpenApisWikiV2SpacesGet200Response openApisWikiV2SpacesGet()

此接口用于获取有权限访问的知识空间列表。  此接口为分页接口。由于权限过滤，可能返回列表为空，但分页标记（has_more）为true，可以继续分页请求。  对于知识空间各项属性描述请参阅[获取知识空间信息](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/space/get)  使用tenant access token调用时，请确认应用/机器人拥有部分知识空间的访问权限，否则返回列表容易为空。  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let pageSize: string; //分页大小 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 (optional) (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesGet(
    authorization,
    pageSize,
    pageToken
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **pageSize** | [**string**] | 分页大小 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 | (optional) defaults to undefined|


### Return type

**OpenApisWikiV2SpacesGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesGetNodeGet**
> OpenApisWikiV2SpacesGetNodeGet200Response openApisWikiV2SpacesGetNodeGet()

获取知识空间节点信息 知识库权限要求，当前使用的 access token 所代表的应用或用户拥有： 节点阅读权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let token: string; //文档的wiki token  示例值：\"wikcnKQ1k3pcuo5uSK4t8VN6kVf\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesGetNodeGet(
    token,
    authorization
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **token** | [**string**] | 文档的wiki token  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesGetNodeGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesGetNodeGet_0**
> OpenApisWikiV2SpacesGetNodeGet200Response openApisWikiV2SpacesGetNodeGet_0()

获取知识空间节点信息 知识库权限要求，当前使用的 access token 所代表的应用或用户拥有： 节点阅读权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let token: string; //文档的wiki token  示例值：\"wikcnKQ1k3pcuo5uSK4t8VN6kVf\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesGetNodeGet_0(
    token,
    authorization
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **token** | [**string**] | 文档的wiki token  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesGetNodeGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesGetNodeGet_1**
> OpenApisWikiV2SpacesGetNodeGet200Response openApisWikiV2SpacesGetNodeGet_1()

获取知识空间节点信息 知识库权限要求，当前使用的 access token 所代表的应用或用户拥有： 节点阅读权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let token: string; //文档的wiki token  示例值：\"wikcnKQ1k3pcuo5uSK4t8VN6kVf\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesGetNodeGet_1(
    token,
    authorization
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **token** | [**string**] | 文档的wiki token  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesGetNodeGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesGet_0**
> OpenApisWikiV2SpacesGet200Response openApisWikiV2SpacesGet_0()

此接口用于获取有权限访问的知识空间列表。  此接口为分页接口。由于权限过滤，可能返回列表为空，但分页标记（has_more）为true，可以继续分页请求。  对于知识空间各项属性描述请参阅[获取知识空间信息](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/space/get)  使用tenant access token调用时，请确认应用/机器人拥有部分知识空间的访问权限，否则返回列表容易为空。  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let pageSize: string; //分页大小 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 (optional) (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesGet_0(
    authorization,
    pageSize,
    pageToken
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **pageSize** | [**string**] | 分页大小 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 | (optional) defaults to undefined|


### Return type

**OpenApisWikiV2SpacesGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesGet_1**
> OpenApisWikiV2SpacesGet200Response openApisWikiV2SpacesGet_1()

此接口用于获取有权限访问的知识空间列表。  此接口为分页接口。由于权限过滤，可能返回列表为空，但分页标记（has_more）为true，可以继续分页请求。  对于知识空间各项属性描述请参阅[获取知识空间信息](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/space/get)  使用tenant access token调用时，请确认应用/机器人拥有部分知识空间的访问权限，否则返回列表容易为空。  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let pageSize: string; //分页大小 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 (optional) (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesGet_1(
    authorization,
    pageSize,
    pageToken
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **pageSize** | [**string**] | 分页大小 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果 | (optional) defaults to undefined|


### Return type

**OpenApisWikiV2SpacesGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesPost**
> OpenApisWikiV2SpacesPost200Response openApisWikiV2SpacesPost()

此接口用于创建知识空间 此接口不支持tenant access token（应用身份访问） ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesPostRequest: OpenApisWikiV2SpacesPostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesPost(
    authorization,
    contentType,
    openApisWikiV2SpacesPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesPostRequest** | **OpenApisWikiV2SpacesPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesPost_0**
> OpenApisWikiV2SpacesPost200Response openApisWikiV2SpacesPost_0()

此接口用于创建知识空间 此接口不支持tenant access token（应用身份访问） ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesPostRequest: OpenApisWikiV2SpacesPostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesPost_0(
    authorization,
    contentType,
    openApisWikiV2SpacesPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesPostRequest** | **OpenApisWikiV2SpacesPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesPost_1**
> OpenApisWikiV2SpacesPost200Response openApisWikiV2SpacesPost_1()

此接口用于创建知识空间 此接口不支持tenant access token（应用身份访问） ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesPostRequest: OpenApisWikiV2SpacesPostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesPost_1(
    authorization,
    contentType,
    openApisWikiV2SpacesPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesPostRequest** | **OpenApisWikiV2SpacesPostRequest**|  | |
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdGet**
> OpenApisWikiV2SpacesPost200Response openApisWikiV2SpacesSpaceIdGet()

此接口用于根据知识空间ID来查询知识空间的信息。  空间类型（type）：  - 个人空间：归个人管理。一人仅可拥有一个个人空间，无法添加其他管理员。 - 团队空间：归团队（多人)管理，可添加多个管理员。  空间可见性（visibility）：  - 公开空间：租户所有用户可见，默认为成员权限。无法额外添加成员，但可以添加管理员。 - 私有空间：仅对知识空间管理员、成员可见，需要手动添加管理员、成员。  本接口要求知识库权限：  - 需要为知识空间成员（管理员）  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6870403571079249922\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdGet(
    spaceId,
    authorization
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6870403571079249922\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdGet_0**
> OpenApisWikiV2SpacesPost200Response openApisWikiV2SpacesSpaceIdGet_0()

此接口用于根据知识空间ID来查询知识空间的信息。  空间类型（type）：  - 个人空间：归个人管理。一人仅可拥有一个个人空间，无法添加其他管理员。 - 团队空间：归团队（多人)管理，可添加多个管理员。  空间可见性（visibility）：  - 公开空间：租户所有用户可见，默认为成员权限。无法额外添加成员，但可以添加管理员。 - 私有空间：仅对知识空间管理员、成员可见，需要手动添加管理员、成员。  本接口要求知识库权限：  - 需要为知识空间成员（管理员）  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6870403571079249922\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdGet_0(
    spaceId,
    authorization
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6870403571079249922\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdGet_1**
> OpenApisWikiV2SpacesPost200Response openApisWikiV2SpacesSpaceIdGet_1()

此接口用于根据知识空间ID来查询知识空间的信息。  空间类型（type）：  - 个人空间：归个人管理。一人仅可拥有一个个人空间，无法添加其他管理员。 - 团队空间：归团队（多人)管理，可添加多个管理员。  空间可见性（visibility）：  - 公开空间：租户所有用户可见，默认为成员权限。无法额外添加成员，但可以添加管理员。 - 私有空间：仅对知识空间管理员、成员可见，需要手动添加管理员、成员。  本接口要求知识库权限：  - 需要为知识空间成员（管理员）  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 |  

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6870403571079249922\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdGet_1(
    spaceId,
    authorization
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6870403571079249922\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesGet**
> OpenApisWikiV2SpacesSpaceIdNodesGet200Response openApisWikiV2SpacesSpaceIdNodesGet()

此接口用于分页获取Wiki节点的子节点列表。  此接口为分页接口。由于权限过滤，可能返回列表为空，但分页标记（has_more）为true，可以继续分页请求。  知识库权限要求，当前使用的 access token 所代表的应用或用户拥有：  - 父节点阅读权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6946843325487906839\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let pageSize: string; //分页大小  示例值：10  数据校验规则：  最大值：50 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\"6946843325487456878\" (optional) (default to undefined)
let parentNodeToken: string; //父节点token  示例值：\"wikcnKQ1k3pcuo5uSK4t8VN6kVf\" (optional) (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesGet(
    spaceId,
    authorization,
    pageSize,
    pageToken,
    parentNodeToken
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6946843325487906839\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **pageSize** | [**string**] | 分页大小  示例值：10  数据校验规则：  最大值：50 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\&quot;6946843325487456878\&quot; | (optional) defaults to undefined|
| **parentNodeToken** | [**string**] | 父节点token  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | (optional) defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesGet_0**
> OpenApisWikiV2SpacesSpaceIdNodesGet200Response openApisWikiV2SpacesSpaceIdNodesGet_0()

此接口用于分页获取Wiki节点的子节点列表。  此接口为分页接口。由于权限过滤，可能返回列表为空，但分页标记（has_more）为true，可以继续分页请求。  知识库权限要求，当前使用的 access token 所代表的应用或用户拥有：  - 父节点阅读权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6946843325487906839\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let pageSize: string; //分页大小  示例值：10  数据校验规则：  最大值：50 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\"6946843325487456878\" (optional) (default to undefined)
let parentNodeToken: string; //父节点token  示例值：\"wikcnKQ1k3pcuo5uSK4t8VN6kVf\" (optional) (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesGet_0(
    spaceId,
    authorization,
    pageSize,
    pageToken,
    parentNodeToken
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6946843325487906839\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **pageSize** | [**string**] | 分页大小  示例值：10  数据校验规则：  最大值：50 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\&quot;6946843325487456878\&quot; | (optional) defaults to undefined|
| **parentNodeToken** | [**string**] | 父节点token  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | (optional) defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesGet_1**
> OpenApisWikiV2SpacesSpaceIdNodesGet200Response openApisWikiV2SpacesSpaceIdNodesGet_1()

此接口用于分页获取Wiki节点的子节点列表。  此接口为分页接口。由于权限过滤，可能返回列表为空，但分页标记（has_more）为true，可以继续分页请求。  知识库权限要求，当前使用的 access token 所代表的应用或用户拥有：  - 父节点阅读权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |

### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6946843325487906839\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let pageSize: string; //分页大小  示例值：10  数据校验规则：  最大值：50 (optional) (default to undefined)
let pageToken: string; //分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\"6946843325487456878\" (optional) (default to undefined)
let parentNodeToken: string; //父节点token  示例值：\"wikcnKQ1k3pcuo5uSK4t8VN6kVf\" (optional) (default to undefined)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesGet_1(
    spaceId,
    authorization,
    pageSize,
    pageToken,
    parentNodeToken
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6946843325487906839\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **pageSize** | [**string**] | 分页大小  示例值：10  数据校验规则：  最大值：50 | (optional) defaults to undefined|
| **pageToken** | [**string**] | 分页标记，第一次请求不填，表示从头开始遍历；分页查询结果还有更多项时会同时返回新的 page_token，下次遍历可采用该 page_token 获取查询结果  示例值：\&quot;6946843325487456878\&quot; | (optional) defaults to undefined|
| **parentNodeToken** | [**string**] | 父节点token  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | (optional) defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesGet200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost**
> OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost200Response openApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost()

此接口用于在知识空间创建节点副本到指定位置。 ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id (default to undefined)
let nodeToken: string; //节点token (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost(
    spaceId,
    nodeToken,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest**|  | |
| **spaceId** | [**string**] | 知识空间id | defaults to undefined|
| **nodeToken** | [**string**] | 节点token | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost**
> OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200Response openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost()

此方法用于在Wiki内移动节点，支持跨知识空间移动。如果有子节点，会携带子节点一起移动。  知识库权限要求：  节点编辑权限 原父节点容器编辑权限 目的父节点容器编辑权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"7008061636015554580\" (default to undefined)
let nodeToken: string; //需要迁移的节点token  示例值：\"wikbcd6ydSUyOEzbdlt1BfpA5Yc\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost(
    spaceId,
    nodeToken,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest**|  | |
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;7008061636015554580\&quot; | defaults to undefined|
| **nodeToken** | [**string**] | 需要迁移的节点token  示例值：\&quot;wikbcd6ydSUyOEzbdlt1BfpA5Yc\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_0**
> OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200Response openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_0()

此方法用于在Wiki内移动节点，支持跨知识空间移动。如果有子节点，会携带子节点一起移动。  知识库权限要求：  节点编辑权限 原父节点容器编辑权限 目的父节点容器编辑权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"7008061636015554580\" (default to undefined)
let nodeToken: string; //需要迁移的节点token  示例值：\"wikbcd6ydSUyOEzbdlt1BfpA5Yc\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_0(
    spaceId,
    nodeToken,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest**|  | |
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;7008061636015554580\&quot; | defaults to undefined|
| **nodeToken** | [**string**] | 需要迁移的节点token  示例值：\&quot;wikbcd6ydSUyOEzbdlt1BfpA5Yc\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_1**
> OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200Response openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_1()

此方法用于在Wiki内移动节点，支持跨知识空间移动。如果有子节点，会携带子节点一起移动。  知识库权限要求：  节点编辑权限 原父节点容器编辑权限 目的父节点容器编辑权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"7008061636015554580\" (default to undefined)
let nodeToken: string; //需要迁移的节点token  示例值：\"wikbcd6ydSUyOEzbdlt1BfpA5Yc\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost_1(
    spaceId,
    nodeToken,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePostRequest**|  | |
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;7008061636015554580\&quot; | defaults to undefined|
| **nodeToken** | [**string**] | 需要迁移的节点token  示例值：\&quot;wikbcd6ydSUyOEzbdlt1BfpA5Yc\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePost**
> OpenApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePost200Response openApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePost()

此接口用于更新节点标题 此接口目前仅支持文档(doc)、新版文档(docx)和快捷方式。 ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间ID (default to undefined)
let nodeToken: string; //节点token (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePostRequest: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePost(
    spaceId,
    nodeToken,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePostRequest**|  | |
| **spaceId** | [**string**] | 知识空间ID | defaults to undefined|
| **nodeToken** | [**string**] | 节点token | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesNodeTokenUpdateTitlePost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesPost**
> OpenApisWikiV2SpacesSpaceIdNodesPost200Response openApisWikiV2SpacesSpaceIdNodesPost()

此接口用于在知识节点里创建[节点](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-overview)到指定位置。  知识空间权限要求，当前使用的 access token 所代表的应用或用户拥有：  - **父节点**容器编辑权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6704147935988285963\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesPostRequest: OpenApisWikiV2SpacesSpaceIdNodesPostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesPost(
    spaceId,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesPostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesPostRequest**|  | |
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6704147935988285963\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesPost_0**
> OpenApisWikiV2SpacesSpaceIdNodesPost200Response openApisWikiV2SpacesSpaceIdNodesPost_0()

此接口用于在知识节点里创建[节点](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-overview)到指定位置。  知识空间权限要求，当前使用的 access token 所代表的应用或用户拥有：  - **父节点**容器编辑权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6704147935988285963\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesPostRequest: OpenApisWikiV2SpacesSpaceIdNodesPostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesPost_0(
    spaceId,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesPostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesPostRequest**|  | |
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6704147935988285963\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **openApisWikiV2SpacesSpaceIdNodesPost_1**
> OpenApisWikiV2SpacesSpaceIdNodesPost200Response openApisWikiV2SpacesSpaceIdNodesPost_1()

此接口用于在知识节点里创建[节点](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-overview)到指定位置。  知识空间权限要求，当前使用的 access token 所代表的应用或用户拥有：  - **父节点**容器编辑权限  ### 错误码  | HTTP状态码 | 错误码 | 描述              | 排查建议                                                     | | ---------- | ------ | ----------------- | ------------------------------------------------------------ | | 400        | 131001 | rpc fail          | 服务报错，请稍后重试，或者拿响应体的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131002 | param err         | 通常为传参有误，例如数据类型不匹配。请查看**具体接口报错信息**，报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131003 | out of limit      | 超出操作限制，例如节点数量限制。请参阅下表。原/目标知识空间总节点数不超过40万。原/目标知识空间目录树不超过50层。目的父节点下单层节点数不超过2000。单次移动节点数（带子节点）不超过2000。 | | 400        | 131004 | invalid user      | 非法用户。请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131005 | not found         | 未找到相关数据，例如id不存在。相关报错信息参考：member not found：用户不是知识空间成员（管理员），无法删除。identity not found: userid不存在，无法添加/删除成员。space not found：知识空间不存在node not found：节点不存在document not found：文档不存在报错不明确时请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131006 | permission denied | 权限拒绝，相关报错信息参考：wiki space permission denied：需要为知识空间成员（管理员）node permission denied：读操作时需要有节点阅读权限。写操作（创建、移动等）需要节点容器编辑权限。no source parent node permission：需要原父节点容器编辑权限。no destination parent node permission：需要目的父节点容器编辑权限。only task creator can query status：为任务创建者（用户或应用/机器人）如果使用tenant_access_token调用，请确保应用/机器人为知识空间成员。参阅[如何将应用添加为知识库管理员（成员）](https://open.feishu.cn/document/ukTMukTMukTM/uUDN04SN0QjL1QDN/wiki-v2/wiki-qa#b5da330b)。当接口报错信息不明确时，请咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)。 | | 400        | 131007 | internal err      | 服务内部错误，请勿重试，拿返回值的header头里的x-tt-logid咨询[oncall](https://applink.feishu.cn/client/helpdesk/open?id=6626260912531570952)定位。 | | 400        | 131008 | already exist     | 数据已存在，请勿重复操作。                                   |  

### Example

```typescript
import {
    DefaultApi,
    Configuration,
    OpenApisWikiV2SpacesSpaceIdNodesPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let spaceId: string; //知识空间id  示例值：\"6704147935988285963\" (default to undefined)
let authorization: string; //tenant_access_token 或 user_access_token 值格式：\"Bearer access_token\"  示例值：\"Bearer u-7f1bcd13fc57d46bac21793a18e560\" (default to undefined)
let contentType: string; //固定值：\"application/json; charset=utf-8\" (default to undefined)
let openApisWikiV2SpacesSpaceIdNodesPostRequest: OpenApisWikiV2SpacesSpaceIdNodesPostRequest; // (optional)

const { status, data } = await apiInstance.openApisWikiV2SpacesSpaceIdNodesPost_1(
    spaceId,
    authorization,
    contentType,
    openApisWikiV2SpacesSpaceIdNodesPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **openApisWikiV2SpacesSpaceIdNodesPostRequest** | **OpenApisWikiV2SpacesSpaceIdNodesPostRequest**|  | |
| **spaceId** | [**string**] | 知识空间id  示例值：\&quot;6704147935988285963\&quot; | defaults to undefined|
| **authorization** | [**string**] | tenant_access_token 或 user_access_token 值格式：\&quot;Bearer access_token\&quot;  示例值：\&quot;Bearer u-7f1bcd13fc57d46bac21793a18e560\&quot; | defaults to undefined|
| **contentType** | [**string**] | 固定值：\&quot;application/json; charset&#x3D;utf-8\&quot; | defaults to undefined|


### Return type

**OpenApisWikiV2SpacesSpaceIdNodesPost200Response**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

