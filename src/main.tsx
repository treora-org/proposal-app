import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ProposalProvider } from "./context/ProposalContext";
import "./styles/theme.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ProposalProvider>
        <App />
      </ProposalProvider>
    </BrowserRouter>
  </React.StrictMode>
);
