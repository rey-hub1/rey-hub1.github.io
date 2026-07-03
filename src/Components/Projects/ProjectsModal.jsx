import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import ProjectCard from "./ProjectCard";
import { useModalA11y } from "../../utils/useModalA11y";

export default function ProjectsModal({ open, projects, onClose, onSelectProject }) {
  const dialogRef = useRef(null);
  useModalA11y(open, onClose, dialogRef);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="projects-modal-title"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-6xl z-10 max-h-[90vh] overflow-y-auto no-scrollbar py-8 px-4 bg-bg border-2 border-line rounded-none transition-colors duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6 md:mb-10 relative">
              <h2 id="projects-modal-title" className="font-display text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight leading-tight">
                All <span className="text-accent">Projects</span>
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="cursor-target absolute -top-2 right-0 md:-right-2 p-2 text-muted border-2 border-line rounded-none shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none hover:text-accent transition-all duration-100"
              >
                <FiX size={28} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {projects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => onSelectProject(project, i)}
                />
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
