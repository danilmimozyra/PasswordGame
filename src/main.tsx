import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import PasswordGame from "./PasswordGame.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PasswordGame />
  </StrictMode>,
);
