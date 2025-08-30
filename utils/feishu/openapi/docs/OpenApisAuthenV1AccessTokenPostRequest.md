# OpenApisAuthenV1AccessTokenPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**grant_type** | **string** |  授权类型，固定值：  示例值：\&quot;authorization_code\&quot; | [default to undefined]
**code** | **string** |  登录预授权码，调用获取登录预授权码接口获取  示例值：\&quot;xMSldislSkdK\&quot; | [default to undefined]

## Example

```typescript
import { OpenApisAuthenV1AccessTokenPostRequest } from './api';

const instance: OpenApisAuthenV1AccessTokenPostRequest = {
    grant_type,
    code,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
