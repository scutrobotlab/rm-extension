import { useEffect, useState } from "react";
import { LarkConvertState, LarkObject } from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { Button, Input, Layout, Space, TextArea, Typography } from "@douyinfe/semi-ui";
import { NewLarkClient } from "@/utils/lark/client.ts";
import { AxiosError } from "axios";
import { larkErrorMsg } from "@/utils/lark/errors.ts";

const client = NewLarkClient();

export function Lark2ForumIdleIdleDocument() {
  const setState = useLarkStore(state => state.setState);
  const setMessage = useLarkStore(state => state.setMessage);
  const forumObject = useLarkStore(state => state.forumObject);
  const setForumObject = useLarkStore(state => state.setForumObject);
  const [larkUrl, setLarkUrl] = useState('');
  const [larkUrlError, setLarkUrlError] = useState<string | undefined>(undefined);

  const onError = (title: string, description: string) => {
    setMessage({
      type: 'danger',
      title,
      description,
    });
  }

  const parseUrl = (url: string) => {
    const urlObj = new URL(url);
    const domain = urlObj.hostname;
    const pathname = urlObj.pathname;
    if (domain !== 'bbs.robomaster.com') {
      onError('不支持导入', '请先前往 RoboMaster 论坛网站，再重新尝试导入。');
      return;
    }
    if (pathname.startsWith('/article/')) {
      // article - /article/{postId}
      const postId = pathname.split('/')[2];
      if (!postId) {
        onError('无法导入', '无法解析文章ID，请检查URL是否正确。');
        return;
      }
      setForumObject({ type: 'document', draft: false, document: { postId } });
    } else if (pathname.startsWith('/faq/')) {
      // faq - /faq/{postId}
      const postId = pathname.split('/')[2];
      if (!postId) {
        onError('无法导入', '无法解析FAQ ID，请检查URL是否正确。');
        return;
      }
      setForumObject({ type: 'faq', draft: false, faq: { postId } });
    } else if (pathname.startsWith('/wiki/')) {
      // wiki - /wiki/{wikiId}/{postId}
      const parts = pathname.split('/');
      const wikiId = parts[2];
      const postId = parts[3];
      if (!wikiId || !postId) {
        onError('无法导入', '无法解析Wiki ID或文章ID，请检查URL是否正确。');
        return;
      }
      setForumObject({ type: 'wiki-page', draft: false, wikiPage: { wikiId, postId } });
    } else {
      // TODO: 正在编辑器草稿页面
      onError('不支持导入', '请先前往你可以编辑的文章、FAQ或Wiki页面，再重新尝试导入。');
      return;
    }

    setMessage({
      type: 'info',
      title: '请完善信息',
      description: '请将需要导入的飞书文档链接填写到下方输入框。',
    })
  };

  const checkLarkUrl = (url: string) => {
    setLarkUrlError(undefined);
    if (!url) {
      setLarkUrlError('请输入飞书文档链接');
      return;
    }
    let urlObj: URL;
    try {
      urlObj = new URL(url);
    } catch (e) {
      setLarkUrlError('请输入有效的飞书文档链接');
      return;
    }
    const pathname = urlObj.pathname;
    let token: string | undefined = undefined;
    if (pathname.startsWith('/docs/')) {
      setLarkUrlError('不支持旧版文档链接');
      return;
    } else if (pathname.startsWith('/docx/')) {
      // docx - /docx/{token}
      token = pathname.split('/')[2];
      if (!token) {
        setLarkUrlError('无法解析文档ID，请检查URL是否正确。');
        return;
      }
    } else if (pathname.startsWith('/wiki/')) {
      // wiki - /wiki/{token}
      token = pathname.split('/')[2];
      if (!token) {
        setLarkUrlError('无法解析Wiki ID，请检查URL是否正确。');
        return;
      }
    } else {
      setLarkUrlError('不支持的飞书文档链接，请检查URL是否正确。');
      return;
    }

    (async () => {
      try {
        const resp = await client.docx.document.get({
          path: {
            document_id: token,
          }
        });
      } catch (e) {
        if (e instanceof AxiosError) {
          setLarkUrlError(larkErrorMsg(e));
          return;
        }
      }
    })();
  }

  useEffect(() => {
    (async () => {
      setState(LarkConvertState.Idle);
      // 获取当前活动标签页的URL
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0 && tabs[0].url) {
          const url = tabs[0].url;
          parseUrl(url);
        }
      });
    })()
  }, []);

  return (
    <>
      <Layout style={{ marginTop: '1rem' }}>
        <Layout.Content>
          {/* 输入飞书文档链接 */}
          {forumObject && <div>
              <TextArea
                  placeholder='请输入飞书文档链接'
                  value={larkUrl}
                  onChange={setLarkUrl}
              ></TextArea>
              <Button onClick={() => {
                checkLarkUrl(larkUrl);
              }} style={{ marginTop: '1rem' }}>下一步</Button>
            {larkUrlError && <div style={{ marginTop: '0.5rem' }}>
                <Typography.Text type={'danger'}>{larkUrlError}</Typography.Text>
            </div>}
          </div>}
        </Layout.Content>
      </Layout>
    </>
  );
}