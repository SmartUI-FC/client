import React from "react";
import ReactDOM from "react-dom/client";
import MainPageScreen from "./screens/MainPageScreen";
import Loading from "./components/Loading/Loading";
import { ReportPageScreen } from "./screens/ReportPageScreen";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPageScreen />} />
        {/* ID param non obligatory for now */}
        <Route path="/report/:id?" element={<ReportPageScreen />} />
        <Route path="/loading" element={<Loading />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
