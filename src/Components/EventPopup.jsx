import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowRight } from "react-icons/fi";
import { useModalA11y } from "../utils/useModalA11y";

const events = [
  {
    id: 1,
    title: "LoveConnect",
    description: "Cari koneksi baru dengan cara yang lebih bermakna. Platform kencan modern untuk semua orang.",
    image: "/images/banners/loveconnect.webp",
    link: "https://loveconnectrey.vercel.app/",
  },
  {
    id: 2,
    title: "Sudoku Master",
    description: "Uji logika Anda dengan Sudoku Master. Desain neo-brutalist dengan tantangan harian.",
    image: "/images/banners/sudoku.webp",
    link: "https://sudoku-two-omega.vercel.app/",
  },
  {
    id: 3,
    title: "Brat Generator",
    description: "Website Untuk Membuat Brat.",
    image: "/images/banners/brat.webp",
    link: "https://bratbretbrott-rey.vercel.app/",
  }
];

export default function EventPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const dialogRef = useRef(null);
  const closePopup = () => setIsVisible(false);

  useModalA11y(isVisible, closePopup, dialogRef);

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

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={closePopup} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Featured Projects"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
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
                    <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-medium tracking-tight text-ink leading-tight transition-colors duration-300">
                        Featured <span className="italic text-accent">Projects</span>
                    </h2>
                    <p className="text-muted mt-2 text-[10px] md:text-sm tracking-widest uppercase transition-colors duration-300">Explore my latest digital creations</p>
                </motion.div>

                <button
                  type="button"
                  onClick={closePopup}
                  aria-label="Close"
                  className="absolute -top-12 right-0 md:-right-6 p-2 text-muted hover:text-accent transition-colors duration-300"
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
                  className="group relative flex md:flex-col bg-surface border border-line rounded-xl md:rounded-3xl overflow-hidden hover:border-accent transition-colors duration-300 p-2 md:p-0"
                >
                  {/* Banner Image - Compact on Mobile */}
                  <div className="relative w-20 h-20 md:w-full md:h-auto md:aspect-video overflow-hidden rounded-lg md:rounded-none shrink-0 ">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>

                  {/* Info Section - Compact on Mobile */}
                  <div className="pl-4 md:p-8 flex flex-col justify-center flex-1">
                    <h3 className="text-sm md:text-2xl font-medium text-ink mb-1 md:mb-3 group-hover:text-accent transition-colors duration-300">
                      {event.title}
                    </h3>
                    <p className="text-muted text-[10px] md:text-sm leading-relaxed mb-2 md:mb-6 h-auto md:h-12 overflow-hidden line-clamp-1 md:line-clamp-2 transition-colors duration-300">
                       {event.description}
                    </p>

                    <a
                      href={event.link}
                      target={event.link === "/" ? "_self" : "_blank"}
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 md:gap-2 text-ink font-medium uppercase tracking-wider text-[9px] md:text-xs group-hover:text-accent transition-colors duration-300"
                    >
                      Visit <FiArrowRight className="md:inline" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>


            {/* Bottom Close Hint */}
            <div className="mt-8 md:mt-12 text-center">
                <button
                    type="button"
                    onClick={closePopup}
                    className="text-muted hover:text-accent text-[8px] md:text-[10px] uppercase tracking-[0.3em] transition-colors duration-300"
                >
                    Click anywhere to close
                </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


