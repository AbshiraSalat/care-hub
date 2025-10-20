import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ConnectedAccounts from "./pages/ConnectedAccounts";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/connections" element={<ConnectedAccounts />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
