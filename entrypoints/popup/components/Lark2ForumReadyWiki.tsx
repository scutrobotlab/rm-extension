import { useEffect, useRef, useState } from "react";
import {
  CatalogueItem,
  getLarkObject,
  getTitleFromLarkObject,
  LarkConvertState,
  LarkObject
} from "@/utils/lark/convert_status.ts";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { Button, Card, Form, Layout, TextArea, Tooltip, Typography } from "@douyinfe/semi-ui";
import { IconInfoCircle, IconLink } from "@douyinfe/semi-icons";
import { sendMessage } from "webext-bridge/popup";
import { ConvertLarkToForumResponse, MessageId } from "@/entrypoints/message.ts";
import { getForumObject } from "@/utils/robomaster/convert.ts";
import { Lark2ForumReadyWikiCatalogue } from "@/entrypoints/popup/components/Lark2ForumReadyWikiCatalogue.tsx";
import { AxiosError } from "axios";
import { RoboMasterBBSApi } from "@/utils/robomaster/auth.ts";
import { WikiTreeNode } from "@/utils/robomaster/openapi";
import { buildWikiNodeMap, WikiNodeMap } from "@/utils/robomaster/wiki.ts";
import { Logger } from "tslog";

const logger = new Logger({ name: "Lark2ForumReadyWiki" });

enum ReadyWikiState {
  CheckForumUrl = 1, // 检查论坛URL
  InputLarkUrl = 2, // 输入飞书文档URL
  SelectCatalogue = 3, // 选择目录
  Ready = 4, // 准备就绪
}

