import { Button, Card, Layout, Space, Typography } from "@douyinfe/semi-ui";
import { IconArrowRight, IconInfoCircle, IconSetting } from "@douyinfe/semi-icons";
import { Link } from "react-router-dom";

export function Index() {
  const { Title } = Typography;
  const { Header, Footer, Content } = Layout;

  return (
    <>
      <Layout className="components-layout-demo">
        <Header>
          <Title>RM Extension</Title>
        </Header>

        <Content style={{ textAlign: 'start', marginTop: '2rem' }}>
          <Space spacing='medium' vertical={true}>
            <Card
              style={{ width: '100%' }}
              title='飞书系列'>
              <Space
                vertical={true}
                align={'start'}>
                <Button
                  iconPosition={'right'}
                  icon={<IconArrowRight/>}>
                  飞书文档转 RM 论坛文章
                </Button>
                <Button
                  iconPosition={'right'}
                  icon={<IconArrowRight/>}>
                  飞书知识库转 RM 论坛专栏
                </Button>
              </Space>
            </Card>

            <Card
              style={{ width: '100%' }}
              title='设置与帮助'>
              <Space
                vertical={false}
                align={'start'}>
                <Button
                  onClick={async () => {
                    await chrome.runtime.openOptionsPage();
                  }}
                  iconPosition={'right'}
                  icon={<IconSetting/>}>
                  选项
                </Button>
                <Link to={'/about'}>
                  <Button
                    iconPosition={'right'}
                    icon={<IconInfoCircle/>}>
                    关于
                  </Button>
                </Link>
              </Space>
            </Card>
          </Space>
        </Content>
      </Layout>

      <Footer>
        <p className="read-the-docs" style={{ marginTop: '2rem' }}>
          华南理工大学机器人未来创新实验室
          <br/>华南虎战队出品
        </p>
      </Footer>
    </>
  );
}
