import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./style.css";

const savedTheme = localStorage.getItem("careflow-theme");
const hour = new Date().getHours();
const timeTheme = hour >= 19 || hour < 6 ? "dark" : "light";
document.documentElement.dataset.theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : timeTheme;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
