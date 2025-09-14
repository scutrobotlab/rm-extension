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