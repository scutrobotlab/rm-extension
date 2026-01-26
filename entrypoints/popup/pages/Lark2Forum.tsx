import { useEffect } from "react";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { Banner, Progress } from "@douyinfe/semi-ui";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { useLocation } from "react-router-dom";
import { Lark2ForumReadyDocument } from "@/entrypoints/popup/components/Lark2ForumReadyDocument.tsx";
import { onMessage } from "webext-bridge/popup";
import { LarkConvertStateChangeRequest, MessageId } from "@/entrypoints/message.ts";
import { Lark2ForumSuccess } from "@/entrypoints/popup/components/Lark2ForumSuccess.tsx";
import { Lark2ForumFailed } from "@/entrypoints/popup/components/Lark2ForumFailed.tsx";
import { Lark2ForumConverting } from "@/entrypoints/popup/components/Lark2ForumConverting.tsx";
import { Lark2ForumCanceled } from "@/entrypoints/popup/components/Lark2ForumCanceled.tsx";
import { NewLarkClient } from "@/utils/lark/client.ts";
import { Lark2ForumNoClient } from "@/entrypoints/popup/components/Lark2ForumNoClient.tsx";
import { Lark2ForumInitializing } from "@/entrypoints/popup/components/Lark2ForumInitializing.tsx";
import { Lark2ForumReadyWiki } from "@/entrypoints/popup/components/Lark2ForumReadyWiki.tsx";
import { HeaderTitle } from "@/components/HeaderTitle.tsx";

export function Lark2Forum() {
  const state = useLarkStore(state => state.state);
  const setState = useLarkStore(state => state.setState);
  const message = useLarkStore(state => state.message);
  const setMessage = useLarkStore(state => state.setMessage);
  const setClient = useLarkStore(state => state.setClient);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get('type') || 'document';

  // 组件加载时获取状态
  useEffect(() => {
    (async () => {
      // 创建飞书客户端
      const client = await NewLarkClient();
      const token = await client.tokenManager.getTenantAccessToken();
      if (!token) {
        setState(LarkConvertState.NoClient);
        setMessage({
          type: 'danger',
          title: '认证失败',
          description: '请前往选项检查飞书 AppId 和 AppSecret 是否配置正确。',
        });
        return;
      } else {
        setState(LarkConvertState.Ready);
      }
      setClient(client);
      // TODO: 获取当前状态
      // const status = await getLarkConvertStatus()
      // setStatus(status);
    })()
  }, []);

  onMessage(MessageId.LarkConvertStateChange, (req) => {
    const { state, message } = req.data as LarkConvertStateChangeRequest;
    setState(state);
    setMessage(message);
    return {
      success: true,
      message: '',
      data: {}
    }
  })

  return (
    <>
      {type === 'document' && <HeaderTitle title={"飞书文档导入论坛"} heading={3} disabled={state === LarkConvertState.Converting}/>}
      {type === 'wiki' && <HeaderTitle title={"飞书知识库转论坛"} heading={3} disabled={state === LarkConvertState.Converting}/>}
      {message && <Banner
          style={{ margin: '1rem 0' }}
          fullMode={false}
          type={message.type}
          bordered={false}
          icon={null}
          closeIcon={null}
          title={message.title}
          description={
            <>
              <div>{message.description}</div>
              {message.progress && <div>
                  <Progress
                      style={{ marginTop: '0.5rem' }}
                      percent={message.progress}
                  />
                  <span>{message.progress}%</span>
              </div>}
            </>
          }
      />}
      {state === LarkConvertState.Initializing && <Lark2ForumInitializing/>}
      {state === LarkConvertState.NoClient && <Lark2ForumNoClient/>}
      {state === LarkConvertState.Ready && <>
        {type === 'document' && <Lark2ForumReadyDocument/>}
        {type === 'wiki' && <Lark2ForumReadyWiki/>}
      </>}
      {state === LarkConvertState.Converting && <Lark2ForumConverting/>}
      {state === LarkConvertState.Success && <Lark2ForumSuccess/>}
      {state === LarkConvertState.Failed && <Lark2ForumFailed/>}
      {state === LarkConvertState.Canceled && <Lark2ForumCanceled/>}
    </>
  )
}
