import Navbar from "./Components/Navbar/Navbar";
import "./App.css";
import { motion } from "framer-motion";
import AppRoutes from "./Components/AppRoutes";
import { useLocation } from "react-router-dom";
import Footer from "./Components/Navbar/Footer";
import DotField from "./Components/DotField";
import { useTheme } from "./context/ThemeContext";
import GradualBlur from "./Components/GradualBlur";
import TargetCursor from "./Components/TargetCursor";

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const isHome = location.pathname === "/";
  const { theme } = useTheme();
  
  const isDark = theme === "dark";

  return (
    <div className="font-sans bg-bg text-ink overflow-x-hidden relative min-h-screen">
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
      {isHome && (
        <GradualBlur 
          preset="page-footer" 
          divCount={20} 
          curve="ease-in" 
          strength={5} 
          height="6rem" 
          exponential={true}
        />
      )}
    </div>
  );
}
