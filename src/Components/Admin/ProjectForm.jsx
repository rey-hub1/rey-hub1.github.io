import { useEffect, useState } from "react";
import { Button } from "../Button/Button";
import ImageCropModal from "./ImageCropModal";

const emptyForm = {
  title: "",
  description: "",
  link: "",
  github_url: "",
  tech_stack: "",
  status: "normal",
};

export default function ProjectForm({ initialValues, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [existingImages, setExistingImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [cropQueue, setCropQueue] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title || "",
        description: initialValues.description || "",
        link: initialValues.link || "",
        github_url: initialValues.github_url || "",
        tech_stack: Array.isArray(initialValues.tech_stack)
          ? initialValues.tech_stack.join(", ")
          : "",
        status: initialValues.status || "normal",
      });
      const imgs = Array.isArray(initialValues.images) && initialValues.images.length
        ? initialValues.images
        : initialValues.image_url
        ? [initialValues.image_url]
        : [];
      setExistingImages(imgs);
    } else {
      setForm(emptyForm);
      setExistingImages([]);
    }
    setNewFiles([]);
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setCropQueue((prev) => [
      ...prev,
      ...files.map((file) => ({ file, preview: URL.createObjectURL(file) })),
    ]);
    e.target.value = "";
  };

  const handleCropped = (file) => {
    setNewFiles((prev) => [...prev, { file, preview: URL.createObjectURL(file) }]);
    setCropQueue((prev) => prev.slice(1));
  };

  const handleCropCancel = () => {
    setCropQueue((prev) => prev.slice(1));
  };

  const removeExistingImage = (url) => {
    setExistingImages((prev) => prev.filter((img) => img !== url));
  };

  const removeNewFile = (preview) => {
    setNewFiles((prev) => prev.filter((f) => f.preview !== preview));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (uploading) return;
    setUploading(true);
    const success = await onSubmit({
      title: form.title,
      description: form.description,
      link: form.link,
      github_url: form.github_url,
      images: existingImages,
      tech_stack: form.tech_stack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      status: form.status,
    }, newFiles.map(({ file }) => file));
    setUploading(false);

    if (success && !initialValues) {
      setForm(emptyForm);
      setExistingImages([]);
      setNewFiles([]);
    }
  };

  const inputClasses =
    "w-full bg-transparent border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none transition-colors";

  return (
    <>
    {cropQueue[0] && (
      <ImageCropModal image={cropQueue[0]} onCancel={handleCropCancel} onCropped={handleCropped} />
    )}
    <form onSubmit={handleSubmit} className="space-y-4 border border-line p-6 rounded-2xl transition-colors duration-300">
      <h3 className="text-lg font-display font-semibold text-ink">
        {initialValues ? "Edit Project" : "Tambah Project"}
      </h3>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
        className={inputClasses}
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        rows={4}
        className={inputClasses}
      />
      <input
        name="link"
        value={form.link}
        onChange={handleChange}
        placeholder="Project Link (https://...)"
        className={inputClasses}
      />
      <input
        name="github_url"
        value={form.github_url}
        onChange={handleChange}
        placeholder="GitHub Link (source atau showcase, opsional)"
        className={inputClasses}
      />

      <div className="space-y-2">
        {(existingImages.length > 0 || newFiles.length > 0) && (
          <div className="grid grid-cols-3 gap-2">
            {existingImages.map((url) => (
              <div key={url} className="relative">
                <img src={url} alt="" className="w-full h-20 object-cover rounded-lg border border-line" />
                <button
                  type="button"
                  onClick={() => removeExistingImage(url)}
                  className="absolute top-1 right-1 bg-bg/90 border border-line rounded-full text-xs px-1.5 leading-5 text-ink hover:text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
            {newFiles.map(({ preview }) => (
              <div key={preview} className="relative">
                <img src={preview} alt="" className="w-full h-20 object-cover rounded-lg border border-line" />
                <button
                  type="button"
                  onClick={() => removeNewFile(preview)}
                  className="absolute top-1 right-1 bg-bg/90 border border-line rounded-full text-xs px-1.5 leading-5 text-ink hover:text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className={`${inputClasses} file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-accent file:text-bg file:cursor-pointer cursor-pointer`}
        />
      </div>

      <input
        name="tech_stack"
        value={form.tech_stack}
        onChange={handleChange}
        placeholder="Tech stack (pisahkan dengan koma)"
        className={inputClasses}
      />
      <p className="text-xs text-muted">
        {initialValues ? `Urutan #${initialValues.order_index ?? 0}. ` : "Proyek baru ditambahkan di akhir. "}
        Atur urutan lewat panah naik/turun di tabel.
      </p>
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className={inputClasses}
      >
        <option value="normal">Normal</option>
        <option value="ongoing">On Going</option>
        <option value="private">Private</option>
      </select>

      <div className="flex gap-3">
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
    </>
  );
}
