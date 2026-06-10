export default function ProjectTable({ projects, onEdit, onDelete }) {
  if (projects.length === 0) {
    return <p className="text-muted transition-colors duration-300">Belum ada project.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-line transition-colors duration-300">
      <table className="w-full text-sm text-left text-ink">
        <thead className="bg-surface uppercase text-xs text-muted transition-colors duration-300">
          <tr>
            <th className="px-4 py-3 font-medium">Order</th>
            <th className="px-4 py-3 font-medium">Title</th>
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
  );
}
