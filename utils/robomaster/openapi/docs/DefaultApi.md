# DefaultApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**developersServerRestPostsInfoIdPost**](#developersserverrestpostsinfoidpost) | **POST** /developers-server/rest/posts/info/{id} | 获取 Post 信息|
|[**developersServerRestWikiNodeNewPost**](#developersserverrestwikinodenewpost) | **POST** /developers-server/rest/wiki/node/new | 创建 Wiki 节点|

# **developersServerRestPostsInfoIdPost**
> object developersServerRestPostsInfoIdPost()



### Example

```typescript
import {
    DefaultApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new DefaultApi(configuration);

let id: string; // (default to undefined)
let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUI7eZt9ZuVxHrbfUTZjWDZGzQCJfZdkgur7kHeDrUU3E')

const { status, data } = await apiInstance.developersServerRestPostsInfoIdPost(
    id,
    metaKey
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUI7eZt9ZuVxHrbfUTZjWDZGzQCJfZdkgur7kHeDrUU3E'|


### Return type

**object**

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

let metaKey: string; // (optional) (default to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUI7eZt9ZuVxHrbfUTZjWDZGzQCJfZdkgur7kHeDrUU3E')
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
| **metaKey** | [**string**] |  | (optional) defaults to 'CN_ylXma9vCgeWar2Ddc7Fxll9TsuuYgYWzV4SFfvR8I_kexiUpZu0P99xy4FGUNepUI7eZt9ZuVxHrbfUTZjWDZGzQCJfZdkgur7kHeDrUU3E'|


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

