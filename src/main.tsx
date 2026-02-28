import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
// ESSA LINHA ABAIXO É A MAIS IMPORTANTE DE TODAS:
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
