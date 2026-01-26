import { useEffect } from "react";
import { Button, Card, Layout, Space, Typography } from "@douyinfe/semi-ui";
import { IconArrowRight, IconHelpCircle, IconInfoCircle, IconSetting } from "@douyinfe/semi-icons";
import { Link, useNavigate } from "react-router-dom";
import { HeaderTitle } from "@/components/HeaderTitle.tsx";
import { sendMessage } from "webext-bridge/popup";
import { GetLarkConvertStatusResponse, MessageId } from "@/entrypoints/message.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";

export function Index() {
  const navigate = useNavigate();

  useEffect(() => {
    // 检查是否有正在进行的转换任务
    (async () => {
      try {
        const resp = await sendMessage<GetLarkConvertStatusResponse>(MessageId.GetLarkConvertStatus, {}, 'background');
        if (resp.success) {
          const { state, type } = resp;
          // 如果正在转换，自动导航到对应的转换页面
          if (state === LarkConvertState.Converting && type) {
            navigate(`/lark2forum?type=${type}&waiting=true`);
          }
        }
      } catch (error) {
        console.error('查询转换状态失败:', error);
      }
    })();
  }, [navigate]);

  return (
    <>
      <HeaderTitle
        style={{ marginBottom: '2rem' }}
        title='RM Extension'
        showBack={false}/>
      <Space spacing='medium' vertical={true}>
        <Card
          style={{ width: '100%' }}
          title='飞书系列'>
          <Space
            vertical={true}
            align={'start'}>
            <Link to={'/lark2forum?type=document'}>
              <Button
                iconPosition={'right'}
                icon={<IconArrowRight/>}>
                飞书文档转 RM 论坛文章
              </Button>
            </Link>
            <Link to={'/lark2forum?type=wiki'}>
              <Button
                iconPosition={'right'}
                icon={<IconArrowRight/>}>
                飞书知识库转 RM 论坛专栏
              </Button>
            </Link>
          </Space>
        </Card>

        <Card
          style={{ width: '100%' }}
          title='设置与帮助'>
          <Space
            vertical={true}
            align={'start'}>
            <Button
              onClick={async () => {
                await chrome.tabs.create({ url: 'https://bbs.robomaster.com/article/814495' });
              }}
              iconPosition={'right'}
              icon={<IconHelpCircle/>}>
              使用说明书
            </Button>
            <Space
              vertical={false}
              align={'start'}>
              <Button
                onClick={async () => {
                  await chrome.runtime.openOptionsPage();
                }}
                iconPosition={'right'}
                icon={<IconSetting/>}>
                选项
              </Button>
              <Link to={'/about'}>
                <Button
                  iconPosition={'right'}
                  icon={<IconInfoCircle/>}>
                  关于
                </Button>
              </Link>
            </Space>
          </Space>
        </Card>
      </Space>
    </>
  );
}
