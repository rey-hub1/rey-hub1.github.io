import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import ScreenSizeGuard from "./utils/ScreenSizeGuard.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ScreenSizeGuard>
            <Router>
                <Routes>
                    <Route path="/*" element={<App />} />
                </Routes>
            </Router>
        </ScreenSizeGuard>
    </StrictMode>,
);
