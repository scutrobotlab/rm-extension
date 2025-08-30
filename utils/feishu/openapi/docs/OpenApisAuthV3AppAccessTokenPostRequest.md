# OpenApisAuthV3AppAccessTokenPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**app_id** | **string** | 应用唯一标识，创建应用后获得。有关app_id 的详细介绍。请参考通用参数介绍  示例值： \&quot;cli_slkdjalasdkjasd\&quot; | [default to undefined]
**app_secret** | **string** | 应用秘钥，创建应用后获得。有关 app_secret 的详细介绍，请参考通用参数介绍  示例值： \&quot;dskLLdkasdjlasdKK\&quot; | [default to undefined]
**app_ticket** | **string** | 平台定时推送给应用的临时凭证，通过事件监听机制获得。有关 app_ticket 的详细介绍，请参考通用参数  示例值： \&quot;dskLLdkasd\&quot; | [default to undefined]

## Example

```typescript
import { OpenApisAuthV3AppAccessTokenPostRequest } from './api';

const instance: OpenApisAuthV3AppAccessTokenPostRequest = {
    app_id,
    app_secret,
    app_ticket,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
