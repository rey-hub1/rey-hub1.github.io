import { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "./Components/Navbar/Navbar";
import "./App.css";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef(null);
  const isHome = location.pathname === "/";

  const isDark = theme === "dark";

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), reduceMotion ? 0 : 900);
    return () => clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (!isHome) return;

    const lenis = new Lenis({
      autoRaf: true,
      allowNestedScroll: true,
      virtualScroll: () => document.body.style.overflow !== "hidden",
    });
    lenisRef.current = lenis;

    const initialTarget = document.getElementById(window.location.hash.slice(1));
    if (initialTarget) lenis.scrollTo(initialTarget, { immediate: true });

    const resetScroll = () => lenis.reset();
    window.addEventListener("popstate", resetScroll);
    return () => {
      window.removeEventListener("popstate", resetScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isHome]);

  const scrollToSection = (event) => {
    const lenis = lenisRef.current;
    if (
      !lenis || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    ) return;

    const link = event.target.closest("a[href^='#']");
    const hash = link?.hash;
    if (!hash || link.target || link.hasAttribute("download")) return;

    const section = document.getElementById(hash.slice(1));
    if (section?.tagName !== "SECTION") return;

    event.preventDefault();
    if (window.location.hash !== hash) {
      window.history.pushState(window.history.state, "", hash);
    }
    section.focus({ preventScroll: true });
    lenis.reset();
    lenis.scrollTo(section);
  };

  return (
    <div className="font-sans bg-bg text-ink overflow-x-hidden relative min-h-screen" onClick={scrollToSection}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-ink focus:text-bg focus:border-2 focus:border-accent focus:font-display focus:uppercase focus:tracking-widest focus:text-xs focus:no-underline"
      >
        Skip to content
      </a>
      <AnimatePresence>{loading && <SplashScreen />}</AnimatePresence>
      {!reduceMotion && <TargetCursor />}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true">
        {!reduceMotion && <DotField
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
        />}
      </div>
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: "easeInOut" }}
      >
        {!isAdmin && <Navbar />}
        <main id="main">
          <AppRoutes />
        </main>
        {!isAdmin && <Footer />}
      </motion.div>
    </div>
  );
}
