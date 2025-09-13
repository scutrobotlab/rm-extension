import { useEffect, useState } from "react";
import { getLarkConvertStatus, LarkConvertState, LarkConvertStatus } from "@/utils/lark/convert_status.ts";
import { Banner, Progress } from "@douyinfe/semi-ui";

export function Lark2Forum() {
  const [status, setStatus] = useState<LarkConvertStatus>({ state: LarkConvertState.Idle });
  useEffect(() => {
    (async () => {
      const status = await getLarkConvertStatus();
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
      {status.state === LarkConvertState.Idle && <div></div>}
      {status.state === LarkConvertState.Converting && <div></div>}
      {status.state === LarkConvertState.Success && <div></div>}
      {status.state === LarkConvertState.Failed && <div></div>}
      {status.state === LarkConvertState.Canceled && <div></div>}
    </>
  )
}
