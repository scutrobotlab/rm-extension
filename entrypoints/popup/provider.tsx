import { Button, Layout, Space } from "@douyinfe/semi-ui";
import Title from "@douyinfe/semi-ui/lib/es/typography/title";
import { Outlet, useLocation } from "react-router-dom";
import { IconArrowLeft } from "@douyinfe/semi-icons";
import { useNavigate } from "react-router";

export function LayoutProvider() {
  const { Header, Footer, Content } = Layout;
  const navigate = useNavigate();
  const location = useLocation();
  const isIndex = location.pathname === '/' || location.pathname === '/popup.html';

  return (
    <Layout>
      <Header>
        <Space spacing={12}>
          {isIndex || (
            <Button
              icon={<IconArrowLeft/>}
              onClick={() => {
                navigate('/popup.html');
              }}
            />
          )}
          <Title>RM Extension</Title>
        </Space>
      </Header>

      <Content style={{ textAlign: 'start', marginTop: '2rem' }}>
        <Outlet/>
      </Content>

      <Footer>
        <p className="read-the-docs" style={{ marginTop: '2rem' }}>
          华南理工大学机器人未来创新实验室
          <br/>华南虎战队出品
        </p>
      </Footer>
    </Layout>
  );
}
