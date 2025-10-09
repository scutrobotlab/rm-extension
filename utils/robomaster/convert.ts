export interface ForumObject {
  type: 'document' | 'faq' | 'wiki-page' | 'wiki-space'; // 对象类型
  draft: boolean; // 是否为草稿
  document?: {
    postId: string; // 文章ID
    previousId?: string;
  },
  faq?: {
    postId: string; // FAQ ID
    previousId?: string;
  },
  wikiPage?: {
    wikiId: string; // Wiki ID
    postId: string; // 文章ID
    previousId?: string;
    parentNodeId?: string;
    prevBrotherNodeId?: string;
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
      } else if (pathname.startsWith('/draft/editor')) {
        // draft-new
        // - /draft/editor/new?t=ARTICLE&draftId={draftId}
        // - /draft/editor/new?t=FAQ&draftId={draftId}
        // - /draft/editor/new?t=WIKI&wikiId={wikiId}&parentNodeId={parentNodeId}&prevBrotherNodeId={prevBrotherNodeId}&draftId={draftId}
        // draft-update
        // - /draft/editor/{postId}?t=ARTICLE&from=detail&draftId={draftId}
        // - /draft/editor/{postId}?t=FAQ&from=detail&draftId={draftId}
        // - /draft/editor/{postId}?t=WIKI&wikiId={wikiId}&from=detail&draftId={draftId}

        const params = urlObj.searchParams;
        const draftId = params.get('draftId');
        const wikiId = params.get('wikiId');
        const parentNodeId = params.get('parentNodeId') || undefined;
        const prevBrotherNodeId = params.get('prevBrotherNodeId') || undefined;
        if (!draftId) {
          return {
            error: { title: '无法导入', description: '无法解析草稿ID，请点击右下角的保存草稿后重试。' }
          }
        }
        const t = params.get('t');
        if (!t) {
          return {
            error: { title: '无法导入', description: '无法解析对象类型，请检查URL是否正确。' }
          }
        }
        if (pathname.startsWith('/draft/editor/new')) {
          // 新建草稿
          switch (t) {
            case 'ARTICLE':
              return {
                object: { type: 'document', draft: true, document: { postId: draftId } },
              }
            case 'FAQ':
              return {
                object: { type: 'faq', draft: true, faq: { postId: draftId } },
              }
            case 'WIKI':
              if (!wikiId) {
                return {
                  error: { title: '无法导入', description: '无法解析Wiki ID，请检查URL是否正确。' }
                }
              }
              return {
                object: {
                  type: 'wiki-page',
                  draft: true,
                  wikiPage: { wikiId, postId: draftId, parentNodeId, prevBrotherNodeId }
                },
              }
          }
          return {
            error: { title: '无法导入', description: '无法解析草稿类型，请检查URL是否正确。' }
          }
        } else {
          // 更新草稿
          const previousId = pathname.split('/')[3];
          if (!previousId) {
            return {
              error: { title: '无法导入', description: '无法解析草稿所属文章ID，请检查URL是否正确。' }
            }
          }
          switch (t) {
            case 'ARTICLE':
              return {
                object: { type: 'document', draft: true, document: { postId: draftId, previousId } },
              }
            case 'FAQ':
              return {
                object: { type: 'faq', draft: true, faq: { postId: draftId, previousId } },
              }
            case 'WIKI':
              if (!wikiId) {
                return {
                  error: { title: '无法导入', description: '无法解析Wiki ID，请检查URL是否正确。' }
                }
              }
              return {
                object: {
                  type: 'wiki-page',
                  draft: true,
                  wikiPage: { wikiId, postId: draftId, previousId, parentNodeId, prevBrotherNodeId }
                },
              }
          }
          return {
            error: { title: '无法导入', description: '无法解析草稿类型，请检查URL是否正确。' }
          }
        }
      } else {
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
