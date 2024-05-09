import React from "react";
import ReactDOM from "react-dom/client";
import MainPageScreen from "./screens/MainPageScreen";
import { ReportPageScreen } from "./screens/ReportPageScreen";
import App from "./App.tsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* <App /> */}
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPageScreen />} />
        {/* ID param non obligatory for now */}
        <Route path="/report/:id?" element={<ReportPageScreen />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
