export default function ProjectTable({ projects, onEdit, onDelete }) {
  if (projects.length === 0) {
    return <p className="text-muted transition-colors duration-300">Belum ada project.</p>;
  }

  return (
    <>
      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {projects.map((project) => (
          <div key={project.id} className="border border-line rounded-2xl p-4 transition-colors duration-300">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-ink truncate">{project.title}</p>
                <p className="text-xs text-muted capitalize">
                  #{project.order_index} · {project.status || "normal"}
                </p>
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
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-sm text-accent hover:underline truncate"
              >
                {project.link}
              </a>
            )}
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
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-t border-line transition-colors duration-300">
                <td className="px-4 py-3">{project.order_index}</td>
                <td className="px-4 py-3 font-semibold">{project.title}</td>
                <td className="px-4 py-3 capitalize">{project.status || "normal"}</td>
                <td className="px-4 py-3">
                  {Array.isArray(project.tech_stack) ? project.tech_stack.join(", ") : ""}
                </td>
                <td className="px-4 py-3 truncate max-w-[200px]">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                      {project.link}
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
