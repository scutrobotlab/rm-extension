# OpenApisDocxV1DocumentsDocumentIdBlocksGet200ResponseData


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**has_more** | **boolean** | 是否还有更多项 | [default to undefined]
**items** | [**Array&lt;OpenApisDocxV1DocumentsDocumentIdBlocksGet200ResponseDataItemsInner&gt;**](OpenApisDocxV1DocumentsDocumentIdBlocksGet200ResponseDataItemsInner.md) | 文档的 Block 信息 | [default to undefined]
**page_token** | **string** | 分页标记，当 has_more 为 true 时，会同时返回新的 page_token，否则不返回 page_token | [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsDocumentIdBlocksGet200ResponseData } from './api';

const instance: OpenApisDocxV1DocumentsDocumentIdBlocksGet200ResponseData = {
    has_more,
    items,
    page_token,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
