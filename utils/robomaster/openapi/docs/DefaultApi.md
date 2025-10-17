# DefaultApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**developersServerRestArticleSavePost**](#developersserverrestarticlesavepost) | **POST** /developers-server/rest/article/save | 创建保存文章|
|[**developersServerRestFaqSavePost**](#developersserverrestfaqsavepost) | **POST** /developers-server/rest/faq/save | 创建保存 FAQ|
|[**developersServerRestFileOssStsPost**](#developersserverrestfileossstspost) | **POST** /developers-server/rest/file/oss-sts | 获取上传 OSS 地址|
|[**developersServerRestPostsInfoIdPost**](#developersserverrestpostsinfoidpost) | **POST** /developers-server/rest/posts/info/{id} | 获取 Post 信息|
|[**developersServerRestWikiInfoIdPost**](#developersserverrestwikiinfoidpost) | **POST** /developers-server/rest/wiki/info/{id} | 获取 Wiki 信息|
|[**developersServerRestWikiNodeNewPost**](#developersserverrestwikinodenewpost) | **POST** /developers-server/rest/wiki/node/new | 创建 Wiki 节点|

# **developersServerRestArticleSavePost**
> DevelopersServerRestWikiNodeNewPost200Response developersServerRestArticleSavePost()



### Example

```typescript
import {
    DefaultApi,
    Configuration,
    DevelopersServerRestArticleSavePostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us')
let developersServerRestArticleSavePostRequest: DevelopersServerRestArticleSavePostRequest; // (optional)

const { status, data } = await apiInstance.developersServerRestArticleSavePost(
    metaKey,
    developersServerRestArticleSavePostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **developersServerRestArticleSavePostRequest** | **DevelopersServerRestArticleSavePostRequest**|  | |
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us'|


### Return type

**DevelopersServerRestWikiNodeNewPost200Response**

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

# **developersServerRestFaqSavePost**
> DevelopersServerRestWikiNodeNewPost200Response developersServerRestFaqSavePost()



### Example

```typescript
import {
    DefaultApi,
    Configuration,
    DevelopersServerRestFaqSavePostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us')
let developersServerRestFaqSavePostRequest: DevelopersServerRestFaqSavePostRequest; // (optional)

const { status, data } = await apiInstance.developersServerRestFaqSavePost(
    metaKey,
    developersServerRestFaqSavePostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **developersServerRestFaqSavePostRequest** | **DevelopersServerRestFaqSavePostRequest**|  | |
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us'|


### Return type

**DevelopersServerRestWikiNodeNewPost200Response**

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

# **developersServerRestFileOssStsPost**
> DevelopersServerRestFileOssStsPost200Response developersServerRestFileOssStsPost()



### Example

```typescript
import {
    DefaultApi,
    Configuration,
    DevelopersServerRestFileOssStsPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us')
let developersServerRestFileOssStsPostRequest: DevelopersServerRestFileOssStsPostRequest; // (optional)

const { status, data } = await apiInstance.developersServerRestFileOssStsPost(
    metaKey,
    developersServerRestFileOssStsPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **developersServerRestFileOssStsPostRequest** | **DevelopersServerRestFileOssStsPostRequest**|  | |
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us'|


### Return type

**DevelopersServerRestFileOssStsPost200Response**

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

# **developersServerRestPostsInfoIdPost**
> DevelopersServerRestPostsInfoIdPost200Response developersServerRestPostsInfoIdPost()



### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us')

const { status, data } = await apiInstance.developersServerRestPostsInfoIdPost(
    id,
    metaKey
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us'|


### Return type

**DevelopersServerRestPostsInfoIdPost200Response**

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

# **developersServerRestWikiInfoIdPost**
> DevelopersServerRestWikiInfoIdPost200Response developersServerRestWikiInfoIdPost()



### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us')
let body: object; // (optional)

const { status, data } = await apiInstance.developersServerRestWikiInfoIdPost(
    id,
    metaKey,
    body
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **body** | **object**|  | |
| **id** | [**string**] |  | defaults to undefined|
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us'|


### Return type

**DevelopersServerRestWikiInfoIdPost200Response**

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

# **developersServerRestWikiNodeNewPost**
> DevelopersServerRestWikiNodeNewPost200Response developersServerRestWikiNodeNewPost()



### Example

```typescript
import {
    DefaultApi,
    Configuration,
    DevelopersServerRestWikiNodeNewPostRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us')
let developersServerRestWikiNodeNewPostRequest: DevelopersServerRestWikiNodeNewPostRequest; // (optional)

const { status, data } = await apiInstance.developersServerRestWikiNodeNewPost(
    metaKey,
    developersServerRestWikiNodeNewPostRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **developersServerRestWikiNodeNewPostRequest** | **DevelopersServerRestWikiNodeNewPostRequest**|  | |
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUqux1AFg08Cq-8NWIoNkEcjSOsdYd8f-slmsCAQi62us'|


### Return type

**DevelopersServerRestWikiNodeNewPost200Response**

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

