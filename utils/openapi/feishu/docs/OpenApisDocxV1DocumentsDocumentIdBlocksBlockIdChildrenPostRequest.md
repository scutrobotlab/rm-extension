# OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**index** | **number** |   当前 block 在 children 中的插入位置，起始值为 0，最大值为原 children 长度  示例值：0  默认值：-1 | [optional] [default to undefined]
**children** | [**Array&lt;OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequestChildrenInner&gt;**](OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequestChildrenInner.md) | 添加的孩子列表。  数据校验规则：  长度范围：1 ～ 50 | [optional] [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest } from './api';

const instance: OpenApisDocxV1DocumentsDocumentIdBlocksBlockIdChildrenPostRequest = {
    index,
    children,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
