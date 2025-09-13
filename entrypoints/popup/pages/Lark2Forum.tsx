import { useEffect } from "react";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { Banner, Progress } from "@douyinfe/semi-ui";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { useLocation } from "react-router-dom";
import { Lark2ForumIdleIdleDocument } from "@/entrypoints/popup/components/Lark2ForumIdleDocument.tsx";

export function Lark2Forum() {
  const state = useLarkStore(state => state.state);
  const message = useLarkStore(state => state.message);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get('type') || 'document';

  // 组件加载时获取状态
  useEffect(() => {
    (async () => {
      // TODO: 获取当前状态
      // const status = await getLarkConvertStatus()
      // setStatus(status);
    })()
  }, []);

  return (
    <>
      <HeaderTitle title="Lark2Forum"/>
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
              {message.progress && <Progress
                  style={{ marginTop: '0.5rem' }}
                  percent={message.progress}
                  showInfo={true}
              />}
            </>
          }
      />}
      {state === LarkConvertState.Idle && (
        type === 'document' && <Lark2ForumIdleIdleDocument/>
      )}
      {state === LarkConvertState.Converting && <div></div>}
      {state === LarkConvertState.Success && <div></div>}
      {state === LarkConvertState.Failed && <div></div>}
      {state === LarkConvertState.Canceled && <div></div>}
    </>
  )
}
