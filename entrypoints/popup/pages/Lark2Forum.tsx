import { useEffect } from "react";
import { getLarkConvertStatus, LarkConvertState } from "@/utils/lark/convert_status.ts";
import { Banner, Progress } from "@douyinfe/semi-ui";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { useLocation } from "react-router-dom";
import { Lark2ForumIdleIdleDocument } from "@/entrypoints/popup/components/Lark2ForumIdleDocument.tsx";

export function Lark2Forum() {
  const status = useLarkStore(state => state.status);
  const setStatus = useLarkStore(state => state.setStatus);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get('type') || 'document';

  // 组件加载时获取状态
  useEffect(() => {
    (async () => {
      // 获取当前状态
      const status = await getLarkConvertStatus()
      setStatus(status);
    })()
  }, []);

  return (
    <>
      <HeaderTitle title="Lark2Forum"/>
      {status.message && <Banner
          style={{ margin: '1rem 0' }}
          fullMode={false}
          type={status.message.type}
          bordered={false}
          icon={null}
          closeIcon={null}
          title={status.message.title}
          description={
            <>
              <div>{status.message.description}</div>
              {status.message.progress && <Progress
                  style={{ marginTop: '0.5rem' }}
                  percent={status.message.progress}
                  showInfo={true}
              />}
            </>
          }
      />}
      {status.state === LarkConvertState.Idle && (
        type === 'document' && <Lark2ForumIdleIdleDocument/>
      )}
      {status.state === LarkConvertState.Converting && <div></div>}
      {status.state === LarkConvertState.Success && <div></div>}
      {status.state === LarkConvertState.Failed && <div></div>}
      {status.state === LarkConvertState.Canceled && <div></div>}
    </>
  )
}
