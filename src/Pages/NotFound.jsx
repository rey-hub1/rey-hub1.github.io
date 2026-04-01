
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../Components/Button/Button";

function NotFound() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#081517] text-white overflow-hidden font-sans">
      
      {/* Dynamic Animated Background Particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-teal-400/20 rounded-full"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random()
            }}
            animate={{ 
              y: [null, Math.random() * 100 + "%"],
              x: [null, Math.random() * 100 + "%"],
              opacity: [0.1, 0.5, 0.1] 
            }}
            transition={{ 
              duration: 10 + Math.random() * 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-teal-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Large Animated 404 with Glitch Effect */}
        <div className="relative">
          <motion.h1
            className="text-[12rem] md:text-[18rem] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-teal-900/20 select-none"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            404
          </motion.h1>
          
          {/* Glitch Slices */}
          <motion.h1
            className="absolute inset-0 text-[12rem] md:text-[18rem] font-black leading-none tracking-tighter text-teal-400/30 select-none pointer-events-none"
            animate={{ 
              x: [-2, 2, -2], 
              opacity: [0, 0.5, 0],
              clipPath: ["inset(10% 0 80% 0)", "inset(40% 0 50% 0)", "inset(80% 0 10% 0)"] 
            }}
            transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror" }}
          >
            404
          </motion.h1>
        </div>

        <motion.div
          className="mt-[-2rem] md:mt-[-4rem] text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold mb-4 tracking-tight">
            Sepertinya Anda Tesesat di <span className="text-teal-400 italic">Ruang Hampa</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto mb-10 text-sm md:text-base leading-relaxed px-6">
            Halaman yang Anda tuju telah bermigrasi ke dimensi lain atau tidak pernah ada sama sekali. 
            Tekan tombol di bawah untuk kembali ke realitas.
          </p>

          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex justify-center"
            >
              <Button 
                variant="outline" 
                className="px-12 py-6 text-lg border-teal-500/50 hover:bg-teal-500/10 transition-all rounded-full"
              >
                Kembali ke Beranda
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>

      {/* Social / Footer Links */}
      <motion.div 
        className="absolute bottom-12 flex gap-8 text-[10px] tracking-[0.2em] text-gray-500 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="hover:text-teal-400 transition-colors cursor-default">System.Status: Offline</span>
        <span className="hover:text-teal-400 transition-colors cursor-default">Location: Unknown_Grid</span>
      </motion.div>

      {/* Scanning Line Effect */}
      <motion.div 
        className="fixed inset-0 pointer-events-none z-50 bg-gradient-to-b from-transparent via-teal-400/[0.03] to-transparent h-[2px] w-full"
        animate={{ y: ["-100%", "200%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}



export default NotFound;
