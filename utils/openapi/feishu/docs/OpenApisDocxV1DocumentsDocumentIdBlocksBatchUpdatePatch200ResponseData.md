# OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseData


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**blocks** | [**Array&lt;OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInner&gt;**](OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInner.md) | 批量更新的 Block | [default to undefined]
**client_token** | **string** | 操作的唯一标识，更新请求中使用此值表示幂等的进行此次更新 | [default to undefined]
**document_revision_id** | **number** | 当前更新成功后文档的版本号 | [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseData } from './api';

const instance: OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseData = {
    blocks,
    client_token,
    document_revision_id,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
