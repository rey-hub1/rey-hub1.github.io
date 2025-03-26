/* eslint-disable react/prop-types */

import Navbar from "./Components/Navbar/Navbar";
import './App.css';
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion"
import Footer from "./Components/Navbar/Footer";
import { useEffect } from "react";
import BarLoader from "react-spinners/BarLoader";
import { useState } from "react";
import AnimatedRoute from "./Components/AnimatedRoute";


export default function App() {
  // const location = useLocation();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 3000);
  }, [])

  return (
    <div className="font-['Roboto'] text-Az-50">
      {
        loading ?
          <div className="flex relative items-center justify-center h-screen">
            <BarLoader
              height={2}
              color={"#5aa79f"}
              loading={loading}
              // cssOverride={override}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
            <p className="absolute top-[78%] left-1/2 transform self-center text-center -translate-x-1/2 px-[10vw] text-xs w-[100%] " ><strong>Tips:</strong> <em>For the best experience, we recommend viewing this website on a desktop.</em></p>
          </div>
          :
          <motion.div
            initial={{ opacity: 0 }} // Mulai dengan opacity 0
            animate={{ opacity: 1 }} // Animasi opacity menjadi 1
            transition={{ duration: 2, ease: "easeInOut" }} // Durasi animasi 1.5 detik

          >
            <AnimatePresence mode="wait" >
              <Navbar />
              <AnimatedRoute />
              {location.pathname !== "/contact" && <Footer></Footer>}
            </AnimatePresence>
            {/* <Footer /> */}
          </motion.div>
      }
    </div>
  )
}


