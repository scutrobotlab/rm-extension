import { useEffect, useState } from "react";
import { LarkConvertState } from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import Title from "@douyinfe/semi-ui/lib/es/typography/title";
import { Layout } from "@douyinfe/semi-ui";

export function Lark2ForumIdleIdleDocument() {
  const setStatus = useLarkStore(state => state.setStatus);
  const setForumObject = useLarkStore(state => state.setForumObject);
  const [url, setUrl] = useState<string>('');

  const onError = (title: string, description: string) => {
    setStatus({
      state: LarkConvertState.Failed,
      message: {
        type: "danger",
        title,
        description,
      }
    })
  }

  const parseUrl = (url: string) => {
    const urlObj = new URL(url);
    const domain = urlObj.hostname;
    const pathname = urlObj.pathname;
    console.log('Parsed URL:', { domain, pathname });
    if (domain !== 'bbs.robomaster.com') {
      onError('无法导入', '请在 RoboMaster 论坛页面使用此功能。');
      return;
    }
    // article - /article/{postId}
    // faq - /faq/{postId}
    // wiki - /wiki/{wikiId}/{postId}
    if (pathname.startsWith('/article/')) {
      const postId = pathname.split('/')[2];
      if (!postId) {
        onError('无法导入', '无法解析文章ID，请检查URL是否正确。');
        return;
      }
      setForumObject({ type: 'document', draft: false, document: { postId } });
    } else if (pathname.startsWith('/faq/')) {
      const postId = pathname.split('/')[2];
      if (!postId) {
        onError('无法导入', '无法解析FAQ ID，请检查URL是否正确。');
        return;
      }
      setForumObject({ type: 'faq', draft: false, faq: { postId } });
    } else if (pathname.startsWith('/wiki/')) {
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
      onError('无法导入', '请在需要导入的文章、FAQ或Wiki页面打开此功能。');
      return;
    }
  };

  useEffect(() => {
    (async () => {
      setStatus({ state: LarkConvertState.Idle });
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