export function Lark2ForumReadyWiki() {
  const client = useLarkStore(state => state.client);
  const setState = useLarkStore(state => state.setState);
  const setMessage = useLarkStore(state => state.setMessage);
  const forumObject = useLarkStore(state => state.forumObject);
  const setForumObject = useLarkStore(state => state.setForumObject);

  const [readyState, setReadyState] = useState<ReadyWikiState>(ReadyWikiState.CheckForumUrl);
  const [larkUrl, setLarkUrl] = useState('');
  const [larkUrlError, setLarkUrlError] = useState<string | undefined>(undefined);
  const [larkObject, setLarkObject] = useState<LarkObject | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [catalogueRoot, setCatalogueRoot] = useState<CatalogueItem | undefined>(undefined);
  const [advancedFeaturesEnabled, setAdvancedFeaturesEnabled] = useState(true);
  const formApiRef = useRef<any>(null);

  const onError = (title: string, description: string) => {
    setMessage({
      type: 'danger',
      title,
      description,
    });
  }

  const onGetForumObject = (url: string) => {
    setLoading(true);
    const { object, error } = getForumObject(url, 'wiki');
    setLoading(false);
    if (error) {
      onError(error.title, error.description);
      return;
    }
    if (object) {
      setReadyState(ReadyWikiState.InputLarkUrl);
      setForumObject(object);
      setMessage({
        type: 'info',
        title: '完善信息',
        description: '请将需要导入的飞书文档链接填写到下方输入框。',
      })
    }
  }

  const onLoadCatalogue = async (object: LarkObject) => {
    if (!object.wikiTree) {
      return;
    }
    setLoading(true);

    let treeRoot: WikiTreeNode;
    let wikiNodeMap: WikiNodeMap;
    try {
      const forumResponse = await RoboMasterBBSApi.developersServerRestWikiInfoIdPost(forumObject?.wikiSpace?.wikiId!);
      treeRoot = forumResponse.data.data.treeRoot;
      wikiNodeMap = buildWikiNodeMap(treeRoot);
    } catch (error) {
      onError('加载目录失败', error instanceof AxiosError ? error.message : '未知错误');
      setLoading(false);
      return;
    }

    const loadCatalogue = async (spaceId: string, nodeToken: string, forumNode: WikiTreeNode | undefined) => {
      const { data } = await client!.wiki.v2.spaceNode.list({
        path: {
          space_id: spaceId,
        },
        params: {
          page_size: 50,
          parent_node_token: nodeToken,
        },
      });

      // 使用 Promise.all 并行处理所有子项
      const nodePromises = data?.items?.map(async (child) => {
        const forumChildNode = forumNode?.children?.find(n => n.title === child.title);
        const forumPostId = forumChildNode?.postsId.toString();
        let children: CatalogueItem[] = [];
        if (child?.has_child) {
          // 递归加载子节点，但多个子节点的加载是并行的
          children = await loadCatalogue(spaceId, child.node_token!, forumChildNode);
        }
        return {
          larkToken: child.node_token!,
          title: child.title!,
          children: children.length > 0 ? children : undefined,
          forumPostId: forumPostId,
          forumNode: forumChildNode ? wikiNodeMap[forumPostId!] : undefined,
          option: forumChildNode ? 'overwrite' : 'insert',
          obj_type: child.obj_type,
        } as CatalogueItem;
      }) || [];

      return await Promise.all(nodePromises);
    }

    try {
      const children = await loadCatalogue(object.wikiTree.spaceId, object.wikiTree.rootToken, treeRoot);
      const catalogueRoot: CatalogueItem = {
        larkToken: object.wikiTree.rootToken,
        title: object.wikiTree.title,
        children: children,
        forumPostId: treeRoot.postsId.toString(),
        forumNode: wikiNodeMap[treeRoot.postsId.toString()],
        option: 'empty-node',
      }
      setCatalogueRoot(catalogueRoot);
    } catch (error) {
      onError('加载目录失败', error instanceof AxiosError ? error.message : '未知错误');
    }
    setLoading(false);
  }

  const onCheckLarkUrl = () => {
    setLoading(true);
    (async () => {
      const { object, error } = await getLarkObject(client, larkUrl, 'wiki');
      setLoading(false);
      if (error) {
        setLarkUrlError(error);
        return;
      }
      if (object) {
        setLarkObject(object);
        setReadyState(ReadyWikiState.SelectCatalogue);
        setMessage({
          type: 'info',
          title: '选择文档',
          description: '请选择需要导入的目录和文档，同名目录和文档会被自动覆盖。',
        })
        await onLoadCatalogue(object);
      }
    })();
  }

  const onReady = () => {
    setReadyState(ReadyWikiState.Ready);
    setMessage({
      type: 'success',
      title: '准备就绪',
      description: '还差最后一步即可开始导入，点击下方按钮开始执行。',
    });
  }

  const onSubmit = async (values: any) => {
    const selectedCatalogueKeys = useLarkStore.getState().selectedCatalogueKeys;
    const reuseObjects = values['reuseObjects'] as boolean;
    const advancedFeatures = values['advancedFeatures'] as boolean;
    const convertUserMentions = values['convertUserMentions'] as boolean;
    const forceTableHeader = values['forceTableHeader'] as boolean;
    const exportSheetStyles = values['exportSheetStyles'] as boolean;
    const colorizeHeadingNumbers = values['colorizeHeadingNumbers'] as boolean;

    const traverse = (item: CatalogueItem): boolean => {
      if (!selectedCatalogueKeys) {
        return false;
      }
      let hasNodeSelected = false;
      for (const child of item.children || []) {
        if (traverse(child)) {
          hasNodeSelected = true;
        }
      }
      if (selectedCatalogueKeys!.includes(item.larkToken)) {
        // 父节点被选中，保持不变
        return true;
      } else {
        // 父节点未被选中
        if (hasNodeSelected && !item.forumPostId) {
          // 有子节点被选中且当前节点不存在于论坛中，设置为新建空节点
          item.option = 'empty-node';
        } else {
          item.option = 'none';
        }
      }
      return false;
    }
    traverse(catalogueRoot!);
    logger.debug('Catalogue after selection:', catalogueRoot);

    // @ts-ignore
    const resp = await sendMessage<ConvertLarkToForumResponse>(MessageId.ConvertLarkToForum, {
      draft: false,
      larkObject: { ...larkObject! },
      forumObject: { ...forumObject! },
      reuseObjects: reuseObjects,
      catalogueRoot: { ...catalogueRoot! },
      selectedCatalogueKeys,
      advancedFeatures: advancedFeatures,
      convertUserMentions: convertUserMentions,
      forceTableHeader: forceTableHeader,
      exportSheetStyles: exportSheetStyles,
      colorizeHeadingNumbers: colorizeHeadingNumbers,
    }, 'background')
    if (!resp.success) {
      onError('导入失败', resp.message || '未知错误');
      return;
    }
  }

  useEffect(() => {
    (async () => {
      setState(LarkConvertState.Ready);
      // 获取当前活动标签页的URL
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0 && tabs[0].url) {
          const url = tabs[0].url;
          onGetForumObject(url);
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
          {readyState === ReadyWikiState.CheckForumUrl && <div></div>}

          {/* 输入飞书文档链接 */}
          {readyState === ReadyWikiState.InputLarkUrl && <div>
              <TextArea
                  placeholder='请输入飞书文档链接'
                  value={larkUrl}
                  onChange={setLarkUrl}
              ></TextArea>
              <Button onClick={onCheckLarkUrl} loading={loading} style={{ marginTop: '1rem' }}>下一步</Button>
            {larkUrlError && <div style={{ marginTop: '0.5rem' }}>
                <Typography.Text type={'danger'}>{larkUrlError}</Typography.Text>
            </div>}
          </div>}

          {/* 选择目录 */}
          {readyState === ReadyWikiState.SelectCatalogue && <div>
              <Lark2ForumReadyWikiCatalogue data={catalogueRoot?.children || []} loading={loading}/>
              <Button onClick={onReady} disabled={!catalogueRoot?.children}
                      style={{ marginTop: '1rem' }}>下一步</Button>
          </div>}

          {/* 准备就绪 */}
          {readyState === ReadyWikiState.Ready && <div>
              <Text link={{ href: larkUrl, target: '_blank' }}
                    icon={<IconLink/>} underline>{getTitleFromLarkObject(larkObject!)}</Text>
              <Form style={{ marginTop: '1rem' }} onSubmit={onSubmit}
                    initValues={{
                      reuseObjects: true,
                      advancedFeatures: true,
                      convertUserMentions: true,
                      forceTableHeader: false,
                      exportSheetStyles: true,
                      colorizeHeadingNumbers: true,
                    }}
                    getFormApi={(formApi: any) => {
                      formApiRef.current = formApi;
                    }}>
                  <Card>
                      <Form.Switch field={'reuseObjects'} label='复用已上传的资源' labelPosition='left'/>
                  </Card>
                  <Card style={{ marginTop: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                          <Tooltip
                              content='开启后将解锁完整功能，并自动在本轮导入的第一个顶级节点中引用 RM Extension 说明书'>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                  <Form.Switch 
                                      field={'advancedFeatures'} 
                                      label='解锁完整功能并引用'
                                      labelPosition='left'
                                      onChange={(value: boolean) => {
                                        setAdvancedFeaturesEnabled(value);
                                        if (!value && formApiRef.current) {
                                          // 如果关闭高级功能，也关闭转换用户名称、强制表头与电子表格样式导出
                                          formApiRef.current.setValue('convertUserMentions', false);
                                          formApiRef.current.setValue('forceTableHeader', false);
                                          formApiRef.current.setValue('exportSheetStyles', false);
                                          formApiRef.current.setValue('colorizeHeadingNumbers', false);
                                        }
                                      }}
                                  />
                                  <IconInfoCircle style={{ marginLeft: '0.5rem', cursor: 'help', color: '#666' }}/>
                              </div>
                          </Tooltip>
                      </div>
                      <Form.Switch 
                          field={'convertUserMentions'} 
                          label='将 @用户 转换为用户名' 
                          labelPosition='left' 
                          style={{ marginTop: '0.5rem' }}
                          disabled={!advancedFeaturesEnabled}
                      />
                      <Form.Switch 
                          field={'forceTableHeader'} 
                          label='强制为每个表格设置表头' 
                          labelPosition='left' 
                          style={{ marginTop: '0.5rem' }}
                          disabled={!advancedFeaturesEnabled}
                      />
                      <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
                          <Tooltip content='开启后将通过临时导出 .xlsx 还原内嵌电子表格的字体、颜色、底色、边框与列宽。需为飞书自建应用开通 drive:export:readonly（或 docs:document:export）权限；未开通时将自动降级为无样式表格。'>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                  <Form.Switch
                                      field={'exportSheetStyles'}
                                      label='导出电子表格样式'
                                      labelPosition='left'
                                      disabled={!advancedFeaturesEnabled}
                                  />
                                  <IconInfoCircle style={{ marginLeft: '0.5rem', cursor: 'help', color: '#666' }}/>
                              </div>
                          </Tooltip>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.5rem' }}>
                          <Tooltip content='开启后飞书自动编号标题的序号保留飞书默认蓝色，关闭则使用论坛标题默认颜色。'>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                  <Form.Switch
                                      field={'colorizeHeadingNumbers'}
                                      label='标题编号保留蓝色'
                                      labelPosition='left'
                                      disabled={!advancedFeaturesEnabled}
                                  />
                                  <IconInfoCircle style={{ marginLeft: '0.5rem', cursor: 'help', color: '#666' }}/>
                              </div>
                          </Tooltip>
                      </div>
                  </Card>
                  <Button style={{ marginTop: '1rem' }} htmlType={'submit'}>开始执行</Button>
              </Form>
          </div>}
        </Layout.Content>
      </Layout>
    </>
  );
}