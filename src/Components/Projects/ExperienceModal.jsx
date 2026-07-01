import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import { useModalA11y } from "../../utils/useModalA11y";

export default function ExperienceModal({ experience, onClose }) {
  const dialogRef = useRef(null);
  useModalA11y(!!experience, onClose, dialogRef);

  return (
    <AnimatePresence>
      {experience && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-2xl z-10 max-h-[90vh] overflow-y-auto no-scrollbar bg-bg border-2 border-line transition-colors duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="cursor-target absolute top-4 right-4 z-20 p-2 text-ink hover:text-accent bg-bg/80 backdrop-blur-sm rounded-none border-2 border-line shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all duration-100"
            >
              <FiX size={22} />
            </button>

            <div className="p-6 md:p-10">
              <p className="font-display italic text-accent text-sm md:text-base mb-2">
                {experience.year}
              </p>
              <h3 id="experience-modal-title" className="font-display text-2xl md:text-3xl text-ink mb-4">
                {experience.title}
              </h3>
              {experience.modal_description && (
                <p className="text-muted text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {experience.modal_description}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
