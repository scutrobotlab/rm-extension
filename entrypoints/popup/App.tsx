import "./App.css"
import { createHashRouter, RouterProvider } from "react-router-dom";
import { Index } from "@/entrypoints/popup/pages/Index.tsx";
import { About } from "@/entrypoints/popup/pages/About.tsx";
import { Layout } from "@douyinfe/semi-ui";
import Title from "@douyinfe/semi-ui/lib/es/typography/title";

// 创建路由配置
const router = createHashRouter([
  {
    path: "/",
    element: <Index/>,
  },
  {
    path: "/about",
    element: <About/>,
  }
]);

function App() {
  const { Header, Footer, Content } = Layout;

  return (
    <>
      <Layout>
        <Header>
          <Title>RM Extension</Title>
        </Header>

        <Content style={{ textAlign: 'start', marginTop: '2rem' }}>
          <RouterProvider router={router}/>
        </Content>

        <Footer>
          <p className="read-the-docs" style={{ marginTop: '2rem' }}>
            华南理工大学机器人未来创新实验室
            <br/>华南虎战队出品
          </p>
        </Footer>
      </Layout>
    </>
  )
}

export default App;