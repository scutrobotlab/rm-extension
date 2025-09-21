import { useEffect, useState } from "react";
import { getLarkObject, getTitleFromLarkObject, LarkConvertState, LarkObject } from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { Button, Card, Form, Layout, TextArea, Typography } from "@douyinfe/semi-ui";
import { IconLink } from "@douyinfe/semi-icons";
import { sendMessage } from "webext-bridge/popup";
import { ConvertLarkToForumResponse, MessageId } from "@/entrypoints/message.ts";
import { getForumObject } from "@/utils/robomaster/convert.ts";
import {
  CatalogueItem,
  Lark2ForumReadyWikiCatalogue
} from "@/entrypoints/popup/components/Lark2ForumReadyWikiCatalogue.tsx";

enum ReadyWikiState {
  CheckForumUrl = 1, // 检查论坛URL
  InputLarkUrl = 2, // 输入飞书文档URL
  SelectCatalogue = 3, // 选择目录
  Ready = 4, // 准备就绪
}

export function Lark2ForumReadyWiki() {
  const client = useLarkStore(state => state.client);
  const setState = useLarkStore(state => state.setState);
  const setMessage = useLarkStore(state => state.setMessage);
  const forumObject = useLarkStore(state => state.forumObject);
  const setForumObject = useLarkStore(state => state.setForumObject);

  const [readyState, setReadyState] = useState<ReadyWikiState>(ReadyWikiState.CheckForumUrl);
  const [larkUrl, setLarkUrl] = useState('');
  const [larkUrlError, setLarkUrlError] = useState<string | undefined>(undefined);
  const [larkObject, setLarkObject] = useState<LarkObject | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const onError = (title: string, description: string) => {
    setMessage({
      type: 'danger',
      title,
      description,
    });
  }

  const onGetForumObject = (url: string) => {
    setLoading(true);
    const { object, error } = getForumObject(url, 'wiki');
    setLoading(false);
    if (error) {
      onError(error.title, error.description);
      return;
    }
    if (object) {
      setReadyState(ReadyWikiState.InputLarkUrl);
      setForumObject(object);
      setMessage({
        type: 'info',
        title: '完善信息',
        description: '请将需要导入的飞书文档链接填写到下方输入框。',
      })
    }
  }

  const onCheckLarkUrl = () => {
    setLoading(true);
    (async () => {
      const { object, error } = await getLarkObject(client, larkUrl);
      setLoading(false);
      if (error) {
        setLarkUrlError(error);
        return;
      }
      if (object) {
        setLarkObject(object);
        setReadyState(ReadyWikiState.SelectCatalogue);
        setMessage({
          type: 'info',
          title: '选择文档',
          description: '请在下方选择需要导入的目录和文档。',
        })
      }
    })();
  }

  const onReady = () => {
    setReadyState(ReadyWikiState.Ready);
    setMessage({
      type: 'success',
      title: '准备就绪',
      description: '还差最后一步即可开始导入，点击下方按钮开始执行。',
    });
  }

  const onSubmit = async (values: any) => {
    const draft = values['draft'] as boolean;
    const reuseObjects = values['reuseObjects'] as boolean;
    const resp = await sendMessage<ConvertLarkToForumResponse>(MessageId.ConvertLarkToForum, {
      draft: draft,
      larkObject: { ...larkObject! },
      forumObject: { ...forumObject! },
      reuseObjects: reuseObjects,
    }, 'background')
    if (!resp.success) {
      onError('导入失败', resp.message || '未知错误');
      return;
    }
  }

  useEffect(() => {
    (async () => {
      setState(LarkConvertState.Ready);
      // 获取当前活动标签页的URL
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0 && tabs[0].url) {
          const url = tabs[0].url;
          onGetForumObject(url);
        }
      });
    })()
  }, []);

  const data: CatalogueItem[] = [
    {
      larkToken: 'JFc9wwd0PigNlqkv7mncst5Qnne',
      title: '1. 团队建设分析',
      option: 'overwrite',
      children: [
        {
          larkToken: 'UqjVwGXbri6DhHkyB02cy0ABnU2',
          title: '1.1 本赛季成绩目标',
          option: 'overwrite',
          children: [
            {
              larkToken: 'WcCQwUJvsib02CkLgtNcGq3LnAc',
              title: '1.1.1 本赛季成绩与目标的对比',
              option: 'insert',
            }
          ]
        }
      ]
    },
    {
      larkToken: 'NlnWwEXqOiKnuPkoW3QcgDjSnkd',
      title: '1.2 本赛季技术突破目标',
      option: 'insert',
    }
  ];

  const { Text } = Typography;
  return (
    <>
      <Layout style={{ marginTop: '1rem' }}>
        <Layout.Content>
          {/* 检查论坛URL */}
          {readyState === ReadyWikiState.CheckForumUrl && <div></div>}

          {/* 输入飞书文档链接 */}
          {readyState === ReadyWikiState.InputLarkUrl && <div>
              <TextArea
                  placeholder='请输入飞书文档链接'
                  value={larkUrl}
                  onChange={setLarkUrl}
              ></TextArea>
              <Button onClick={onCheckLarkUrl} loading={loading} style={{ marginTop: '1rem' }}>下一步</Button>
            {larkUrlError && <div style={{ marginTop: '0.5rem' }}>
                <Typography.Text type={'danger'}>{larkUrlError}</Typography.Text>
            </div>}
          </div>}

          {/* 选择目录 */}
          {readyState === ReadyWikiState.SelectCatalogue && <div>
              <Lark2ForumReadyWikiCatalogue data={data}/>
              <Button onClick={onReady} style={{ marginTop: '1rem' }}>下一步</Button>
          </div>}

          {/* 准备就绪 */}
          {readyState === ReadyWikiState.Ready && <div>
              <Text link={{ href: larkUrl, target: '_blank' }}
                    icon={<IconLink/>} underline>{getTitleFromLarkObject(larkObject!)}</Text>
              <Form style={{ marginTop: '1rem' }} onSubmit={onSubmit}
                    initValues={{
                      draft: false,
                      reuseObjects: true,
                    }}>
                  <Card>
                      <Form.Switch field={'draft'} label='作为草稿导入' labelPosition='left'/>
                      <Form.Switch field={'reuseObjects'} label='复用已上传的资源' labelPosition='left'/>
                  </Card>
                  <Button style={{ marginTop: '1rem' }} htmlType={'submit'}>开始执行</Button>
              </Form>
          </div>}
        </Layout.Content>
      </Layout>
    </>
  );
}