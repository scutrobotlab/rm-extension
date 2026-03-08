import React, { useMemo, useCallback, useEffect } from 'react';
import { get, union, pullAll } from 'lodash-es';
import { Table, Tag } from '@douyinfe/semi-ui';
import { RowSelection } from "@douyinfe/semi-ui/lib/es/table/interface";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";
import { CatalogueItem } from "@/utils/lark/convert_status.ts";

const childrenRecordName = 'children';
const rowKey = 'larkToken';
const getKey = (record: CatalogueItem): string => get(record, rowKey, 'key');

// 递归过滤掉 obj_type 有值但不是 docx 的节点（如电子表格、思维导图等）
const filterDocxOnly = (items: CatalogueItem[]): CatalogueItem[] =>
  items
    .filter(item => !item.obj_type || item.obj_type === 'docx')
    .map(item => ({
      ...item,
      children: item.children ? filterDocxOnly(item.children) : item.children,
    }));

export const Lark2ForumReadyWikiCatalogue = ({ data, loading }: {
  data: CatalogueItem[];
  loading: boolean;
}) => {
  const selectedCatalogueKeys = useLarkStore(state => state.selectedCatalogueKeys) || [];
  const setSelectedCatalogueKeys = useLarkStore(state => state.setSelectedCatalogueKeys) || (() => {
  });

  const filteredData = useMemo(() => filterDocxOnly(data), [data]);

  const columns = useMemo(
    () => [
      {
        title: '文档标题',
        dataIndex: 'title',
        key: 'title',
        width: '260px',
      },
      {
        title: '选项',
        dataIndex: 'option',
        key: 'option',
        render: (text: string, record: CatalogueItem, index: number) => {
          switch (record.option) {
            case "overwrite":
              return <Tag color="orange">覆盖</Tag>;
            case "insert":
              return <Tag color="blue">新建</Tag>;
            default:
              return <Tag color="grey">未知</Tag>;
          }
        },
      }
    ],
    []
  );

  // 自定义禁用逻辑（过滤后所有节点均可选，保留回调供 rowSelection 使用）
  const isRecordDisabled = useCallback((_record: CatalogueItem) => false, []);

  const traverse = useCallback((data: CatalogueItem[], res: string[]) => {
    for (let record of data) {
      const children = get(record, 'children');
      const disabled = isRecordDisabled(record);
      if (!disabled) {
        const key = getKey(record);
        res.push(key);
      }
      if (Array.isArray(children)) {
        traverse(children, res);
      }
    }
  }, [isRecordDisabled]);

  const getAllRowKeys = useCallback((data: CatalogueItem[]) => {
    const allRowKeys: string[] = [];
    traverse(data, allRowKeys);
    // logger.debug('allRowKeys', allRowKeys);
    return allRowKeys;
  }, [traverse]);

  useEffect(() => {
    // 初始化时选中所有可选行（基于过滤后的数据）
    const allRowKeys = getAllRowKeys(filteredData);
    setSelectedCatalogueKeys(allRowKeys);
  }, [filteredData, getAllRowKeys, setSelectedCatalogueKeys]);

  const findShouldSelectRowKeys = (record: CatalogueItem, selected: boolean): string[] => {
    let shouldSelectRowKeys: string[];
    const children = get(record, 'children');
    let childrenRowKeys: string[] = [];
    if (Array.isArray(children)) {
      traverse(children, childrenRowKeys);
    }

    const key = getKey(record);
    if (!selected) {
      shouldSelectRowKeys = [...selectedCatalogueKeys];
      pullAll(shouldSelectRowKeys, [key, ...childrenRowKeys]);
    } else {
      shouldSelectRowKeys = union(selectedCatalogueKeys, [key, ...childrenRowKeys]);
    }
    return shouldSelectRowKeys;
  };

  // 选中一行时需要选中自己可选行
  const doSelect = useCallback(
    (record: CatalogueItem | undefined, selected: boolean) => {
      if (!record) return;
      const rowKeys = findShouldSelectRowKeys(record, selected);
      setSelectedCatalogueKeys(rowKeys);
      // logger.debug('select', record, rowKeys);
    },
    [selectedCatalogueKeys, rowKey, childrenRecordName, data]
  );

  // 找出所有可选的行
  const doSelectAll = useCallback((selected: boolean, selectedRows: CatalogueItem[]) => {
    // logger.debug(selected);
    let rowKeys: string[] = [];
    if (selected) {
      rowKeys = getAllRowKeys(filteredData);
    }
    setSelectedCatalogueKeys(rowKeys);
  }, [filteredData, getAllRowKeys, setSelectedCatalogueKeys]);

  // @ts-ignore
  const rowSelection: RowSelection<CatalogueItem> = useMemo(
    () => ({
      selectedRowKeys: selectedCatalogueKeys,
      onSelect: doSelect,
      onSelectAll: doSelectAll,
      getCheckboxProps: (record: CatalogueItem) => ({
        disabled: isRecordDisabled(record),
      }),
    }),
    [selectedCatalogueKeys, doSelect, doSelectAll, isRecordDisabled]
  );

  return (
    <Table
      loading={loading}
      columns={columns}
      rowKey={rowKey}
      childrenRecordName={childrenRecordName}
      rowSelection={rowSelection}
      dataSource={filteredData}
      pagination={false}
    />
  );
};