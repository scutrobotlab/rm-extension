# OpenApisAuthV3TenantAccessTokenInternalPost200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | **number** | 错误码，非 0 取值表示失败 | [default to undefined]
**msg** | **string** | 错误描述 | [default to undefined]
**tenant_access_token** | **string** | 租户访问凭证 | [default to undefined]
**expire** | **number** | tenant_access_token 的过期时间，单位为秒 | [default to undefined]

## Example

```typescript
import { OpenApisAuthV3TenantAccessTokenInternalPost200Response } from './api';

const instance: OpenApisAuthV3TenantAccessTokenInternalPost200Response = {
    code,
    msg,
    tenant_access_token,
    expire,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
