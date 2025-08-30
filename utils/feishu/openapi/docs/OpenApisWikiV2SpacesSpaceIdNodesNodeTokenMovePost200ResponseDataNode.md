# OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200ResponseDataNode

移动后的节点信息

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**space_id** | **string** | 移动后的节点信息 | [default to undefined]
**node_token** | **string** | 节点token | [default to undefined]
**obj_token** | **string** | 文档token，可以根据obj_type判断是属于doc、sheet还是mindnote的token(对于快捷方式，该字段是对应的实体的obj_token) | [default to undefined]
**obj_type** | **string** | 文档类型，对于快捷方式，该字段是对应的实体的obj_type  可选值有：  doc：doc sheet：sheet mindnote：mindnote bitable：bitable file：file docx：docx | [default to undefined]
**parent_node_token** | **string** | 节点的父亲token | [default to undefined]
**node_type** | **string** | 节点类型  可选值有：  origin：实体 shortcut：快捷方式 | [default to undefined]
**origin_node_token** | **string** | 快捷方式对应的实体node_token，当创建节点为快捷方式时，需要传该值 | [default to undefined]
**origin_space_id** | **string** | 快捷方式对应的实体所在的spaceid | [default to undefined]
**has_child** | **boolean** | 是否有子节点 | [default to undefined]
**title** | **string** | 文档标题 | [default to undefined]
**obj_create_time** | **string** | 文档创建时间 | [default to undefined]
**obj_edit_time** | **string** | 文档最近编辑时间 | [default to undefined]
**node_create_time** | **string** | 节点创建时间 | [default to undefined]
**creator** | **string** |  | [default to undefined]
**owner** | **string** |  | [default to undefined]

## Example

```typescript
import { OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200ResponseDataNode } from './api';

const instance: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenMovePost200ResponseDataNode = {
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
