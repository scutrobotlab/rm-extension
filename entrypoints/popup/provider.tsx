import { Layout } from "@douyinfe/semi-ui";
import Title from "@douyinfe/semi-ui/lib/es/typography/title";
import { Outlet } from "react-router-dom";

export function LayoutProvider() {
  const { Header, Footer, Content } = Layout;

  return (
    <Layout>
      <Header>
        <Title>RM Extension</Title>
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
