import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar/Navbar";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import AppRoutes from "./Components/AppRoutes";
import { useLocation } from "react-router-dom";
import Footer from "./Components/Navbar/Footer";
import DotField from "./Components/DotField";
import { useTheme } from "./context/ThemeContext";
import TargetCursor from "./Components/TargetCursor";
import SplashScreen from "./Components/SplashScreen";

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);

  const isDark = theme === "dark";

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="font-sans bg-bg text-ink overflow-x-hidden relative min-h-screen">
      <AnimatePresence>{loading && <SplashScreen />}</AnimatePresence>
      <TargetCursor />
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          cursorRadius={500}
          cursorForce={0.1}
          bulgeOnly
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          gradientFrom={isDark ? "rgba(255, 255, 255, 0.25)" : "rgba(0, 0, 0, 0.15)"}
          gradientTo={isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)"}
          glowColor={isDark ? "rgba(74, 222, 128, 0.15)" : "rgba(22, 163, 74, 0.15)"}
        />
      </div>
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        {!isAdmin && <Navbar />}
        <AppRoutes />
        {!isAdmin && <Footer />}
      </motion.div>
    </div>
  );
}
