import { useEffect, useState } from "react";
import { clearLarkConvertStatus, LarkConvertState } from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";

export function Lark2ForumIdleIdleDocument() {
  const setStatus = useLarkStore(state => state.setStatus);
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
    } else if (pathname.startsWith('/faq/')) {
      const postId = pathname.split('/')[2];
      if (!postId) {
        onError('无法导入', '无法解析FAQ ID，请检查URL是否正确。');
        return;
      }
    } else if (pathname.startsWith('/wiki/')) {
      const parts = pathname.split('/');
      const wikiId = parts[2];
      const postId = parts[3];
      if (!wikiId || !postId) {
        onError('无法导入', '无法解析Wiki ID或文章ID，请检查URL是否正确。');
        return;
      }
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
      <h2>当前页面URL</h2>
      <p>{url}</p>
    </>
  );
}