import { Layout } from "@douyinfe/semi-ui";
import { Outlet } from "react-router-dom";

export function LayoutProvider() {
  const { Footer, Content } = Layout;

  return (
    <Layout>
      <Content style={{ textAlign: 'start' }}>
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
