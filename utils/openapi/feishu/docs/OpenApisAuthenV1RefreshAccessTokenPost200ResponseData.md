# OpenApisAuthenV1RefreshAccessTokenPost200ResponseData


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**access_token** | **string** | user_access_token，用于获取用户资源 | [default to undefined]
**token_type** | **string** | token 类型 | [default to undefined]
**expires_in** | **number** | access_token 的有效期，单位: 秒 | [default to undefined]
**name** | **string** | 用户姓名 | [default to undefined]
**en_name** | **string** | 用户英文名称 | [default to undefined]
**avatar_url** | **string** | 用户头像 | [default to undefined]
**avatar_thumb** | **string** | 用户头像 72x72 | [default to undefined]
**avatar_middle** | **string** | 用户头像 240x240 | [default to undefined]
**avatar_big** | **string** | 用户头像 640x640 | [default to undefined]
**open_id** | **string** | 用户在应用内的唯一标识 | [default to undefined]
**union_id** | **string** | 用户统一ID | [default to undefined]
**email** | **string** | 用户邮箱。**字段权限要求**：获取用户邮箱信息 | [default to undefined]
**enterprise_email** | **string** | 企业邮箱，请先确保已在管理后台启用飞书邮箱服务。**字段权限要求**：获取用户受雇信息 | [default to undefined]
**user_id** | **string** | 用户 user_id。**字段权限要求**：获取用户 user ID | [default to undefined]
**mobile** | **string** | 用户手机号。**字段权限要求**：获取用户手机号 | [default to undefined]
**tenant_key** | **string** | 当前企业标识 | [default to undefined]
**refresh_expires_in** | **number** | refresh_token 的有效期，单位: 秒 | [default to undefined]
**refresh_token** | **string** | 刷新用户 access_token 时使用的 token | [default to undefined]
**sid** | **string** | 用户当前登录态session的唯一标识，为空则不返回 | [default to undefined]

## Example

```typescript
import { OpenApisAuthenV1RefreshAccessTokenPost200ResponseData } from './api';

const instance: OpenApisAuthenV1RefreshAccessTokenPost200ResponseData = {
    access_token,
    token_type,
    expires_in,
    name,
    en_name,
    avatar_url,
    avatar_thumb,
    avatar_middle,
    avatar_big,
    open_id,
    union_id,
    email,
    enterprise_email,
    user_id,
    mobile,
    tenant_key,
    refresh_expires_in,
    refresh_token,
    sid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
