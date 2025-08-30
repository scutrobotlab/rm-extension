# OpenApisWikiV2SpacesSpaceIdNodesGet200ResponseDataItemsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**space_id** | **string** | 知识库id | [optional] [default to undefined]
**node_token** | **string** | 节点token | [optional] [default to undefined]
**obj_token** | **string** | 文档token，可以根据obj_type判断是属于doc、sheet还是mindnote的token(对于快捷方式，该字段是对应的实体的obj_token) | [optional] [default to undefined]
**obj_type** | **string** | 文档类型，对于快捷方式，该字段是对应的实体的obj_type  可选值有：  doc：doc sheet：sheet mindnote：mindnote bitable：bitable file：file docx：docx | [optional] [default to undefined]
**parent_node_token** | **string** | 节点的父亲token | [optional] [default to undefined]
**node_type** | **string** | 节点类型  可选值有：  origin：实体 shortcut：快捷方式 | [optional] [default to undefined]
**origin_node_token** | **string** | 快捷方式对应的实体node_token，当创建节点为快捷方式时，需要传该值 | [optional] [default to undefined]
**origin_space_id** | **string** | 快捷方式对应的实体所在的spaceid | [optional] [default to undefined]
**has_child** | **boolean** | 是否有子节点 | [optional] [default to undefined]
**title** | **string** | 文档标题 | [optional] [default to undefined]
**obj_create_time** | **string** | 文档创建时间 | [optional] [default to undefined]
**obj_edit_time** | **string** | 文档最近编辑时间 | [optional] [default to undefined]
**node_create_time** | **string** | 节点创建时间 | [optional] [default to undefined]
**creator** | **string** |  | [optional] [default to undefined]
**owner** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { OpenApisWikiV2SpacesSpaceIdNodesGet200ResponseDataItemsInner } from './api';

const instance: OpenApisWikiV2SpacesSpaceIdNodesGet200ResponseDataItemsInner = {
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
