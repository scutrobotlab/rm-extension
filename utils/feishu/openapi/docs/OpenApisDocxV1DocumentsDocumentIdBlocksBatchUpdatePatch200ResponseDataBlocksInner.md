# OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**block_id** | **string** | Block 唯一标识 | [default to undefined]
**block_type** | **number** |   block 类型  可选值有：  1：页面 Block 2：文本 Block 3：标题 1 Block 4：标题 2 Block 5：标题 3 Block 6：标题 4 Block 7：标题 5 Block 8：标题 6 Block 9：标题 7 Block 10：标题 8 Block 11：标题 9 Block 12：无序列表 Block 13：有序列表 Block 14：代码块 Block 15：引用 Block 17：待办事项 Block 18：多维表格 Block 19：高亮块 Block 20：会话卡片 Block 21：流程图 &amp; UML Block 22：分割线 Block 23：文件 Block 24：分栏 Block 25：分栏列 Block 26：内嵌 Block Block 27：图片 Block 28：开放平台小组件 Block 29：思维笔记 Block 30：电子表格 Block 31：表格 Block 32：表格单元格 Block 33：视图 Block 34：引用容器 Block 35：任务 Block 36：OKR Block 37：OKR Objective Block 38：OKR Key Result Block 39：OKR 进展 Block 999：未支持 Block | [default to undefined]
**parent_id** | **string** | block 的父亲 id | [default to undefined]
**text** | [**OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInnerText**](OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInnerText.md) |  | [optional] [default to undefined]
**children** | **Array&lt;string&gt;** | block 的孩子 id 列表 | [optional] [default to undefined]
**table** | [**OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInnerTable**](OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInnerTable.md) |  | [optional] [default to undefined]

## Example

```typescript
import { OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInner } from './api';

const instance: OpenApisDocxV1DocumentsDocumentIdBlocksBatchUpdatePatch200ResponseDataBlocksInner = {
    block_id,
    block_type,
    parent_id,
    text,
    children,
    table,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
