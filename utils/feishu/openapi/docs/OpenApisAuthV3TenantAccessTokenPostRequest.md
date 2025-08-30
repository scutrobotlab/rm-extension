# OpenApisAuthV3TenantAccessTokenPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**app_access_token** | **string** | 应用访问凭证，通过商店应用获取 app_access_token接口获取  示例值： \&quot;a-32bd8551db2f081cbfd26293f27516390b9feb04\&quot; | [default to undefined]
**tenant_key** | **string** | 租户在飞书上的唯一标识，也可以理解为企业标识可以通过如下方式获取：  业开通应用时，开放平台推送给应用，具体可参考首次启用应用 用户登录到小程序、H5 应用或者浏览器应用时，在用户的身份信息中获取 示例值：\&quot;73658811060f175d\&quot; | [default to undefined]

## Example

```typescript
import { OpenApisAuthV3TenantAccessTokenPostRequest } from './api';

const instance: OpenApisAuthV3TenantAccessTokenPostRequest = {
    app_access_token,
    tenant_key,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
