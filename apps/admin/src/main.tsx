import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./styles.css";
import "./admin-v2.css";
import "./dashboard-reference.css";
import "./dashboard-v3.css";
import "./sidebar.css";
import "./interactions.css";
import "./bookings-v3.css";
import "./global-header.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
