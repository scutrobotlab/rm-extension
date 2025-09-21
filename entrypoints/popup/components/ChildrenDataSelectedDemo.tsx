import React, { useMemo, useState, useCallback } from 'react';
import { get, union, pullAll } from 'lodash-es';
import { Table, Tag } from '@douyinfe/semi-ui';
import { RowSelection } from "@douyinfe/semi-ui/lib/es/table/interface";

const childrenRecordName = 'children';
const rowKey = 'larkToken';
const getKey = (record: Item): string => get(record, rowKey, 'key');

interface Item {
  larkToken: string;
  title: string;
  option: 'overwrite' | 'insert';
  forumPostId?: string;
  children?: Item[];
}

export const ChildrenDataSelectedDemo = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);

  const columns = useMemo(
    () => [
      {
        title: '文档标题',
        dataIndex: 'title',
        key: 'title',
        render: (text: string, record: Item, index: number) => {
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
        render: (text: string, record: Item, index: number) => {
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

  const data: Item[] = useMemo(
    () => [
      {
        larkToken: 'JFc9wwd0PigNlqkv7mncst5Qnne',
        title: '1. 团队建设分析',
        option: 'overwrite',
        children: [
          {
            larkToken: 'UqjVwGXbri6DhHkyB02cy0ABnU2',
            title: '1.1 本赛季成绩目标',
            option: 'overwrite',
            children: [
              {
                larkToken: 'WcCQwUJvsib02CkLgtNcGq3LnAc',
                title: '1.1.1 本赛季成绩与目标的对比',
                option: 'insert',
              }
            ]
          }
        ]
      },
      {
        larkToken: 'NlnWwEXqOiKnuPkoW3QcgDjSnkd',
        title: '1.2 本赛季技术突破目标',
        option: 'insert',
      }
    ],
    []
  );

  // 自定义禁用逻辑
  const isRecordDisabled = (record: Item) => {
    return false;
  };

  const traverse = (data: Item[], res: string[]) => {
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

  const getAllRowKeys = (data: Item[]) => {
    const allRowKeys: string[] = [];
    traverse(data, allRowKeys);
    console.log('allRowKeys', allRowKeys);
    return allRowKeys;
  };

  const findShouldSelectRowKeys = (record: Item, selected: boolean): string[] => {
    let shouldSelectRowKeys: string[];
    const children = get(record, 'children');
    let childrenRowKeys: string[] = [];
    if (Array.isArray(children)) {
      traverse(children, childrenRowKeys);
    }

    const key = getKey(record);
    if (!selected) {
      shouldSelectRowKeys = [...selectedRowKeys];
      pullAll(shouldSelectRowKeys, [key, ...childrenRowKeys]);
    } else {
      shouldSelectRowKeys = union(selectedRowKeys, [key, ...childrenRowKeys]);
    }
    return shouldSelectRowKeys;
  };

  // 选中一行时需要选中自己可选行
  const doSelect = useCallback(
    (record: Item | undefined, selected: boolean) => {
      if (!record) return;
      const rowKeys = findShouldSelectRowKeys(record, selected);
      setSelectedRowKeys(rowKeys);
      console.log('select', record, rowKeys);
    },
    [selectedRowKeys, rowKey, childrenRecordName]
  );

  // 找出所有可选的行
  const doSelectAll = useCallback((selected: boolean, selectedRows: Item[]) => {
    console.log(selected);
    let rowKeys: string[] = [];
    if (selected) {
      rowKeys = getAllRowKeys(data);
    }
    setSelectedRowKeys(rowKeys);
  }, []);

  // @ts-ignore
  const rowSelection: RowSelection<Item> = useMemo(
    () => ({
      selectedRowKeys,
      onSelect: doSelect,
      onSelectAll: doSelectAll,
    }),
    [selectedRowKeys, doSelect, doSelectAll]
  );

  return (
    <Table
      columns={columns}
      rowKey={rowKey}
      childrenRecordName={childrenRecordName}
      rowSelection={rowSelection}
      dataSource={data}
      pagination={false}
    />
  );
};