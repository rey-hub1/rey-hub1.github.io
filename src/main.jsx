import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScreenSizeGuard from "./utils/ScreenSizeGuard.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ThemeProvider>
            <ScreenSizeGuard>
                <Router basename="/Portofolio/">
                    <Routes>
                        <Route path="/*" element={<App />} />
                    </Routes>
                </Router>
            </ScreenSizeGuard>
        </ThemeProvider>
    </StrictMode>,
);
