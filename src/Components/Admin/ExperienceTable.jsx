export default function ExperienceTable({ experiences, onEdit, onDelete }) {
  if (experiences.length === 0) {
    return <p className="text-muted transition-colors duration-300">Belum ada experience.</p>;
  }

  return (
    <>
      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {experiences.map((exp) => (
          <div key={exp.id} className="border border-line rounded-2xl p-4 transition-colors duration-300">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-ink truncate">{exp.title}</p>
                <p className="text-xs text-muted">#{exp.order_index} · {exp.year}{exp.end_year ? ` - ${exp.end_year}` : ""}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-sm">
                <button onClick={() => onEdit(exp)} className="text-ink hover:text-accent transition-colors">
                  Edit
                </button>
                <button onClick={() => onDelete(exp)} className="text-red-600 hover:text-red-500 transition-colors">
                  Hapus
                </button>
              </div>
            </div>
            {exp.description && (
              <p className="mt-2 text-sm text-muted line-clamp-3">{exp.description}</p>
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
              <th className="px-4 py-3 font-medium">Year</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {experiences.map((exp) => (
              <tr key={exp.id} className="border-t border-line transition-colors duration-300">
                <td className="px-4 py-3">{exp.order_index}</td>
                <td className="px-4 py-3 font-semibold">{exp.year}{exp.end_year ? ` - ${exp.end_year}` : ""}</td>
                <td className="px-4 py-3">{exp.title}</td>
                <td className="px-4 py-3 truncate max-w-[300px]">{exp.description}</td>
                <td className="px-4 py-3 text-right space-x-3">
                  <button
                    onClick={() => onEdit(exp)}
                    className="text-ink hover:text-accent transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(exp)}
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
