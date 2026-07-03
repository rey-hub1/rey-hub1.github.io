import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowRight, FiChevronLeft, FiChevronRight, FiGithub } from "react-icons/fi";
import { Button } from "../Button/Button";
import { useModalA11y } from "../../utils/useModalA11y";

const STATUS_LABELS = {
  ongoing: "On Going",
  private: "Private",
};

export default function ProjectModal({ project, onClose, index, total }) {
  const images = project
    ? Array.isArray(project.images) && project.images.length
      ? project.images
      : project.image_url
      ? [project.image_url]
      : []
    : [];

  const [imageIndex, setImageIndex] = useState(0);
  const [ratio, setRatio] = useState(null); // naturalWidth / naturalHeight of current image
  const dialogRef = useRef(null);

  useEffect(() => {
    setImageIndex(0);
  }, [project]);

  useEffect(() => {
    setRatio(null);
  }, [imageIndex, project]);

  const isPortrait = ratio !== null && ratio < 1;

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
            className={`relative w-full z-10 max-h-[90vh] overflow-y-auto no-scrollbar bg-bg border-2 border-line transition-colors duration-300 [clip-path:polygon(32px_0,100%_0,100%_calc(100%-20px),calc(100%-20px)_100%,0_100%,0_32px)] ${
              isPortrait ? "max-w-3xl lg:max-w-5xl" : "max-w-3xl"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {typeof index === "number" && (
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 z-10 w-8 h-8 bg-ink [clip-path:polygon(0_0,100%_0,0_100%)]"
              >
                <span className="absolute top-1 left-1 font-display text-[10px] leading-none text-bg select-none">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="cursor-target absolute top-4 right-4 z-20 p-2 text-ink hover:text-accent bg-bg/80 backdrop-blur-sm rounded-none border-2 border-line shadow-[2px_2px_0_0_currentColor] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all duration-100"
            >
              <FiX size={22} />
            </button>

            <div className={`flex flex-col ${isPortrait ? "lg:flex-row lg:items-center" : ""}`}>
              {images.length > 0 && (
                <div
                  className={`relative overflow-hidden bg-surface shrink-0 group ${
                    isPortrait ? "w-full lg:w-[42%]" : "w-full"
                  }`}
                  style={{ aspectRatio: ratio ?? 16 / 9 }}
                >
                  <img
                    src={images[imageIndex]}
                    alt={project.title}
                    onLoad={(e) => setRatio(e.target.naturalWidth / e.target.naturalHeight)}
                    className="w-full h-full object-contain"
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

              <div className={`p-6 md:p-10 ${isPortrait ? "lg:flex-1" : ""}`}>
                {(typeof index === "number" || STATUS_LABELS[project.status]) && (
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    {typeof index === "number" && typeof total === "number" && (
                      <span className="font-display text-[11px] tracking-widest text-muted">
                        FILE N&deg;{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                      </span>
                    )}
                    {STATUS_LABELS[project.status] && (
                      <span className="bg-accent text-bg font-display text-[10px] uppercase tracking-widest pl-4 pr-2.5 py-1 [clip-path:polygon(8px_0,100%_0,100%_100%,8px_100%,0_50%)]">
                        {STATUS_LABELS[project.status]}
                      </span>
                    )}
                  </div>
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
                  <div className="flex flex-wrap gap-x-1.5 gap-y-2 mb-8 pt-4 border-t border-line">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs uppercase tracking-wider text-accent before:content-['/'] before:mr-2 before:text-line first:before:content-none"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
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
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="w-fit"
                    >
                      <Button variant="outline">
                        <FiGithub /> Source Code
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
