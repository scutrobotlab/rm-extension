# OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost200ResponseData


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**children** | [**Array&lt;OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost200ResponseDataChildrenInner&gt;**](OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost200ResponseDataChildrenInner.md) | 所添加的孩子的 Block 信息 | [default to undefined]
**client_token** | **string** | 操作的唯一标识，更新请求中使用此值表示幂等的进行此次更新 | [default to undefined]
**document_revision_id** | **number** | 当前 block children 创建成功后文档的版本号 | [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost200ResponseData } from './api';

const instance: OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPost200ResponseData = {
    children,
    client_token,
    document_revision_id,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
