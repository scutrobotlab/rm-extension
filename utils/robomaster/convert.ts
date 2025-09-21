export interface ForumObject {
  type: 'document' | 'faq' | 'wiki-page' | 'wiki-space'; // 对象类型
  draft: boolean; // 是否为草稿
  document?: {
    postId: string; // 文章ID
  },
  faq?: {
    postId: string; // FAQ ID
  },
  wikiPage?: {
    wikiId: string; // Wiki ID
    postId: string; // 文章ID
  },
  wikiSpace?: {
    wikiId: string; // Wiki ID
  },
}

export function getPostIdFromForumObject(forumObject: ForumObject): string | undefined {
  switch (forumObject.type) {
    case 'document':
      return forumObject.document?.postId;
    case 'faq':
      return forumObject.faq?.postId;
    case 'wiki-page':
      return forumObject.wikiPage?.postId;
    case 'wiki-space':
      return undefined;
  }
}

export function getForumObject(url: string, type: 'document' | 'wiki'): {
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
  switch (type) {
    case "document":
      // 文章、FAQ、Wiki 页面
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
        // wiki-page - /wiki/{wikiId}/{postId}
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
    case 'wiki':
      // wiki-space - /wiki/{wikiId}/**
      if (pathname.startsWith('/wiki/')) {
        // wiki-space - /wiki/{wikiId}/**
        const parts = pathname.split('/');
        const wikiId = parts[2];
        if (!wikiId) {
          return {
            error: { title: '无法导入', description: '无法解析Wiki ID，请检查URL是否正确。' }
          }
        }
        return {
          object: { type: 'wiki-space', draft: false, wikiSpace: { wikiId } },
        }
      }
      return {
        error: { title: '不支持导入', description: '请先前往你可以编辑的Wiki页面，再重新尝试导入。' }
      }
    default:
      throw new Error(`Unsupported forum object type: ${type}`);
  }
}
