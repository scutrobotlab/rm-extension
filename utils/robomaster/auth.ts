const RMMetaKey = import.meta.env.VITE_RM_META_KEY;

// 获取 RoboMaster Meta Key
export async function GetMetaKey(): Promise<chrome.cookies.Cookie | null> {
  if (RMMetaKey) {
    // 优先使用环境变量中的 Key，适用于测试和调试
    console.log("Using RM Meta Key from environment variable");
    return RMMetaKey;
  }

  // 从浏览器 Cookie 中获取
  return await chrome.cookies.get({
    url: "https://www.robomaster.com/",
    name: "_meta_key"
  });
}