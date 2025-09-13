import { useEffect, useState } from "react";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import Title from "@douyinfe/semi-ui/lib/es/typography/title";
import { Layout } from "@douyinfe/semi-ui";

export function Lark2ForumIdleIdleDocument() {
  const setState = useLarkStore(state => state.setState);
  const setMessage = useLarkStore(state => state.setMessage);
  const setForumObject = useLarkStore(state => state.setForumObject);
  const [url, setUrl] = useState<string>('');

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

  useEffect(() => {
    (async () => {
      setState(LarkConvertState.Idle);
      // 获取当前活动标签页的URL
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0 && tabs[0].url) {
          const url = tabs[0].url;
          setUrl(url);
          parseUrl(url);
        }
      });
    })()
  }, []);

  return (
    <>
      <Layout style={{ marginTop: '1rem' }}>
        <Layout.Header>
          <Title heading={4}>当前页面URL</Title>
        </Layout.Header>
        <Layout.Content>
          <div>{url}</div>
          <div>{JSON.stringify(useLarkStore().forumObject)}</div>
        </Layout.Content>
      </Layout>
    </>
  );
}