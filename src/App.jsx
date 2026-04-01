import Navbar from "./Components/Navbar/Navbar";
import "./App.css";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import AnimatedRoute from "./Components/AnimatedRoute";
import { useLocation } from "react-router-dom";
import Footer from "./Components/Navbar/Footer";


export default function App() {
  const location = useLocation();

  return (
    <div className="font-['Roboto'] text-Az-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        <Navbar />
        <AnimatePresence mode="wait">
          <AnimatedRoute />
        </AnimatePresence>
        {location.pathname !== "/contact" && <Footer />}
      </motion.div>
    </div>
  );
}

