import { useEffect, useState } from "react";
import { Button } from "../Button/Button";

const emptyForm = {
  title: "",
  organization: "",
  issue_date: "",
};

export default function CertificateForm({ initialValues, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [existingImage, setExistingImage] = useState("");
  const [newFile, setNewFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title || "",
        organization: initialValues.organization || "",
        issue_date: initialValues.issue_date || "",
      });
      setExistingImage(initialValues.image_url || "");
    } else {
      setForm(emptyForm);
      setExistingImage("");
    }
    setNewFile(null);
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewFile({ file, preview: URL.createObjectURL(file) });
    }
  };

  const removeExistingImage = () => setExistingImage("");
  const removeNewFile = () => setNewFile(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (uploading) return;
    if (!existingImage && !newFile) {
      alert("Harap unggah gambar sertifikat.");
      return;
    }

    setUploading(true);
    const success = await onSubmit({
      title: form.title,
      organization: form.organization,
      issue_date: form.issue_date,
      image_url: existingImage,
    }, newFile ? [newFile.file] : []);
    setUploading(false);

    if (success && !initialValues) {
      setForm(emptyForm);
      setExistingImage("");
      setNewFile(null);
    }
  };

  const inputClasses =
    "w-full bg-transparent border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border border-line p-6 rounded-2xl transition-colors duration-300">
      <h3 className="text-lg font-display font-semibold text-ink">
        {initialValues ? "Edit Certificate" : "Tambah Certificate"}
      </h3>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Nama Sertifikat"
        required
        className={inputClasses}
      />
      <input
        name="organization"
        value={form.organization}
        onChange={handleChange}
        placeholder="Penyelenggara / Organisasi"
        required
        className={inputClasses}
      />
      <input
        type="date"
        name="issue_date"
        value={form.issue_date}
        onChange={handleChange}
        className={inputClasses}
        required
      />

      <div className="space-y-2">
        {existingImage && (
          <div className="relative inline-block">
            <img src={existingImage} alt="" className="w-full h-32 object-cover rounded-lg border border-line" />
            <button
              type="button"
              onClick={removeExistingImage}
              className="absolute top-1 right-1 bg-bg/90 border border-line rounded-full text-xs px-1.5 leading-5 text-ink hover:text-red-500"
            >
              ✕
            </button>
          </div>
        )}
        {newFile && (
          <div className="relative inline-block">
            <img src={newFile.preview} alt="" className="w-full h-32 object-cover rounded-lg border border-line" />
            <button
              type="button"
              onClick={removeNewFile}
              className="absolute top-1 right-1 bg-bg/90 border border-line rounded-full text-xs px-1.5 leading-5 text-ink hover:text-red-500"
            >
              ✕
            </button>
          </div>
        )}
        {(!existingImage && !newFile) && (
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            onChange={handleFileChange}
            className={`${inputClasses} file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-accent file:text-bg file:cursor-pointer cursor-pointer`}
          />
        )}
      </div>

      <div className="flex gap-3 mt-4">
        <Button type="submit" disabled={uploading}>
          {uploading ? "Menyimpan..." : initialValues ? "Simpan" : "Tambah"}
        </Button>
        {initialValues && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Batal
          </Button>
        )}
      </div>
    </form>
  );
}
