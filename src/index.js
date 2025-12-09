import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import PolicyPage from "./components/PolicyPage";

import ContactOverlay from "./components/ContactOverlay";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />

      {/* ⬇️ Auto-open contact form overlay after ~2.5s; won't re-open again this session */}
      <ContactOverlay delayMs={2500} oncePerSession={false} />
      <Routes>
        {/* Route App component on "/" */}
        <Route path="/" element={<App />} />

        {/* Dynamic policy route */}
        <Route path="/policy/:slug" element={<PolicyPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
