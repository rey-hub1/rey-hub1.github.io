import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowLeft, FiArrowRight } from "react-icons/fi";

const events = [
  {
    id: 1,
    title: "LoveConnect",
    description: "Cari koneksi baru dengan cara yang lebih bermakna. Platform kencan modern untuk semua orang.",
    image: "/images/banners/loveconnect.png",
    link: "https://loveconnectrey.vercel.app/",
    color: "from-pink-500/20 to-teal-500/20"
  },
  {
    id: 2,
    title: "Sudoku Master",
    description: "Uji logika Anda dengan Sudoku Master. Desain neo-brutalist dengan tantangan harian.",
    image: "/images/banners/sudoku.png",
    link: "https://sudoku-two-omega.vercel.app/",
    color: "from-teal-500/20 to-gray-900/20"
  },
  {
    id: 3,
    title: "Brat Generator",
    description: "Website Untuk Membuat Brat.",
    image: "/images/banners/brat.png",
    link: "https://bratbretbrott-rey.vercel.app/",
    color: "from-blue-500/20 to-teal-900/20"
  }
];

export default function EventPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const lastSeen = localStorage.getItem("lastSeenEventPopup");
    const now = Date.now();

    if (!lastSeen || now - Number(lastSeen) > 5000) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        localStorage.setItem("lastSeenEventPopup", now.toString());
      }, 1500); 
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsVisible(true); // Sebenarnya sudah true, tapi ini untuk menutup via state
    setIsVisible(false);
  };


  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/30 backdrop-blur-lg">
          <div className="absolute inset-0" onClick={closePopup} />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-6xl z-10 max-h-[95vh] overflow-y-auto no-scrollbar py-8 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Title */}
            <div className="text-center mb-6 md:mb-10 relative">
                <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black italic text-white tracking-tighter uppercase leading-tight">
                        Featured <span className="text-teal-400">Projects</span>
                    </h2>
                    <p className="text-gray-500 mt-2 text-[10px] md:text-sm tracking-widest uppercase">Explore my latest digital creations</p>
                </motion.div>
                
                <button 
                  onClick={closePopup}
                  className="absolute -top-12 right-0 md:-right-6 p-2 text-gray-500 hover:text-white transition-colors"
                >
                  <FiX size={28} />
                </button>
            </div>

            {/* 3-Ads Grid / Compact Stack on Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative flex md:flex-col bg-[#0D1B1E]/80 backdrop-blur-xl border border-white/5 rounded-xl md:rounded-3xl overflow-hidden hover:border-teal-500/50 transition-all duration-500 shadow-2xl p-2 md:p-0"
                >
                  {/* Banner Image - Compact on Mobile */}
                  <div className="relative w-20 h-20 md:w-full md:h-auto md:aspect-video overflow-hidden rounded-lg md:rounded-none shrink-0 ">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B1E] to-transparent opacity-60 hidden md:block" />
                  </div>

                  {/* Info Section - Compact on Mobile */}
                  <div className="pl-4 md:p-8 flex flex-col justify-center flex-1">
                    <h3 className="text-sm md:text-2xl font-bold text-white mb-1 md:mb-3 group-hover:text-teal-400 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-400 text-[10px] md:text-sm leading-relaxed mb-2 md:mb-6 h-auto md:h-12 overflow-hidden line-clamp-1 md:line-clamp-2">
                       {event.description}
                    </p>
                    
                    <a 
                      href={event.link}
                      target={event.link === "/" ? "_self" : "_blank"}
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 md:gap-2 text-teal-400 font-bold uppercase tracking-wider text-[9px] md:text-xs hover:text-white transition-colors"
                    >
                      Visit <FiArrowRight className="md:inline" />
                    </a>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-2 right-2 md:top-4 md:right-4 w-1 h-1 md:w-1.5 md:h-1.5 bg-teal-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
                </motion.div>
              ))}
            </div>


            {/* Bottom Close Hint */}
            <div className="mt-8 md:mt-12 text-center">
                <button 
                    onClick={closePopup}
                    className="text-gray-700 hover:text-gray-400 text-[8px] md:text-[10px] uppercase tracking-[0.3em] transition-all"
                >
                    Klik di mana saja untuk menutup
                </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


