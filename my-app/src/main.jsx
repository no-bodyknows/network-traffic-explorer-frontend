import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";   // optional (your styles)
import { CssBaseline } from "@mui/material";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CssBaseline />
    <App />
  </React.StrictMode>
);
