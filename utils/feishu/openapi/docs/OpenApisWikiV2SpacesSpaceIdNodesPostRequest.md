# OpenApisWikiV2SpacesSpaceIdNodesPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**obj_type** | **string** | 文档类型，对于快捷方式，该字段是对应的实体的obj_type  示例值：\&quot;doc/sheet/mindnote\&quot;  可选值有：  doc：doc sheet：sheet mindnote：mindnote bitable：bitable file：file docx：docx | [default to undefined]
**parent_node_token** | **string** | 节点的父亲token  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | [optional] [default to undefined]
**node_type** | **string** | 节点类型  示例值：\&quot;origin/shortcut\&quot;  可选值有：  origin：实体 shortcut：快捷方式 | [default to undefined]
**origin_node_token** | **string** | 快捷方式对应的实体node_token，当创建节点为快捷方式时，需要传该值  示例值：\&quot;wikcnKQ1k3pcuo5uSK4t8VN6kVf\&quot; | [optional] [default to undefined]
**title** | **string** |   文档标题  示例值：\&quot;标题\&quot; | [optional] [default to undefined]

## Example

```typescript
import { OpenApisWikiV2SpacesSpaceIdNodesPostRequest } from './api';

const instance: OpenApisWikiV2SpacesSpaceIdNodesPostRequest = {
    obj_type,
    parent_node_token,
    node_type,
    origin_node_token,
    title,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
