import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LayoutProvider } from "@/entrypoints/popup/provider.tsx";
import { Index } from "@/entrypoints/popup/pages/Index.tsx";
import { About } from "@/entrypoints/popup/pages/About.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutProvider/>}>
          <Route path="popup.html" element={<Index/>}/>
          <Route path="about" element={<About/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;