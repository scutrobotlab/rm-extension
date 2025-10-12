import { HeaderTitle } from "@/components/HeaderTitle.tsx";
import Icon from "@/assets/icon.png";
import { Space, Typography } from '@douyinfe/semi-ui';
import { Highlight } from '@douyinfe/semi-ui';

export function About() {
  const { Title, Paragraph, Text } = Typography;
  const manifest = chrome.runtime.getManifest();

  return (
    <>
      <div style={{ textAlign: 'center' }}>
        <img src={Icon} alt="Logo" width={128}/>
      </div>
      <HeaderTitle title='关于'/>
      <Space vertical style={{ textAlign: 'center', marginTop: 24 }}>
        <Title heading={6}>
          <Highlight
            sourceString={'RM Extension 拓展 RM 无限可能'}
            searchWords={['RM Extension']}
            highlightStyle={{
              borderRadius: 6,
              marginLeft: 4,
              marginRight: 4,
              paddingLeft: 4,
              paddingRight: 4,
              paddingBottom: 2,
              backgroundColor: 'var(--semi-color-primary)',
              color: 'rgba(var(--semi-white), 1)'
            }}
          />
        </Title>
        <Paragraph>浏览器里的 RoboMaster 助手，一键赋能 RMer 的晋级之路。</Paragraph>

        <Text strong size='small' style={{ marginTop: 16 }}>产品经理&研发</Text>
        <Text>常霆钰</Text>

        <Text strong size='small' style={{ marginTop: 8 }}>LOGO 设计</Text>
        <Text>杜雨潼</Text>

        <p style={{ color: 'gray' }}>Version: {manifest.version}</p>
      </Space>
    </>
  )
}