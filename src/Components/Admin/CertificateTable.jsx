import { FiEdit2, FiTrash2, FiArrowUp, FiArrowDown } from "react-icons/fi";
import { Button } from "../Button/Button";

export default function CertificateTable({ certificates, onEdit, onDelete, onReorder }) {
  if (!certificates.length) {
    return (
      <div className="text-center py-12 text-muted border border-line rounded-2xl">
        Belum ada certificate.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full text-left text-sm whitespace-nowrap">
        <thead className="bg-surface/50 border-b border-line text-muted font-display uppercase tracking-wider text-xs">
          <tr>
            <th className="px-6 py-4">Sertifikat</th>
            <th className="px-6 py-4">Penyelenggara</th>
            <th className="px-6 py-4">Tanggal</th>
            <th className="px-6 py-4">Urutan</th>
            <th className="px-6 py-4 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-transparent">
          {certificates.map((cert, i) => (
            <tr key={cert.id} className="hover:bg-surface/30 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-16 flex-shrink-0">
                    <img
                      className="h-10 w-full object-cover rounded"
                      src={cert.image_url}
                      alt=""
                    />
                  </div>
                  <div className="font-medium text-ink max-w-[200px] truncate">
                    {cert.title}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-muted truncate max-w-[150px]">
                {cert.organization}
              </td>
              <td className="px-6 py-4 text-muted">
                {cert.issue_date}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="text-muted w-6">{cert.order_index}</span>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => onReorder(cert, "up")}
                      disabled={i === 0}
                      className="text-muted hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <FiArrowUp size={14} />
                    </button>
                    <button
                      onClick={() => onReorder(cert, "down")}
                      disabled={i === certificates.length - 1}
                      className="text-muted hover:text-accent disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <FiArrowDown size={14} />
                    </button>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => onEdit(cert)}>
                  <FiEdit2 className="sm:mr-2" />
                  <span className="hidden sm:inline">Edit</span>
                </Button>
                <Button variant="outline" size="sm" onClick={() => onDelete(cert)}>
                  <FiTrash2 className="text-red-500 sm:mr-2" />
                  <span className="hidden sm:inline text-red-500">Hapus</span>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
