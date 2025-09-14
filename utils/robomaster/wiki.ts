import { WikiTreeNode } from "@/utils/robomaster/openapi";

export interface WikiNode {
  key: number;
  parentId: string;
  prevId: string
}

export type WikiNodeMap = Record<string, WikiNode>;

export function buildWikiNodeMap(treeRoot: WikiTreeNode): WikiNodeMap {
  const nodeMap: WikiNodeMap = {};

  function traverse(node: WikiTreeNode, parent: WikiTreeNode | null, prev: WikiTreeNode | null) {
    nodeMap[node.postsId.toString()] = {
      key: node.key,
      parentId: parent?.key?.toString() || '',
      prevId: prev?.key?.toString() || '',
    }
    let previous: WikiTreeNode | null = null;
    for (const child of node.children) {
      traverse(child, node, previous);
      previous = child;
    }
  }

  traverse(treeRoot, null, null);
  return nodeMap;
}