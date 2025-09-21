import { useEffect, useState } from "react";
import { getTitleFromLarkObject, LarkConvertState, LarkObject } from "@/utils/lark/convert_status.ts";
import { LarkConvertMessage, useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { Button, Card, Form, Layout, Row, Space, TextArea, Typography } from "@douyinfe/semi-ui";
import { AxiosError } from "axios";
import { larkErrorMsg } from "@/utils/lark/errors.ts";
import { IconLink } from "@douyinfe/semi-icons";
import { sendMessage } from "webext-bridge/popup";
import { ConvertLarkToForumResponse, MessageId } from "@/entrypoints/message.ts";
import * as lark from "@summer-lights/larksuiteoapi-node-sdk";
import { ForumObject } from "@/utils/robomaster/convert.ts";

enum ReadyDocumentState {
  CheckForumUrl = 1, // 检查论坛URL
  InputLarkUrl = 2, // 输入飞书文档URL
  Ready = 3, // 准备就绪
}

export function getForumObject(url: string): {
  object?: ForumObject,
  error?: {
    title: string,
    description: string,
  }
} {
  const urlObj = new URL(url);
  const domain = urlObj.hostname;
  const pathname = urlObj.pathname;
  if (domain !== 'bbs.robomaster.com') {
    return {
      error: { title: '不支持导入', description: '请先前往 RoboMaster 论坛网站，再重新尝试导入。' }
    }
  }
  if (pathname.startsWith('/article/')) {
    // article - /article/{postId}
    const postId = pathname.split('/')[2];
    if (!postId) {
      return {
        error: { title: '无法导入', description: '无法解析文章ID，请检查URL是否正确。' }
      }
    }
    return {
      object: { type: 'document', draft: false, document: { postId } },
    }
  } else if (pathname.startsWith('/faq/')) {
    // faq - /faq/{postId}
    const postId = pathname.split('/')[2];
    if (!postId) {
      return {
        error: { title: '无法导入', description: '无法解析FAQ ID，请检查URL是否正确。' },
      }
    }
    return {
      object: { type: 'faq', draft: false, faq: { postId } },
    }
  } else if (pathname.startsWith('/wiki/')) {
    // wiki - /wiki/{wikiId}/{postId}
    const parts = pathname.split('/');
    const wikiId = parts[2];
    const postId = parts[3];
    if (!wikiId || !postId) {
      return {
        error: { title: '无法导入', description: '无法解析Wiki ID或文章ID，请检查URL是否正确。' }
      }
    }
    return {
      object: { type: 'wiki-page', draft: false, wikiPage: { wikiId, postId } },
    }
  } else {
    // TODO: 正在编辑器草稿页面
    return {
      error: { title: '不支持导入', description: '请先前往你可以编辑的文章、FAQ或Wiki页面，再重新尝试导入。' }
    }
  }
}

export function Lark2ForumReady() {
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

  const onError = (title: string, description: string) => {
    setMessage({
      type: 'danger',
      title,
      description,
    });
  }

  const checkLarkUrl = (url: string) => {
    const onLarkUrlError = (msg: string | undefined) => {
      setLarkUrlError(msg);
      if (msg) setLoading(false);
    }
    setLarkUrlError(undefined);
    if (!url) {
      onLarkUrlError('请输入飞书文档链接');
      return;
    }
    let urlObj: URL;
    try {
      urlObj = new URL(url);
    } catch (e) {
      onLarkUrlError('请输入有效的飞书文档链接');
      return;
    }
    const pathname = urlObj.pathname;
    let type: 'docx' | 'wiki-page' | undefined = undefined;
    let token: string | undefined = undefined;
    if (pathname.startsWith('/docs/')) {
      onLarkUrlError('不支持旧版文档链接');
      return;
    } else if (pathname.startsWith('/docx/')) {
      // docx - /docx/{token}
      type = 'docx';
      token = pathname.split('/')[2];
      if (!token) {
        onLarkUrlError('无法解析文档ID，请检查URL是否正确。');
        return;
      }
    } else if (pathname.startsWith('/wiki/')) {
      // wiki - /wiki/{token}
      type = 'wiki-page';
      token = pathname.split('/')[2];
      if (!token) {
        onLarkUrlError('无法解析Wiki ID，请检查URL是否正确。');
        return;
      }
    } else {
      onLarkUrlError('不支持的飞书文档链接，请检查URL是否正确。');
      return;
    }

    (async () => {
      if (!client) {
        onLarkUrlError('飞书客户端未初始化，请先初始化。');
        return;
      }
      try {
        const resp = await client!.docx.document.get({
          path: {
            document_id: token,
          }
        });
        const title = resp.data?.document?.title
        switch (type) {
          case 'docx':
            setLarkObject({
              type: 'docx',
              docx: { documentId: token!, title: title || '未命名文档', }
            });
            break;
          case 'wiki-page':
            setLarkObject({
              type: 'wiki-page',
              wikiPage: { token: token!, title: title || '未命名文档', }
            });
            break;
        }

        setLoading(false);
        setReadyState(ReadyDocumentState.Ready);
        setMessage({
          type: 'success',
          title: '准备就绪',
          description: '已成功解析飞书文档链接，点击下方按钮开始导入。',
        })
      } catch (e) {
        if (e instanceof AxiosError) {
          onLarkUrlError(larkErrorMsg(e));
          return;
        }
      }
    })();
  }

  useEffect(() => {
    (async () => {
      setState(LarkConvertState.Ready);
      // 获取当前活动标签页的URL
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0 && tabs[0].url) {
          const url = tabs[0].url;
          const { object, error } = getForumObject(url);
          setLoading(false);
          if (error) {
            onError(error.title, error.description);
            return;
          }
          if (object) {
            setForumObject(object);
            setMessage({
              type: 'info',
              title: '完善信息',
              description: '请将需要导入的飞书文档链接填写到下方输入框。',
            })
          }
          setReadyState(ReadyDocumentState.InputLarkUrl);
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
              <Button onClick={() => {
                setLoading(true);
                checkLarkUrl(larkUrl);
              }} loading={loading} style={{ marginTop: '1rem' }}>下一步</Button>
            {larkUrlError && <div style={{ marginTop: '0.5rem' }}>
                <Typography.Text type={'danger'}>{larkUrlError}</Typography.Text>
            </div>}
          </div>}

          {/* 准备就绪 */}
          {readyState === ReadyDocumentState.Ready && <div>
              <Text link={{ href: larkUrl, target: '_blank' }}
                    icon={<IconLink/>} underline>{getTitleFromLarkObject(larkObject!)}</Text>
              <Form style={{ marginTop: '1rem' }}
                    onSubmit={async (values) => {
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
                    }}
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