import "./App.css"
import { createHashRouter, RouterProvider } from "react-router-dom";
import { Index } from "@/entrypoints/popup/pages/Index.tsx";

// 创建路由配置
const router = createHashRouter([
  {
    path: "/",
    element: <Index/>,
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App;