# OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**target_parent_token** | **string** | 目标父节点token  示例值：\&quot;wikcnKQ1k3p******8Vabce\&quot; | [optional] [default to undefined]
**target_space_id** | **string** |   目标知识空间id  示例值：\&quot;6946843325487912356\&quot; | [optional] [default to undefined]
**title** | **string** | 复制后的新标题。如果填空，则新标题为空。如果不填，则使用原节点标题。  示例值：\&quot;新标题。\&quot; | [optional] [default to undefined]

## Example

```typescript
import { OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest } from './api';

const instance: OpenApisWikiV2SpacesSpaceIdNodesNodeTokenCopyPostRequest = {
    target_parent_token,
    target_space_id,
    title,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
