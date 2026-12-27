import { useEffect, useState } from "react";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { Banner, Progress, Typography } from "@douyinfe/semi-ui";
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
  const waiting = params.get('waiting') === 'true';
  
  // 如果正在等待状态更新，且当前状态是 Ready，则显示过渡效果
  const [showWaitingTransition, setShowWaitingTransition] = useState(false);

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
        // 如果正在等待状态更新，且状态变为 Ready，则显示过渡效果
        const currentParams = new URLSearchParams(location.search);
        if (currentParams.get('waiting') === 'true') {
          setShowWaitingTransition(true);
        }
      }
      setClient(client);
      // TODO: 获取当前状态
      // const status = await getLarkConvertStatus()
      // setStatus(status);
    })()
  }, [location.search]);

  onMessage(MessageId.LarkConvertStateChange, (req) => {
    const { state, message } = req.data as LarkConvertStateChangeRequest;
    setState(state);
    setMessage(message);
    // 收到状态更新后，重置等待过渡效果
    setShowWaitingTransition(false);
    // 收到状态更新后，清除 waiting 参数（通过更新 URL）
    const currentParams = new URLSearchParams(location.search);
    if (currentParams.get('waiting') === 'true' && state !== LarkConvertState.Ready) {
      currentParams.delete('waiting');
      window.history.replaceState({}, '', `${location.pathname}?${currentParams.toString()}`);
    }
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
              {message.progress !== undefined && <div>
                  <Progress
                      style={{ marginTop: '0.5rem' }}
                      percent={message.progress}
                  />
                  <span>{message.progress}%</span>
              </div>}
              {type === 'wiki' && message.subProgress !== undefined && <div>
                  <Typography.Text style={{ fontSize: '12px', color: 'var(--semi-color-text-2)' }}>当前文档进度</Typography.Text>
                  <Progress
                      style={{ marginTop: '0.25rem' }}
                      percent={message.subProgress}
                  />
                  <span>{message.subProgress}%</span>
              </div>}
              {message.ioProgress !== undefined && <div>
                  <Typography.Text style={{ fontSize: '12px', color: 'var(--semi-color-text-2)' }}>
                    {message.ioProgressLabel ?? '正在处理文件'}
                  </Typography.Text>
                  <Progress
                      style={{ marginTop: '0.25rem' }}
                      percent={message.ioProgress}
                  />
                  <span>{message.ioProgress}%</span>
              </div>}
              {message.warnings && message.warnings.length > 0 && (
                <div
                  style={{
                    marginTop: '0.5rem',
                    paddingTop: '0.5rem',
                    borderTop: '1px solid rgba(0, 0, 0, 0.06)',
                    fontSize: '12px',
                    lineHeight: 1.6,
                    wordBreak: 'break-word',
                  }}
                >
                  {message.warnings.length === 1 ? (
                    <div>{message.warnings[0]}</div>
                  ) : (
                    <ul style={{ margin: 0, paddingLeft: '1rem' }}>
                      {message.warnings.map((warning, idx) => (
                        <li key={idx}>{warning}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </>
          }
      />}
      {state === LarkConvertState.Initializing && <Lark2ForumInitializing/>}
      {state === LarkConvertState.NoClient && <Lark2ForumNoClient/>}
      {state === LarkConvertState.Ready && showWaitingTransition && (
        <div>
          <Lark2ForumInitializing/>
          <Typography.Text style={{ display: 'block', marginTop: '1rem', color: 'var(--semi-color-text-2)' }}>
            正在玩命回到进行中的任务...
          </Typography.Text>
        </div>
      )}
      {state === LarkConvertState.Ready && !showWaitingTransition && <>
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
