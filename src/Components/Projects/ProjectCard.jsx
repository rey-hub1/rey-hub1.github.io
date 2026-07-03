import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";

const STATUS_LABELS = {
  ongoing: "On Going",
  private: "Private",
};

export default function ProjectCard({ project, onClick, index = 0 }) {
  const statusLabel = STATUS_LABELS[project.status];
  const cover = project.image_url || (Array.isArray(project.images) && project.images[0]);
  const indexLabel = String(index + 1).padStart(2, "0");
  const hasTech = Array.isArray(project.tech_stack) && project.tech_stack.length > 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={project.title}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.(e);
        }
      }}
      className="cursor-target group relative flex flex-col bg-bg border border-line rounded-none hover:border-accent focus-visible:border-accent focus-visible:outline-none text-line hover:text-accent focus-visible:text-accent transition-colors duration-300 cursor-pointer drop-shadow-[4px_4px_0_currentColor] hover:drop-shadow-[6px_6px_0_currentColor] focus-visible:drop-shadow-[6px_6px_0_currentColor] [clip-path:polygon(24px_0,100%_0,100%_calc(100%-14px),calc(100%-14px)_100%,0_100%,0_24px)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 h-[2px] w-full bg-accent origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-out"
      />

      <span
        aria-hidden="true"
        className="absolute top-0 left-0 z-20 w-6 h-6 bg-ink group-hover:bg-accent group-focus-visible:bg-accent transition-colors duration-300 [clip-path:polygon(0_0,100%_0,0_100%)]"
      >
        <span className="absolute top-0.5 left-0.5 font-display text-[8px] leading-none text-bg select-none">
          {indexLabel}
        </span>
      </span>

      {statusLabel && (
        <span className="absolute top-3 right-0 z-10 bg-accent text-bg font-display text-[10px] uppercase tracking-widest pl-4 pr-2.5 py-1 [clip-path:polygon(8px_0,100%_0,100%_100%,8px_100%,0_50%)]">
          {statusLabel}
        </span>
      )}

      <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-surface border-b border-line">
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            className="cursor-target w-full h-full object-contain"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-surface" />
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg text-ink transition-colors duration-300 group-hover:text-accent">
            {project.title}
          </h3>
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="Lihat source code di GitHub"
              className="cursor-target shrink-0 text-line hover:text-accent transition-colors mt-1"
            >
              <FiGithub size={16} />
            </a>
          )}
        </div>
        {project.description && (
          <p className="text-muted text-sm leading-relaxed mb-3 line-clamp-2">
            {project.description}
          </p>
        )}
        {hasTech && (
          <div className="flex flex-wrap gap-x-1 gap-y-1.5 mt-auto pt-3 border-t border-line">
            {project.tech_stack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] uppercase tracking-wider text-accent before:content-['/'] before:mr-1.5 before:text-line first:before:content-none"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
