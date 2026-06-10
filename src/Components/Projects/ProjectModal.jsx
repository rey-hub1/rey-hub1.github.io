import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowRight } from "react-icons/fi";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-2xl z-10 max-h-[90vh] overflow-y-auto no-scrollbar bg-bg border border-line rounded-3xl transition-colors duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="cursor-target absolute top-4 right-4 z-20 p-2 text-ink hover:text-accent bg-bg/80 backdrop-blur-sm rounded-none border-2 border-line shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all duration-100"
            >
              <FiX size={22} />
            </button>

            {project.image_url && (
              <div className="w-full aspect-video overflow-hidden bg-surface">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 md:p-8">
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-3">
                {project.title}
              </h3>

              {project.description && (
                <p className="text-muted text-sm md:text-base leading-relaxed mb-4 whitespace-pre-line">
                  {project.description}
                </p>
              )}

              {Array.isArray(project.tech_stack) && project.tech_stack.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs uppercase tracking-wider font-medium text-accent bg-accent-soft rounded-full px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-target inline-flex items-center gap-2 text-accent font-display uppercase tracking-wider text-sm hover:underline transition-colors duration-300"
                >
                  Visit Project <FiArrowRight />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
