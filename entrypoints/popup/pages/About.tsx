import { HeaderTitle } from "@/components/HeaderTitle.tsx";
import Icon from "@/assets/icon.png";
import { Divider, Space, Typography } from '@douyinfe/semi-ui';
import { Highlight } from '@douyinfe/semi-ui';

// 自定义主题色
const COLORS = {
  primary: 'var(--semi-color-primary)',
  secondary: 'var(--semi-color-text-2)',
  background: 'var(--semi-background-1)',
  card: 'var(--semi-background-2)',
  border: 'var(--semi-color-border)'
};

export function About() {
  const { Title, Paragraph, Text } = Typography;
  const manifest = chrome.runtime.getManifest();

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: COLORS.background,
      padding: '0 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <img
        src={Icon}
        alt="RM Extension Logo"
        width={128}
        style={{
          borderRadius: '16px',
          transition: 'transform 0.3s ease',
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      />

      {/* 标题区域 - 优化了标题与内容的间距 */}
      <HeaderTitle title='关于' style={{ marginBottom: '24px' }}/>

      {/* 主要内容区域 - 改进了布局结构和间距 */}
      <div style={{
        width: '100%',
        maxWidth: '400px',
        backgroundColor: COLORS.card,
        borderRadius: '8px',
        padding: '24px',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.04)',
        border: `1px solid ${COLORS.border}`
      }}>
        <Space vertical style={{ width: '100%' }}>
          {/* 主标题 - 增强了视觉焦点 */}
          <div style={{ textAlign: 'center', marginBottom: '8px' }}>
            <Title
              heading={4}
              style={{
                margin: '0 0 16px 0',
                color: '#333',
                fontWeight: 600
              }}
            >
              <Highlight
                sourceString={'RM Extension '}
                searchWords={['RM Extension']}
                highlightStyle={{
                  borderRadius: '6px',
                  marginLeft: '4px',
                  marginRight: '4px',
                  paddingLeft: '4px',
                  paddingRight: '4px',
                  paddingBottom: '2px',
                  backgroundColor: COLORS.primary,
                  color: 'rgba(var(--semi-white), 1)',
                  fontWeight: 600
                }}
              />
              <Paragraph style={{ marginTop: 6 }}>扩展 RM 无限可能</Paragraph>
            </Title>

            {/* 描述文本 - 优化了字体大小和颜色 */}
            <Paragraph
              style={{
                margin: 0,
                color: COLORS.secondary,
                lineHeight: 1.6,
                fontSize: '14px'
              }}
            >
              浏览器里的 RoboMaster 助手，一键赋能 RMer 的晋级之路。
            </Paragraph>
          </div>

          <Divider/>

          {/* 贡献者信息 - 优化了间距和对齐 */}
          <div style={{ width: '100%', marginTop: '8px' }}>
            <div style={{ marginBottom: '16px' }}>
              <Text
                strong size='small'
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  color: '#555'
                }}
              >
                产品经理&研发
              </Text>
              <Text style={{ color: COLORS.secondary }}>常霆钰</Text>
            </div>

            <div>
              <Text
                strong size='small'
                style={{
                  display: 'block',
                  marginBottom: '4px',
                  color: '#555'
                }}
              >
                LOGO 设计
              </Text>
              <Text style={{ color: COLORS.secondary }}>杜雨潼</Text>
            </div>
          </div>

          {/* 版本信息 - 移至底部并优化样式 */}
          <div style={{
            marginTop: '24px',
            textAlign: 'center',
            opacity: 0.8,
            fontSize: '12px'
          }}>
            <Text type='tertiary'>Version {manifest.version}</Text>
          </div>
        </Space>
      </div>
    </div>
  );
}