import { motion } from "framer-motion";

const STATUS_LABELS = {
  ongoing: "On Going",
  private: "Private",
};

export default function ProjectCard({ project, onClick }) {
  const statusLabel = STATUS_LABELS[project.status];
  const cover = project.image_url || (Array.isArray(project.images) && project.images[0]);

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
      className="cursor-target group relative flex flex-col bg-bg border border-line rounded-none overflow-hidden hover:border-accent focus-visible:border-accent focus-visible:outline-none transition-colors duration-300 cursor-pointer"
    >
      {statusLabel && (
        <span className="absolute top-3 right-3 z-10 text-[10px] uppercase tracking-widest font-display text-accent bg-bg/90 border border-accent rounded-none px-2.5 py-1">
          {statusLabel}
        </span>
      )}
      <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-surface">
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            className="cursor-target w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-surface" />
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-lg text-ink mb-2 transition-colors duration-300 group-hover:text-accent">
          {project.title}
        </h3>
        {project.description && (
          <p className="text-muted text-sm leading-relaxed mb-3 line-clamp-2">
            {project.description}
          </p>
        )}
        {Array.isArray(project.tech_stack) && project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto pt-2">
            {project.tech_stack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] uppercase tracking-wider font-medium text-accent bg-accent-soft rounded-none px-2.5 py-1"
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
