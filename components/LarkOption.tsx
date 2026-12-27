import { useState, useEffect } from 'react';
import { Banner, Button, Card, Input, Space, Typography } from "@douyinfe/semi-ui";
import {
  GetAppId,
  GetAppSecret,
  LarkApi,
  SetAppId,
  SetAppSecret
} from "@/utils/lark/auth.ts";

export function LarkOption() {
  const [appId, setAppId] = useState<string>("");
  const [appSecret, setAppSecret] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  useEffect(() => {
    (async () => {
      setAppId(await GetAppId() || "");
      setAppSecret(await GetAppSecret() || "");
    })();
  }, []);

  return (
    <>
      <Card
        title={'飞书设置'}
        style={{ textAlign: 'start' }}>
        <Space
          vertical={true}>
          <Input
            addonBefore={'App ID'}
            value={appId}
            onChange={async (value) => {
              setAppId(value);
              await SetAppId(value);
            }}
            placeholder='请输入飞书 App ID'>
          </Input>
          <Input
            mode={"password"}
            addonBefore={'App Secret'}
            value={appSecret}
            onChange={async (value) => {
              setAppSecret(value);
              await SetAppSecret(value);
            }}
            placeholder='请输入飞书 App Secret'>
          </Input>
          <Button
            style={{ marginTop: 4 }}
            onClick={async (value) => {
              setSuccessMsg("");
              setErrorMsg("");
              const response = await LarkApi.openApisAuthV3TenantAccessTokenInternalPost(
                "",
                "application/json",
                {
                  app_id: appId,
                  app_secret: appSecret,
                });
              if (response.status === 200 && response.data.code === 0) {
                setSuccessMsg("连接成功");
                setErrorMsg("");
              } else {
                setErrorMsg(`连接失败: ${response.data.msg}`);
                setSuccessMsg("");
              }
            }}>
            测试连接
          </Button>
          {successMsg && (
            <Banner
              type="success"
              description={successMsg}
              closeIcon={null}
            />
          )}
          {errorMsg && (
            <Banner
              type="danger"
              description={errorMsg}
              closeIcon={null}
            />
          )}
          <Typography.Text type="tertiary" size="small">
            如需转换文档中内嵌的电子表格，请确保飞书自建应用已开通 sheets:spreadsheet:readonly（或 drive:drive:readonly）权限；如需同时还原字体、颜色、底色、边框与列宽样式，请再开通 drive:export:readonly（或 docs:document:export）权限；如需转换文档中的画板，请开通 board:whiteboard:node:read 权限并重新发布版本。
          </Typography.Text>
        </Space>
      </Card>
    </>
  );
}
