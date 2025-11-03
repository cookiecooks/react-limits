import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import UseStateDemo from "./components/UseStateDemo";
import UseEffectDemo from "./components/UseEffectDemo";
import MemoDemoWithString from "./components/MemoDemo";
import UseMemoDemo from "./components/UseMemoDemo";
import AppNavBar from "./components/layout/AppNavBar";
import UseCallbackDemo from "./components/UseCallbackDemo";

function Home() {
  return (
    <div style={{ padding: 12, fontFamily: "sans-serif" }}>
      <h2>React limits — Demos</h2>
      <p>Use the navigation to open each demo separately.</p>
    </div>
  );
}

function App() {
  console.log("App.tsx component rendered");

  return (
    <BrowserRouter>
      <AppNavBar />
      <Box component="main" sx={{ pt: 8, px: 2 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/use-state" element={<UseStateDemo />} />
          <Route path="/use-effect" element={<UseEffectDemo />} />
          <Route path="/memo-demo" element={<MemoDemoWithString />} />
          <Route path="/use-memo" element={<UseMemoDemo />} />
          <Route path="/use-callback" element={<UseCallbackDemo />} />
        </Routes>
      </Box>
    </BrowserRouter>
  );
}

export default App;
