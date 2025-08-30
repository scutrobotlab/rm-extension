# OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequestUpdateTextElements

更新文本元素请求

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**elements** | [**Array&lt;OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequestUpdateTextElementsElementsInner&gt;**](OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequestUpdateTextElementsElementsInner.md) |   更新的文本元素列表，单次更新中 reminder 上限 30 个，mention_doc 上限 50 个，mention_user 上限 100 个  数据校验规则：  最小长度：1 | [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequestUpdateTextElements } from './api';

const instance: OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdPatchRequestUpdateTextElements = {
    elements,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
