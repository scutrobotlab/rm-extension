# OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet200ResponseData


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**has_more** | **boolean** | 是否还有更多项 | [default to undefined]
**items** | [**Array&lt;OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet200ResponseDataItemsInner&gt;**](OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet200ResponseDataItemsInner.md) | block 的 children 列表 | [default to undefined]
**page_token** | **string** | 分页标记，当 has_more 为 true 时，会同时返回新的 page_token，否则不返回 page_token | [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet200ResponseData } from './api';

const instance: OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenGet200ResponseData = {
    has_more,
    items,
    page_token,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
