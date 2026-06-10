import Navbar from "./Components/Navbar/Navbar";
import "./App.css";
import { motion } from "framer-motion";
import AppRoutes from "./Components/AppRoutes";
import { useLocation } from "react-router-dom";
import Footer from "./Components/Navbar/Footer";

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="font-sans bg-bg text-ink overflow-x-hidden">

      <motion.div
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
