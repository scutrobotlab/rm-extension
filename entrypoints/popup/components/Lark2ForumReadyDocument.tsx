import { useEffect, useState } from "react";
import { getLarkObject, getTitleFromLarkObject, LarkConvertState, LarkObject } from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { Button, Card, Form, Layout, TextArea, Tooltip, Typography } from "@douyinfe/semi-ui";
import { IconInfoCircle, IconLink } from "@douyinfe/semi-icons";
import { sendMessage } from "webext-bridge/popup";
import { ConvertLarkToForumResponse, MessageId } from "@/entrypoints/message.ts";
import { getForumObject } from "@/utils/robomaster/convert.ts";
import { Logger } from "tslog";

const logger = new Logger({ name: "Lark2ForumReadyDocument" });

enum ReadyDocumentState {
  CheckForumUrl = 1, // 检查论坛URL
  InputLarkUrl = 2, // 输入飞书文档URL
  Ready = 3, // 准备就绪
}

export function Lark2ForumReadyDocument() {
  const client = useLarkStore(state => state.client);
  const setState = useLarkStore(state => state.setState);
  const setMessage = useLarkStore(state => state.setMessage);
  const forumObject = useLarkStore(state => state.forumObject);
  const setForumObject = useLarkStore(state => state.setForumObject);

  const [readyState, setReadyState] = useState<ReadyDocumentState>(ReadyDocumentState.CheckForumUrl);
  const [larkUrl, setLarkUrl] = useState('');
  const [larkUrlError, setLarkUrlError] = useState<string | undefined>(undefined);
  const [larkObject, setLarkObject] = useState<LarkObject | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [showDraft, setShowDraft] = useState(false);

  const onError = (title: string, description: string) => {
    setMessage({
      type: 'danger',
      title,
      description,
    });
  }

  const onGetForumObject = (url: string) => {
    setLoading(true);
    const { object, error } = getForumObject(url, 'document');
    setLoading(false);
    if (error) {
      onError(error.title, error.description);
      return;
    }
    if (object) {
      logger.debug('forumObject', object);
      setShowDraft(object.draft);
      setReadyState(ReadyDocumentState.InputLarkUrl);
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
      const { object, error } = await getLarkObject(client, larkUrl, 'document');
      setLoading(false);
      if (error) {
        setLarkUrlError(error);
        return;
      }
      if (object) {
        setLarkObject(object);
        setReadyState(ReadyDocumentState.Ready);
        setMessage({
          type: 'success',
          title: '准备就绪',
          description: '已成功解析飞书文档链接，点击下方按钮开始导入。',
        });
      }
    })();
  }

  const onSubmit = async (values: any) => {
    const draft = values['draft'] as boolean;
    const reuseObjects = values['reuseObjects'] as boolean;
    const convertUserMentions = values['convertUserMentions'] as boolean;
    const forceTableHeader = values['forceTableHeader'] as boolean;
    const exportSheetStyles = values['exportSheetStyles'] as boolean;
    const colorizeHeadingNumbers = values['colorizeHeadingNumbers'] as boolean;
    const resp = await sendMessage<ConvertLarkToForumResponse>(MessageId.ConvertLarkToForum, {
      draft: draft,
      larkObject: { ...larkObject! },
      forumObject: { ...forumObject! },
      reuseObjects: reuseObjects,
      convertUserMentions: convertUserMentions,
      forceTableHeader: forceTableHeader,
      exportSheetStyles: exportSheetStyles,
      colorizeHeadingNumbers: colorizeHeadingNumbers,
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
        } else {
          onError('不支持导入', '请先前往 RoboMaster 论坛网站，再重新尝试导入。');
        }
      });
    })()
  }, []);

  const { Text } = Typography;
  return (
    <>
      <Layout style={{ marginTop: '1rem' }}>
        <Layout.Content>
          {/* 检查论坛URL */}
          {readyState === ReadyDocumentState.CheckForumUrl && <div></div>}

          {/* 输入飞书文档链接 */}
          {readyState === ReadyDocumentState.InputLarkUrl && <div>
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

          {/* 准备就绪 */}
          {readyState === ReadyDocumentState.Ready && <div>
              <Text link={{ href: larkUrl, target: '_blank' }}
                    icon={<IconLink/>} underline>{getTitleFromLarkObject(larkObject!)}</Text>
              <Form style={{ marginTop: '1rem' }} onSubmit={onSubmit}
                    initValues={{
                      draft: showDraft,
                      reuseObjects: true,
                      convertUserMentions: true,
                      forceTableHeader: false,
                      exportSheetStyles: true,
                      colorizeHeadingNumbers: true,
                    }}>
                  <Card>
                    {showDraft && <Form.Switch field={'draft'} label='保持草稿状态' labelPosition='left'/>}
                      <Form.Switch field={'reuseObjects'} label='复用已上传的资源' labelPosition='left'/>
                      <Form.Switch field={'convertUserMentions'} label='将 @用户 转换为用户名' labelPosition='left' style={{ marginTop: '0.5rem' }}/>
                      <Form.Switch field={'forceTableHeader'} label='强制为每个表格设置表头' labelPosition='left' style={{ marginTop: '0.5rem' }}/>
                      <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
                          <Tooltip content='开启后将通过临时导出 .xlsx 还原内嵌电子表格的字体、颜色、底色、边框与列宽。需为飞书自建应用开通 drive:export:readonly（或 docs:document:export）权限；未开通时将自动降级为无样式表格。'>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                  <Form.Switch field={'exportSheetStyles'} label='导出电子表格样式' labelPosition='left'/>
                                  <IconInfoCircle style={{ marginLeft: '0.5rem', cursor: 'help', color: '#666' }}/>
                              </div>
                          </Tooltip>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
                          <Tooltip content='开启后飞书自动编号标题的序号保留飞书默认蓝色，关闭则使用论坛标题默认颜色。'>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                  <Form.Switch field={'colorizeHeadingNumbers'} label='标题编号保留蓝色' labelPosition='left'/>
                                  <IconInfoCircle style={{ marginLeft: '0.5rem', cursor: 'help', color: '#666' }}/>
                              </div>
                          </Tooltip>
                      </div>
                  </Card>
                  <Button style={{ marginTop: '1rem' }} htmlType={'submit'}>开始执行</Button>
              </Form>
          </div>}
        </Layout.Content>
      </Layout>
    </>
  );
}