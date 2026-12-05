import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiSearch, FiX } from "react-icons/fi";
import { useModalA11y } from "../../utils/useModalA11y";

const statusLabels = { ongoing: "In progress", private: "Private" };

function ArchiveCard({ project, onSelect }) {
  const cover = project.image_url || project.images?.[0];
  const stack = Array.isArray(project.tech_stack) ? project.tech_stack : [];
  const status = statusLabels[project.status];

  return (
    <li className="cursor-target relative flex min-w-0 flex-col border border-line bg-bg transition-colors hover:border-accent focus-within:border-accent">
      <div className="aspect-[16/10] overflow-hidden bg-surface p-2">
        {cover && <img src={cover} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-sans text-xl font-bold leading-tight tracking-tight break-words">
          <button
            type="button"
            onClick={onSelect}
            className="flex w-full items-start justify-between gap-2 text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-accent"
          >
            {project.title}<FiArrowUpRight aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
          </button>
        </h3>
        {status && <span className="w-fit bg-accent-soft px-1.5 py-0.5 text-xs text-accent">{status}</span>}
        {project.description && <p className="line-clamp-2 text-sm leading-relaxed text-muted">{project.description}</p>}
        {stack.length > 0 && <p className="mt-auto pt-2 text-xs leading-relaxed text-muted break-words">{stack.slice(0, 3).join(" · ")}</p>}
        {(project.link || project.github_url) && (
          <div className="flex flex-wrap items-center gap-x-4 border-t border-line">
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`} className="relative z-10 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent hover:underline focus-visible:outline-accent">
                Visit site <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} className="relative z-10 inline-flex min-h-11 items-center gap-1 text-sm text-muted hover:text-accent focus-visible:outline-accent">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export default function ProjectsModal({ open, projects, onClose, onSelectProject }) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = projects.flatMap((project, index) => {
    const stack = Array.isArray(project.tech_stack) ? project.tech_stack : [];
    const text = [project.title, project.description, ...stack].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term)) ? [{ project, index }] : [];
  });

  const updateQuery = (value) => {
    setQuery(value);
    if (listRef.current) listRef.current.scrollTop = 0;
  };

  const close = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useModalA11y(open, close, dialogRef);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/50 backdrop-blur-sm sm:p-6">
          <div className="absolute inset-0" onClick={close} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="projects-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="relative z-10 flex h-[100dvh] w-full max-w-6xl flex-col overflow-hidden bg-bg text-ink sm:h-[min(88dvh,56rem)] sm:border sm:border-line"
          >
            <header className="shrink-0 space-y-4 border-b border-line px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-4 sm:px-8 sm:pt-6">
              <div className="flex items-center justify-between gap-3">
                <h2 id="projects-modal-title" className="text-2xl leading-tight tracking-tight sm:text-4xl">
                  All projects<span className="text-accent" aria-hidden="true">.</span>
                </h2>
                <button type="button" onClick={close} aria-label="Close" className="cursor-target grid size-11 shrink-0 place-items-center border border-line text-ink hover:border-accent hover:text-accent focus-visible:outline-accent">
                  <FiX size={22} aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <label className="flex w-full max-w-lg items-center gap-3 border border-line bg-surface px-3 focus-within:border-accent">
                  <FiSearch aria-hidden="true" className="shrink-0 text-muted" />
                  <span className="sr-only">Search projects</span>
                  <input value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search projects or technologies" className="min-h-11 min-w-0 flex-1 bg-transparent text-base placeholder:text-muted focus:outline-none" />
                </label>
                <p role="status" className="text-sm text-muted">
                  {terms.length > 0 ? `${results.length} of ${projects.length} projects` : `${projects.length} projects`}
                </p>
              </div>
            </header>

            <div ref={listRef} data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-8 sm:py-6">
              {results.length > 0 ? (
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map(({ project, index }) => (
                    <ArchiveCard key={project.id} project={project} onSelect={() => {
                      close();
                      onSelectProject(project, index);
                    }} />
                  ))}
                </ul>
              ) : (
                <div className="grid justify-items-center gap-3 py-14 text-center">
                  <p className="font-semibold">No projects found</p>
                  {query && <button type="button" onClick={() => updateQuery("")} className="cursor-target min-h-11 px-3 text-sm text-accent underline focus-visible:outline-accent">Clear search</button>}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
