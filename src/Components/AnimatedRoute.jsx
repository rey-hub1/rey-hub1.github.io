import { Routes, Route, useLocation } from "react-router-dom";
import Home from "../Pages/Home";
import About from "../Pages/About";
import NotFound from "../Pages/NotFound";
import Projects from "../Pages/Projects";
import Contact from "../Pages/Contact";
import Testing from "../Pages/Testing";
import { AnimatePresence, motion } from "framer-motion";
import Footer from "./Navbar/Footer";

function AnimatedRoute() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          index
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="about"
          element={
            <PageWrapper>
              <About />
            </PageWrapper>
          }
        />
        <Route
          path="projects"
          element={
            <PageWrapper>
              {" "}
              <Projects />{" "}
            </PageWrapper>
          }
        />
        <Route
          path="Test"
          element={
            <PageWrapper>
              {" "}
              <Testing />{" "}
            </PageWrapper>
          }
        />
        <Route
          path="contact"
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <NotFound />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}
const PageWrapper = ({ children }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.1, delay: 0.5, ease: [1, -0.02, 1, -0.01] }}
      >

        {children}
      </motion.div>

      {/* Overlay Transisi */}
      <motion.div
        className="fixed inset-0 z-50 bg-Az-920"
        initial={{ height: "0%" }}
        animate={{ height: ["0%", "100%", "100%", "100%", "100%", "0%"] }}
        exit={{ height: "0%" }}
        transition={{
          duration: 1,
          times: [0, 0.5, 1],
          ease: [0, 0.44, 0.66, 0.5],
        }}
      />
    </AnimatePresence>
  );
};
export default AnimatedRoute;
