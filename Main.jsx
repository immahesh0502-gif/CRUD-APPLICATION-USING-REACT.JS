import React from "react";
import ReactDom, { createRoot } from "react-dom/client"
import App from "./App"
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "./App.css"

createRoot(document.getElementById("root")).render(<App/>)