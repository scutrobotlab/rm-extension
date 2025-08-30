# OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost200ResponseDataNode

创建副本后的新节点

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**space_id** | **string** | 知识空间id获取方式 | [default to undefined]
**node_token** | **string** | 节点token | [default to undefined]
**obj_token** | **string** | 对应文档类型的token，可根据 obj_type 判断属于哪种文档类型。 | [default to undefined]
**obj_type** | **string** | 文档类型，对于快捷方式，该字段是对应的实体的obj_type。  可选值有：  doc：旧版文档 sheet：表格 mindnote：思维导图 bitable：多维表格 file：文件 docx：新版文档 | [default to undefined]
**parent_node_token** | **string** | 父节点 token。若当前节点为一级节点，父节点 token 为空。 | [default to undefined]
**node_type** | **string** | 节点类型  可选值有：  origin：实体 shortcut：快捷方式 | [default to undefined]
**origin_node_token** | **string** | 快捷方式对应的实体node_token，当节点为快捷方式时，该值不为空。 | [default to undefined]
**origin_space_id** | **string** | 快捷方式对应的实体所在的space id   | [default to undefined]
**has_child** | **boolean** | 是否有子节点 | [default to undefined]
**title** | **string** | 文档标题   | [default to undefined]
**obj_create_time** | **string** | 文档创建时间 | [default to undefined]
**obj_edit_time** | **string** | 文档最近编辑时间 | [default to undefined]
**node_create_time** | **string** | 节点创建时间 | [default to undefined]
**creator** | **string** | 节点创建者 | [default to undefined]
**owner** | **string** | 节点所有者 | [default to undefined]

## Example

```typescript
import { OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost200ResponseDataNode } from './api';

const instance: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPost200ResponseDataNode = {
    space_id,
    node_token,
    obj_token,
    obj_type,
    parent_node_token,
    node_type,
    origin_node_token,
    origin_space_id,
    has_child,
    title,
    obj_create_time,
    obj_edit_time,
    node_create_time,
    creator,
    owner,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
