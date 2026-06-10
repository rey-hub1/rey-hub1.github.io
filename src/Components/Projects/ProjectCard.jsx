import { motion } from "framer-motion";

export default function ProjectCard({ project, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="cursor-target group relative flex flex-col bg-bg border border-line rounded-2xl overflow-hidden hover:border-accent transition-colors duration-300 cursor-pointer"
    >
      <div className="relative w-full aspect-video overflow-hidden shrink-0 bg-surface">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="cursor-target w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-surface" />
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-lg font-semibold text-ink mb-2 transition-colors duration-300 group-hover:text-accent">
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
                className="text-[10px] uppercase tracking-wider font-medium text-accent bg-accent-soft rounded-full px-2.5 py-1"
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
