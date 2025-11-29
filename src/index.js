import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ListPage from "./components/Pages/ListPage";
import DetailPage from "./components/Pages/DetailPage";
import CreatePage from "./components/Pages/CreatePage";
import UpdatePage from "./components/Pages/UpdatePage";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Routes>
      {/* / 접속 시 /list 로 이동 */}
      <Route path="/" element={<Navigate to="/list" replace />} />
      {/* 리스트 페이지 */}
      <Route path="/list" element={<ListPage />} />
      {/* 상세 페이지 */}
      <Route path="/detail/:id" element={<DetailPage />} />
      {/* 생성 페이지 */}
      <Route path="/create" element={<CreatePage />} />
      {/* 수정 페이지 */}
      <Route path="/update/:id" element={<UpdatePage />} />

      {/* 잘못된 URL -> /list */}
      <Route path="*" element={<Navigate to="/list" replace />} />
    </Routes>
  </BrowserRouter>
);
