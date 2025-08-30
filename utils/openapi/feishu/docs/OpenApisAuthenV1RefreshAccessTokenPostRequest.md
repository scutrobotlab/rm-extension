# OpenApisAuthenV1RefreshAccessTokenPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**grant_type** | **string** | 授权类型，固定值 示例值：\&quot;refresh_token\&quot; | [default to undefined]
**refresh_token** | **string** | 刷新 user_access_token 需要的凭证 获取user_access_token接口和本接口均返回 refresh_token，每次请求，请注意使用最新获取到的refresh_token 示例值：\&quot;ur-oQ0mMq6MCcueAv0pwx2fQQhxqv__CbLu6G8ySFwafeKww2Def2BJdOkW3.9gCFM.LBQgFri901QaqeuL\&quot; | [default to undefined]

## Example

```typescript
import { OpenApisAuthenV1RefreshAccessTokenPostRequest } from './api';

const instance: OpenApisAuthenV1RefreshAccessTokenPostRequest = {
    grant_type,
    refresh_token,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
