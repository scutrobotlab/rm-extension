# OpenApisDocxV1DocumentsPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**folder_token** | **string** | 文件夹 token，获取方式见云文档接口快速入门；空表示根目录，tenant_access_token应用权限仅允许操作应用创建的目录  示例值：\&quot;fldcnqquW1svRIYVT2Np6IuLCKd\&quot; | [optional] [default to undefined]
**title** | **string** | 文档标题，只支持纯文本  示例值：\&quot;undefined\&quot;  数据校验规则：  长度范围：1 ～ 800 字符 | [optional] [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsPostRequest } from './api';

const instance: OpenApisDocxV1DocumentsPostRequest = {
    folder_token,
    title,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
