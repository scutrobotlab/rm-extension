import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LayoutProvider } from "@/entrypoints/popup/provider.tsx";
import { Index } from "@/entrypoints/popup/pages/Index.tsx";
import { About } from "@/entrypoints/popup/pages/About.tsx";
import { Lark2Forum } from "@/entrypoints/popup/pages/Lark2Forum.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutProvider/>}>
          <Route path="popup.html" element={<Index/>}/>
          <Route path="about" element={<About/>}/>
          <Route path="lark2forum/*" element={<Lark2Forum/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;