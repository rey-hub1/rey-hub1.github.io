import { FiArrowUp, FiArrowDown, FiGithub } from "react-icons/fi";

export default function ProjectTable({ projects, onEdit, onDelete, onReorder }) {
  if (projects.length === 0) {
    return <p className="text-muted transition-colors duration-300">Belum ada project.</p>;
  }

  const moveBtnClasses =
    "p-1 text-ink hover:text-accent disabled:opacity-30 disabled:hover:text-ink transition-colors";

  return (
    <>
      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {projects.map((project, i) => (
          <div key={project.id} className="border border-line rounded-2xl p-4 transition-colors duration-300">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2 min-w-0">
                <div className="flex flex-col shrink-0 -mt-1">
                  <button
                    type="button"
                    onClick={() => onReorder(project, "up")}
                    disabled={i === 0}
                    aria-label="Naikkan urutan"
                    className={moveBtnClasses}
                  >
                    <FiArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onReorder(project, "down")}
                    disabled={i === projects.length - 1}
                    aria-label="Turunkan urutan"
                    className={moveBtnClasses}
                  >
                    <FiArrowDown size={14} />
                  </button>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-ink truncate">{project.title}</p>
                  <p className="text-xs text-muted capitalize">
                    #{project.order_index} · {project.status || "normal"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-sm">
                <button onClick={() => onEdit(project)} className="text-ink hover:text-accent transition-colors">
                  Edit
                </button>
                <button onClick={() => onDelete(project)} className="text-red-600 hover:text-red-500 transition-colors">
                  Hapus
                </button>
              </div>
            </div>
            {Array.isArray(project.tech_stack) && project.tech_stack.length > 0 && (
              <p className="mt-2 text-xs text-muted">{project.tech_stack.join(", ")}</p>
            )}
            <div className="mt-2 flex flex-col gap-1">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-accent hover:underline truncate"
                >
                  {project.link}
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-sm text-muted hover:text-accent truncate"
                >
                  <FiGithub size={12} /> {project.github_url}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-line transition-colors duration-300">
        <table className="w-full text-sm text-left text-ink">
          <thead className="bg-surface uppercase text-xs text-muted transition-colors duration-300">
            <tr>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Tech Stack</th>
              <th className="px-4 py-3 font-medium">Link</th>
              <th className="px-4 py-3 font-medium">GitHub</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, i) => (
              <tr key={project.id} className="border-t border-line transition-colors duration-300">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => onReorder(project, "up")}
                        disabled={i === 0}
                        aria-label="Naikkan urutan"
                        className={moveBtnClasses}
                      >
                        <FiArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onReorder(project, "down")}
                        disabled={i === projects.length - 1}
                        aria-label="Turunkan urutan"
                        className={moveBtnClasses}
                      >
                        <FiArrowDown size={14} />
                      </button>
                    </div>
                    <span>{project.order_index}</span>
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold">{project.title}</td>
                <td className="px-4 py-3 capitalize">{project.status || "normal"}</td>
                <td className="px-4 py-3">
                  {Array.isArray(project.tech_stack) ? project.tech_stack.join(", ") : ""}
                </td>
                <td className="px-4 py-3 truncate max-w-[160px]">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                      {project.link}
                    </a>
                  )}
                </td>
                <td className="px-4 py-3 truncate max-w-[160px]">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-muted hover:text-accent"
                    >
                      <FiGithub size={14} /> repo
                    </a>
                  )}
                </td>
                <td className="px-4 py-3 text-right space-x-3">
                  <button
                    onClick={() => onEdit(project)}
                    className="text-ink hover:text-accent transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(project)}
                    className="text-red-600 hover:text-red-500 transition-colors"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
