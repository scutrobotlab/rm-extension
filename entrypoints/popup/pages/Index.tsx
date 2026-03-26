import { useEffect, useState } from "react";
import { Button, Card, Space, Switch, Typography } from "@douyinfe/semi-ui";
import { IconArrowRight, IconHelpCircle, IconInfoCircle, IconSetting } from "@douyinfe/semi-icons";
import { storage } from '#imports';
import { Link, useNavigate } from "react-router-dom";
import { HeaderTitle } from "@/components/HeaderTitle.tsx";
import { sendMessage } from "webext-bridge/popup";
import { GetLarkConvertStatusResponse, MessageId } from "@/entrypoints/message.ts";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";

export function Index() {
  const navigate = useNavigate();
  const [rmLiveEnabled, setRmLiveEnabled] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const resp = await sendMessage<GetLarkConvertStatusResponse>(MessageId.GetLarkConvertStatus, {}, 'background');
        if (resp.success) {
          const { state, type } = resp;
          if (state === LarkConvertState.Converting && type) {
            navigate(`/lark2forum?type=${type}&waiting=true`);
          }
        }
      } catch (error) {
        console.error('查询转换状态失败:', error);
      }
    })();

    storage.getItem<boolean>('local:rmlive_enabled').then((val) => {
      setRmLiveEnabled(val ?? false);
    });
  }, [navigate]);

  const handleRmLiveToggle = async (checked: boolean) => {
    setRmLiveEnabled(checked);
    await storage.setItem('local:rmlive_enabled', checked);
    if (!checked) {
      const tabs = await chrome.tabs.query({ url: ['https://www.robomaster.com/live*', 'http://www.robomaster.com/live*'] });
      for (const tab of tabs) {
        if (tab.id != null) chrome.tabs.reload(tab.id);
      }
    }
  };

  return (
    <>
      <HeaderTitle
        style={{ marginBottom: '2rem' }}
        title='RM Extension'
        showBack={false} />
      <Space spacing='medium' vertical={true}>
        <Card
          style={{ width: '100%' }}
          title='官网系列'>
          <Space align='center' style={{ width: '100%', justifyContent: 'space-between' }}>
            <Space vertical={true} spacing={2} align='start'>
              <Typography.Text strong>启动 RMLive</Typography.Text>
              <Typography.Text type='tertiary' size='small'>更好的 RoboMaster 直播间</Typography.Text>
            </Space>
            <Switch checked={rmLiveEnabled} onChange={handleRmLiveToggle} />
          </Space>
        </Card>

        <Card
          style={{ width: '100%' }}
          title='飞书系列'>
          <Space
            vertical={true}
            align={'start'}>
            <Link to={'/lark2forum?type=document'}>
              <Button
                iconPosition={'right'}
                icon={<IconArrowRight />}>
                飞书文档转 RM 论坛文章
              </Button>
            </Link>
            <Link to={'/lark2forum?type=wiki'}>
              <Button
                iconPosition={'right'}
                icon={<IconArrowRight />}>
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
              icon={<IconHelpCircle />}>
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
                icon={<IconSetting />}>
                选项
              </Button>
              <Link to={'/about'}>
                <Button
                  iconPosition={'right'}
                  icon={<IconInfoCircle />}>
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
