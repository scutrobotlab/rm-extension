import React, { useMemo, useCallback, useEffect } from 'react';
import { get, union, pullAll } from 'lodash-es';
import { Table, Tag } from '@douyinfe/semi-ui';
import { RowSelection } from "@douyinfe/semi-ui/lib/es/table/interface";
import { useLarkStore } from "@/entrypoints/popup/store/lark_store.ts";

const childrenRecordName = 'children';
const rowKey = 'larkToken';
const getKey = (record: CatalogueItem): string => get(record, rowKey, 'key');

export interface CatalogueItem {
  larkToken: string;
  title: string;
  option: 'overwrite' | 'insert' | 'unknown';
  forumPostId?: string;
  children?: CatalogueItem[];
}

export const Lark2ForumReadyWikiCatalogue = ({ data, loading }: {
  data: CatalogueItem[];
  loading: boolean;
}) => {
  const selectedCatalogueKeys = useLarkStore(state => state.selectedCatalogueKeys) || [];
  const setSelectedCatalogueKeys = useLarkStore(state => state.setSelectedCatalogueKeys) || (() => {
  });

  useEffect(() => {
    // 初始化时选中所有可选行
    const allRowKeys = getAllRowKeys(data);
    setSelectedCatalogueKeys(allRowKeys);
  }, [data]);

  const columns = useMemo(
    () => [
      {
        title: '文档标题',
        dataIndex: 'title',
        key: 'title',
        width: '200px',
        render: (text: string, record: CatalogueItem, index: number) => {
          return <span title={text} style={{
            display: 'inline-block',
            maxWidth: '160px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>{text}</span>;
        }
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

  // 自定义禁用逻辑
  const isRecordDisabled = (record: CatalogueItem) => {
    return false;
  };

  const traverse = (data: CatalogueItem[], res: string[]) => {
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
  };

  const getAllRowKeys = (data: CatalogueItem[]) => {
    const allRowKeys: string[] = [];
    traverse(data, allRowKeys);
    console.log('allRowKeys', allRowKeys);
    return allRowKeys;
  };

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
      console.log('select', record, rowKeys);
    },
    [selectedCatalogueKeys, rowKey, childrenRecordName, data]
  );

  // 找出所有可选的行
  const doSelectAll = useCallback((selected: boolean, selectedRows: CatalogueItem[]) => {
    console.log(selected);
    let rowKeys: string[] = [];
    if (selected) {
      rowKeys = getAllRowKeys(data);
    }
    setSelectedCatalogueKeys(rowKeys);
  }, [data]);

  // @ts-ignore
  const rowSelection: RowSelection<CatalogueItem> = useMemo(
    () => ({
      selectedRowKeys: selectedCatalogueKeys,
      onSelect: doSelect,
      onSelectAll: doSelectAll,
    }),
    [selectedCatalogueKeys, doSelect, doSelectAll]
  );

  return (
    <Table
      loading={loading}
      columns={columns}
      rowKey={rowKey}
      childrenRecordName={childrenRecordName}
      rowSelection={rowSelection}
      dataSource={data}
      pagination={false}
    />
  );
};