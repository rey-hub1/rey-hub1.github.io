import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Button } from "../Button/Button";
import { useModalA11y } from "../../utils/useModalA11y";

const STATUS_LABELS = {
  ongoing: "On Going",
  private: "Private",
};

export default function ProjectModal({ project, onClose }) {
  const images = project
    ? Array.isArray(project.images) && project.images.length
      ? project.images
      : project.image_url
      ? [project.image_url]
      : []
    : [];

  const [imageIndex, setImageIndex] = useState(0);
  const dialogRef = useRef(null);

  useEffect(() => {
    setImageIndex(0);
  }, [project]);

  useModalA11y(!!project, onClose, dialogRef);

  const prevImage = () => setImageIndex((i) => (i - 1 + images.length) % images.length);
  const nextImage = () => setImageIndex((i) => (i + 1) % images.length);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-3xl lg:max-w-5xl z-10 max-h-[90vh] overflow-y-auto no-scrollbar bg-bg border-2 border-line transition-colors duration-300"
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

            <div className="flex flex-col lg:flex-row">
              {images.length > 0 && (
                <div className="relative w-full lg:w-1/2 aspect-video lg:aspect-auto overflow-hidden bg-surface shrink-0 group">
                  <img
                    src={images[imageIndex]}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        type="button"
                        aria-label="Previous image"
                        className="cursor-target absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-bg/80 text-ink hover:text-accent border-2 border-line rounded-none shadow-[2px_2px_0_0_currentColor] hover:translate-y-[calc(-50%+2px)] hover:translate-x-[2px] hover:shadow-none transition-all duration-100"
                      >
                        <FiChevronLeft size={18} />
                      </button>
                      <button
                        onClick={nextImage}
                        type="button"
                        aria-label="Next image"
                        className="cursor-target absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-bg/80 text-ink hover:text-accent border-2 border-line rounded-none shadow-[2px_2px_0_0_currentColor] hover:translate-y-[calc(-50%+2px)] hover:translate-x-[-2px] hover:shadow-none transition-all duration-100"
                      >
                        <FiChevronRight size={18} />
                      </button>
                      <div className="absolute bottom-2 inset-x-0 flex justify-center gap-1.5">
                        {images.map((_, idx) => (
                          <span
                            key={idx}
                            className={`h-1.5 w-1.5 rounded-full transition-colors ${
                              idx === imageIndex ? "bg-accent" : "bg-bg/70 border border-line"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              <div className="p-6 md:p-10 lg:flex-1 lg:flex lg:flex-col lg:justify-center">
                {STATUS_LABELS[project.status] && (
                  <span className="inline-block w-fit mb-3 text-[10px] uppercase tracking-widest font-display text-accent border border-accent rounded-none px-2.5 py-1">
                    {STATUS_LABELS[project.status]}
                  </span>
                )}
                <h3 id="project-modal-title" className="font-display text-3xl md:text-4xl text-ink mb-4">
                  {project.title}
                </h3>

                {project.description && (
                  <p className="text-muted text-sm md:text-base leading-relaxed mb-6 whitespace-pre-line">
                    {project.description}
                  </p>
                )}

                {Array.isArray(project.tech_stack) && project.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs uppercase tracking-wider font-medium text-accent bg-accent-soft rounded-none px-3 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {project.link && project.status !== "private" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-fit"
                  >
                    <Button variant="outline">
                      Visit Project <FiArrowRight />
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
